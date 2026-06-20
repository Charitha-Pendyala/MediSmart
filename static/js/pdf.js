// ═══════════════════════════════════════════
async function downloadPDFReport() {
  // For non-English languages, use html2canvas to capture rendered text (avoids Unicode garbling)
  if (currentLang && currentLang !== 'en') {
    await downloadPDFReportImageMode();
    return;
  }
  if (!lastAnalysis) { alert('No diagnosis data. Run an analysis first.'); return; }
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const r = lastAnalysis.result;
  const u = currentUser || {};
  const patName = `${u.firstName||''} ${u.lastName||''}`.trim() || u.username || 'Patient';
  const pageW = 210, margin = 16, cW = pageW - margin * 2;
  let y = 0;

  // ── HEADER ─────────────────────────────────────
  // Dark top bar
  doc.setFillColor(14, 17, 23);
  doc.rect(0, 0, 210, 44, 'F');
  // Green accent line
  doc.setFillColor(26, 107, 90);
  doc.rect(0, 44, 210, 2.5, 'F');
  // Left side teal bar
  doc.setFillColor(26, 107, 90);
  doc.rect(0, 0, 4, 44, 'F');

  // Brand
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(24);
  doc.text('MediSmart', 12, 18);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(107, 207, 181);
  doc.text('AI-Powered Medical Diagnosis Report', 12, 26);
  doc.setTextColor(180, 190, 200);
  doc.setFontSize(8);
  doc.text(`Generated: ${lastAnalysis.timestamp}`, 12, 34);

  // Right side disclaimer
  doc.setTextColor(120, 130, 145);
  doc.setFontSize(7.5);
  doc.text('For educational purposes only', pageW - margin, 26, { align: 'right' });
  doc.text('Not a substitute for professional medical advice', pageW - margin, 33, { align: 'right' });

  y = 54;

  // ── PATIENT INFO ─────────────────────────────
  doc.setFillColor(247, 249, 252);
  doc.setDrawColor(220, 226, 235);
  doc.setLineWidth(0.4);
  doc.roundedRect(margin, y, cW, 26, 3, 3, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(100, 115, 135);
  doc.text('PATIENT DETAILS', margin + 5, y + 7);

  doc.setFontSize(9);
  doc.setTextColor(14, 17, 23);
  const col1 = margin + 5, col2 = margin + 58, col3 = margin + 118;
  doc.text(`${t('patientVitals')||'Name'}: ${patName}`, col1, y + 15);
  doc.text(`${t('ageLabel')||'Age'}: ${u.age || '—'}  |  ${u.gender || '—'}`, col2, y + 15);
  doc.text(`${t('bloodGroupLabel')||'Blood'}: ${u.blood || '—'}  |  ${u.weight || '—'} kg`, col3, y + 15);
  doc.setFontSize(8);
  doc.setTextColor(100, 115, 135);
  const allergiesText = u.allergies ? `${t('knownAllergiesLabel')||'Allergies'}: ${u.allergies}` : 'No known allergies';
  const medText = u.medications ? `${t('currentMedicationsLabel')||'Medications'}: ${u.medications}` : '';
  doc.text(allergiesText, col1, y + 22);
  if (medText) doc.text(medText, col2, y + 22);
  y += 34;

  // ── PRIMARY DIAGNOSIS ───────────────────────
  const sevColor = r.severity === 'Severe' || r.severity === 'Critical'
    ? [180, 30, 30] : r.severity === 'Moderate' ? [180, 100, 15] : [20, 100, 80];
  doc.setFillColor(...sevColor);
  doc.roundedRect(margin, y, cW, 38, 4, 4, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.text('PRIMARY DIAGNOSIS', margin + 5, y + 8);
  doc.setFontSize(17);
  doc.text(r.final_diagnosis || 'Unknown Condition', margin + 5, y + 21);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(220, 240, 230);
  doc.text(`${t('confidenceLabel')}: ${r.confidence_score}%`, margin + 5, y + 31);
  doc.text(`${t('severityLabel')}: ${r.severity || 'N/A'}`, margin + 55, y + 31);
  doc.text(`${t('recoveryTime')}: ${r.recovery_time || 'Consult doctor'}`, margin + 105, y + 31);
  y += 46;

  // ── SYMPTOMS ANALYZED ──────────────────────
  addSectionHeader(doc, (t('symptoms') || 'SYMPTOMS').toUpperCase(), margin, y, cW);
  y += 7;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(45, 55, 72);
  doc.setFillColor(248, 250, 252);
  const sympLines = doc.splitTextToSize(lastAnalysis.symptoms || '—', cW - 10);
  doc.roundedRect(margin, y - 2, cW, sympLines.length * 5 + 7, 2, 2, 'F');
  doc.text(sympLines, margin + 5, y + 3);
  y += sympLines.length * 5 + 12;

  // ── FOLLOW-UP ANSWERS ──────────────────────
  if (lastAnalysis.followupQA && lastAnalysis.followupQA.length > 0) {
    if (y > 220) { doc.addPage(); y = 20; }
    addSectionHeader(doc, (t('clinicalReasoning') || 'CLINICAL INTERVIEW').toUpperCase(), margin, y, cW);
    y += 7;
    lastAnalysis.followupQA.forEach((qa, i) => {
      if (y > 265) { doc.addPage(); y = 20; }
      doc.setFillColor(i % 2 === 0 ? 248 : 255, i % 2 === 0 ? 250 : 255, i % 2 === 0 ? 252 : 255);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(60, 80, 110);
      const qLines = doc.splitTextToSize(`Q: ${qa.question}`, cW - 10);
      const aLines = doc.splitTextToSize(`A: ${qa.answer}`, cW - 10);
      const rowH = (qLines.length + aLines.length) * 4.5 + 8;
      doc.roundedRect(margin, y, cW, rowH, 2, 2, 'F');
      doc.text(qLines, margin + 5, y + 5);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(14, 17, 23);
      doc.text(aLines, margin + 5, y + 5 + qLines.length * 4.5);
      y += rowH + 3;
    });
    y += 4;
  }

  // ── DISEASE PROBABILITY ────────────────────
  if (y > 210) { doc.addPage(); y = 20; }
  addSectionHeader(doc, (t('allDiseases') || 'DISEASE PROBABILITY ANALYSIS').toUpperCase(), margin, y, cW);
  y += 7;

  (r.diseases || []).forEach((d, i) => {
    if (y > 265) { doc.addPage(); y = 20; }
    const isPrimary = i === 0;
    const bgColor = isPrimary ? [230, 244, 240] : [247, 249, 252];
    const borderColor = isPrimary ? [26, 107, 90] : [200, 210, 225];
    doc.setFillColor(...bgColor);
    doc.setDrawColor(...borderColor);
    doc.setLineWidth(isPrimary ? 0.6 : 0.3);
    doc.roundedRect(margin, y, cW, 10, 2, 2, 'FD');

    // Rank badge
    doc.setFillColor(isPrimary ? 26 : 140, isPrimary ? 107 : 155, isPrimary ? 90 : 175);
    doc.circle(margin + 6, y + 5, 3.5, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    doc.setTextColor(255, 255, 255);
    doc.text(`${i + 1}`, margin + 6, y + 6.5, { align: 'center' });

    doc.setFont('helvetica', isPrimary ? 'bold' : 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(isPrimary ? 26 : 45, isPrimary ? 80 : 55, isPrimary ? 60 : 72);
    doc.text(d.name || '—', margin + 13, y + 6.5);

    // Confidence bar
    const barX = margin + cW - 42, barY = y + 3.5, barW = 28, barH = 3.5;
    doc.setFillColor(220, 228, 238);
    doc.roundedRect(barX, barY, barW, barH, 1, 1, 'F');
    doc.setFillColor(isPrimary ? 26 : 100, isPrimary ? 107 : 130, isPrimary ? 90 : 160);
    doc.roundedRect(barX, barY, barW * (d.confidence / 100), barH, 1, 1, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(isPrimary ? 26 : 80, isPrimary ? 80 : 90, isPrimary ? 60 : 110);
    doc.text(`${d.confidence}%`, margin + cW - 4, y + 6.8, { align: 'right' });
    y += 12;
  });
  y += 4;

  // ── CLINICAL REASONING ─────────────────────
  if (r.clinical_reasoning) {
    if (y > 220) { doc.addPage(); y = 20; }
    addSectionHeader(doc, (t('clinicalReasoning') || 'CLINICAL REASONING').toUpperCase(), margin, y, cW);
    y += 7;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(45, 55, 72);
    const rLines = doc.splitTextToSize(r.clinical_reasoning, cW - 10);
    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(26, 107, 90);
    doc.setLineWidth(2);
    const boxH = rLines.length * 5 + 8;
    doc.roundedRect(margin, y, cW, boxH, 2, 2, 'F');
    doc.line(margin, y, margin, y + boxH);
    doc.setLineWidth(0.3);
    doc.text(rLines, margin + 6, y + 5);
    y += boxH + 10;
  }

  // ── MEDICINES ──────────────────────────────
  if (y > 195) { doc.addPage(); y = 20; }
  addSectionHeader(doc, (t('medicinesTitle') || 'RECOMMENDED MEDICINES').toUpperCase(), margin, y, cW);
  y += 7;

  if ((r.medicines || []).length === 0) {
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(8.5);
    doc.setTextColor(130, 140, 160);
    doc.text('No specific medicines recommended. Please consult a licensed physician.', margin + 5, y + 5);
    y += 12;
  } else {
    // Table header
    doc.setFillColor(14, 17, 23);
    doc.roundedRect(margin, y, cW, 9, 2, 2, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(255, 255, 255);
    doc.text(t('medicineName')||'Medicine', margin + 3, y + 6);
    doc.text('Type', margin + 52, y + 6);
    doc.text(t('dosageFreq')||'Dosage', margin + 78, y + 6);
    doc.text('Frequency', margin + 108, y + 6);
    doc.text('Duration', margin + 138, y + 6);
    doc.text('Est. Price', margin + cW - 3, y + 6, { align: 'right' });
    y += 10;

    (r.medicines || []).forEach((m, idx) => {
      if (y > 260) { doc.addPage(); y = 20; }
      const rowBg = idx % 2 === 0 ? [248, 250, 253] : [255, 255, 255];
      doc.setFillColor(...rowBg);
      doc.setDrawColor(230, 235, 245);
      doc.setLineWidth(0.3);
      doc.rect(margin, y, cW, 9, 'FD');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(14, 17, 23);
      doc.text((m.name || '—').substring(0, 22), margin + 3, y + 6);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.setTextColor(60, 75, 95);
      doc.text((m.type || 'Tablet').substring(0, 12), margin + 52, y + 6);
      doc.text((m.dosage || '—').substring(0, 14), margin + 78, y + 6);
      doc.text((m.frequency || '—').substring(0, 18), margin + 108, y + 6);
      doc.text((m.duration || '—').substring(0, 12), margin + 138, y + 6);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(26, 107, 90);
      doc.text((m.price_range || '—').substring(0, 14), margin + cW - 3, y + 6, { align: 'right' });
      y += 9;

      if (m.notes) {
        doc.setFillColor(245, 248, 252);
        doc.rect(margin, y, cW, 7, 'F');
        doc.setFont('helvetica', 'italic');
        doc.setFontSize(7);
        doc.setTextColor(100, 115, 135);
        const nLines = doc.splitTextToSize(`   Note: ${m.notes}`, cW - 8);
        doc.text(nLines[0], margin + 4, y + 4.5);
        y += 7;
      }
    });
    y += 6;
  }

  // ── DIET ────────────────────────────────────
  if (y > 195) { doc.addPage(); y = 20; }
  addSectionHeader(doc, (t('dietTitle') || 'DIET RECOMMENDATIONS').toUpperCase(), margin, y, cW);
  y += 7;

  const halfW = (cW - 4) / 2;
  const recItems = r.diet?.recommended || [];
  const avoidItems = r.diet?.avoid || [];
  const maxItems = Math.max(recItems.length, avoidItems.length, 1);
  const dietH = maxItems * 5.5 + 14;

  doc.setFillColor(232, 246, 242);
  doc.setDrawColor(26, 107, 90);
  doc.setLineWidth(0.4);
  doc.roundedRect(margin, y, halfW, dietH, 2, 2, 'FD');
  doc.setFillColor(253, 242, 240);
  doc.setDrawColor(201, 74, 43);
  doc.roundedRect(margin + halfW + 4, y, halfW, dietH, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(26, 107, 90);
  doc.text((t('recommendedFoods') || 'Recommended').replace('✅ ', ''), margin + 5, y + 8);
  doc.setTextColor(201, 74, 43);
  doc.text((t('foodsToAvoid') || 'Avoid').replace('❌ ', ''), margin + halfW + 9, y + 8);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  let ry = y + 13, ay = y + 13;
  recItems.forEach(item => {
    doc.setTextColor(45, 65, 55);
    const lines = doc.splitTextToSize(`• ${item}`, halfW - 8);
    doc.text(lines, margin + 5, ry);
    ry += lines.length * 5;
  });
  avoidItems.forEach(item => {
    doc.setTextColor(100, 40, 30);
    const lines = doc.splitTextToSize(`• ${item}`, halfW - 8);
    doc.text(lines, margin + halfW + 9, ay);
    ay += lines.length * 5;
  });
  y += dietH + 8;

  // ── PRECAUTIONS ─────────────────────────────
  if (r.precautions?.length) {
    if (y > 210) { doc.addPage(); y = 20; }
    addSectionHeader(doc, (t('precautionsTitle') || 'PRECAUTIONS').toUpperCase(), margin, y, cW);
    y += 7;
    r.precautions.forEach(p => {
      if (y > 265) { doc.addPage(); y = 20; }
      doc.setFillColor(255, 249, 236);
      doc.setDrawColor(198, 124, 18);
      doc.setLineWidth(0.3);
      const pLines = doc.splitTextToSize(`• ${p}`, cW - 10);
      doc.roundedRect(margin, y, cW, pLines.length * 4.8 + 7, 2, 2, 'FD');
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(100, 65, 10);
      doc.text(pLines, margin + 5, y + 5);
      y += pLines.length * 4.8 + 10;
    });
    y += 4;
  }

  // ── WHEN TO SEE DOCTOR ──────────────────────
  if (r.when_to_see_doctor) {
    if (y > 240) { doc.addPage(); y = 20; }
    doc.setFillColor(230, 237, 255);
    doc.setDrawColor(80, 120, 200);
    doc.setLineWidth(0.4);
    const dLines = doc.splitTextToSize(`${t('emergencyGuide')||'When to See a Doctor'}: ${r.when_to_see_doctor}`, cW - 10);
    doc.roundedRect(margin, y, cW, dLines.length * 5 + 8, 2, 2, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(40, 70, 160);
    doc.text(dLines, margin + 5, y + 6);
    y += dLines.length * 5 + 12;
  }

  // ── FOOTER on every page ────────────────────
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    // Footer bar
    doc.setFillColor(14, 17, 23);
    doc.rect(0, 285, 210, 12, 'F');
    doc.setFillColor(26, 107, 90);
    doc.rect(0, 285, 3, 12, 'F');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(107, 207, 181);
    doc.text('MediSmart AI — Educational use only. Always consult a licensed physician before making health decisions.', 8, 292);
    doc.setTextColor(130, 145, 165);
    doc.text(`Page ${i} of ${totalPages}`, pageW - margin, 292, { align: 'right' });
  }

  const safeName = patName.replace(/\s+/g, '_');
  doc.save(`MediSmart_Report_${safeName}_${new Date().toISOString().slice(0, 10)}.pdf`);
}

function addSectionHeader(doc, title, x, y, w) {
  doc.setFillColor(14, 17, 23);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(107, 207, 181);
  doc.text(title, x, y);
  doc.setDrawColor(220, 228, 238);
  doc.setLineWidth(0.4);
  const titleW = doc.getTextWidth(title);
  doc.line(x + titleW + 4, y - 0.5, x + w, y - 0.5);
}

// ── IMAGE MODE PDF (for non-English languages) ───────────────────────────
async function downloadPDFReportImageMode() {
  if (!lastAnalysis) { alert('No diagnosis data. Run an analysis first.'); return; }

  // Find the result panel element to screenshot
  const resultEl = document.getElementById('result-panel') || document.getElementById('results-panel') || document.querySelector('.result-card') || document.querySelector('[id*="result"]');

  // Build a temporary styled div with all the diagnosis info rendered in the current language
  const u = currentUser || {};
  const r = lastAnalysis.result;
  const patName = `${u.firstName||''} ${u.lastName||''}`.trim() || u.username || 'Patient';

  // Pick the right font for the current language script
  const langFontMap = {
    hi: "'Noto Sans Devanagari', sans-serif",
    te: "'Noto Sans Telugu', sans-serif",
    ta: "'Noto Sans Tamil', sans-serif",
    kn: "'Noto Sans Kannada', sans-serif",
    bn: "'Noto Sans Bengali', sans-serif",
  };
  const wrapperFont = langFontMap[currentLang] || "'Plus Jakarta Sans', sans-serif";

  const wrapper = document.createElement('div');
  wrapper.style.cssText = `
    position:fixed; left:-9999px; top:0;
    width:794px; background:#fff; font-family:${wrapperFont};
    padding:40px; box-sizing:border-box; color:#0e1117;
  `;

  // Header
  wrapper.innerHTML = `
    <div style="background:#0e1117;border-radius:12px;padding:28px 32px;margin-bottom:24px;position:relative;overflow:hidden;">
      <div style="position:absolute;left:0;top:0;bottom:0;width:6px;background:#1565c0;border-radius:12px 0 0 12px;"></div>
      <div style="font-size:28px;font-weight:800;color:#fff;margin-bottom:4px;">MediSmart</div>
      <div style="font-size:13px;color:#42a5f5;">AI-Powered Medical Diagnosis Report</div>
      <div style="font-size:11px;color:#8899aa;margin-top:6px;">${lastAnalysis.timestamp}</div>
    </div>

    <!-- Patient details -->
    <div style="border:1.5px solid #dde3ec;border-radius:10px;padding:18px 22px;margin-bottom:20px;background:#f7f9fc;">
      <div style="font-size:10px;font-weight:700;color:#8899aa;letter-spacing:.08em;text-transform:uppercase;margin-bottom:10px;">${t('medicalBackground')||'PATIENT DETAILS'}</div>
      <div style="font-size:13px;font-weight:600;color:#0e1117;">${patName} &nbsp;|&nbsp; ${t('ageLabel')||'Age'}: ${u.age||'—'} &nbsp;|&nbsp; ${u.gender||'—'} &nbsp;|&nbsp; ${t('bloodGroupLabel')||'Blood'}: ${u.blood||'—'}</div>
      <div style="font-size:12px;color:#6b7a99;margin-top:5px;">${u.allergies ? (t('knownAllergiesLabel')||'Allergies') + ': ' + u.allergies : 'No known allergies'}</div>
    </div>

    <!-- Primary diagnosis -->
    <div style="background:#1565c0;border-radius:12px;padding:24px 28px;margin-bottom:20px;">
      <div style="font-size:10px;font-weight:700;color:#a8e6d4;letter-spacing:.08em;text-transform:uppercase;margin-bottom:10px;">PRIMARY DIAGNOSIS</div>
      <div style="font-size:26px;font-weight:800;color:#fff;margin-bottom:10px;">${r.final_diagnosis||'Unknown'}</div>
      <div style="display:flex;gap:24px;font-size:12px;color:#c8f0e4;">
        <span>${t('confidenceLabel')||'Confidence'}: <strong>${r.confidence_score}%</strong></span>
        <span>${t('severityLabel')||'Severity'}: <strong>${r.severity||'N/A'}</strong></span>
        <span>${t('recoveryTime')||'Recovery'}: <strong>${r.recovery_time||'Consult doctor'}</strong></span>
      </div>
    </div>

    <!-- Symptoms -->
    <div style="margin-bottom:20px;">
      <div style="font-size:10px;font-weight:700;color:#8899aa;letter-spacing:.08em;text-transform:uppercase;border-bottom:1px solid #dde3ec;padding-bottom:6px;margin-bottom:10px;">${(t('symptoms')||'SYMPTOMS').toUpperCase()}</div>
      <div style="background:#f7f9fc;border-radius:8px;padding:14px 18px;font-size:13px;color:#2d3748;">${lastAnalysis.symptoms||'—'}</div>
    </div>

    <!-- Disease probability -->
    <div style="margin-bottom:20px;">
      <div style="font-size:10px;font-weight:700;color:#8899aa;letter-spacing:.08em;text-transform:uppercase;border-bottom:1px solid #dde3ec;padding-bottom:6px;margin-bottom:10px;">${(t('allDiseases')||'DISEASE PROBABILITY').toUpperCase()}</div>
      ${(r.diseases||[]).map((d,i) => `
        <div style="display:flex;align-items:center;gap:12px;padding:10px 14px;border-radius:8px;margin-bottom:6px;background:${i===0?'#e3f2fd':'#f7f9fc'};border:1.5px solid ${i===0?'#1565c0':'#dde3ec'};">
          <div style="width:26px;height:26px;border-radius:50%;background:${i===0?'#1565c0':'#8c9baf'};display:flex;align-items:center;justify-content:center;color:#fff;font-size:11px;font-weight:700;flex-shrink:0;">${i+1}</div>
          <div style="flex:1;font-size:13px;font-weight:${i===0?'700':'500'};color:${i===0?'#1565c0':'#2d3748'};">${d.name||'—'}</div>
          <div style="font-size:13px;font-weight:700;color:${i===0?'#1565c0':'#6478a0'};">${d.confidence}%</div>
        </div>
      `).join('')}
    </div>

    <!-- Clinical reasoning -->
    ${r.clinical_reasoning ? `
    <div style="margin-bottom:20px;">
      <div style="font-size:10px;font-weight:700;color:#8899aa;letter-spacing:.08em;text-transform:uppercase;border-bottom:1px solid #dde3ec;padding-bottom:6px;margin-bottom:10px;">${(t('clinicalReasoning')||'CLINICAL REASONING').toUpperCase()}</div>
      <div style="background:#f7f9fc;border-left:4px solid #1565c0;border-radius:0 8px 8px 0;padding:14px 18px;font-size:13px;color:#2d3748;line-height:1.7;">${r.clinical_reasoning}</div>
    </div>` : ''}

    <!-- Medicines -->
    <div style="margin-bottom:20px;">
      <div style="font-size:10px;font-weight:700;color:#8899aa;letter-spacing:.08em;text-transform:uppercase;border-bottom:1px solid #dde3ec;padding-bottom:6px;margin-bottom:10px;">${(t('medicinesTitle')||'RECOMMENDED MEDICINES').toUpperCase()}</div>
      ${(r.medicines||[]).map((m,i) => `
        <div style="padding:12px 16px;border-radius:8px;margin-bottom:6px;background:${i%2===0?'#f7f9fc':'#fff'};border:1px solid #dde3ec;">
          <div style="font-size:13px;font-weight:700;color:#0e1117;margin-bottom:4px;">${m.name||'—'} <span style="font-weight:400;color:#8899aa;font-size:11px;">(${m.type||'Tablet'})</span></div>
          <div style="font-size:12px;color:#6b7a99;">${t('dosageFreq')||'Dosage'}: ${m.dosage||'—'} &nbsp;|&nbsp; ${m.frequency||'—'} &nbsp;|&nbsp; ${m.duration||'—'} &nbsp;|&nbsp; <span style="color:#1565c0;font-weight:600;">${m.price_range||'—'}</span></div>
          ${m.notes ? `<div style="font-size:11px;color:#aab0bc;margin-top:4px;">Note: ${m.notes}</div>` : ''}
        </div>
      `).join('')}
    </div>

    <!-- Diet -->
    ${(r.diet?.recommended?.length || r.diet?.avoid?.length) ? `
    <div style="margin-bottom:20px;">
      <div style="font-size:10px;font-weight:700;color:#8899aa;letter-spacing:.08em;text-transform:uppercase;border-bottom:1px solid #dde3ec;padding-bottom:6px;margin-bottom:10px;">${(t('dietTitle')||'DIET RECOMMENDATIONS').toUpperCase()}</div>
      <div style="display:flex;gap:12px;">
        <div style="flex:1;background:#e8f6f2;border:1.5px solid #1565c0;border-radius:8px;padding:14px 16px;">
          <div style="font-size:12px;font-weight:700;color:#1565c0;margin-bottom:8px;">${(t('recommendedFoods')||'✅ Recommended').replace('✅ ','')}</div>
          ${(r.diet.recommended||[]).map(i=>`<div style="font-size:12px;color:#2d4a40;margin-bottom:4px;">• ${i}</div>`).join('')}
        </div>
        <div style="flex:1;background:#fdf2f0;border:1.5px solid #c94a2b;border-radius:8px;padding:14px 16px;">
          <div style="font-size:12px;font-weight:700;color:#c94a2b;margin-bottom:8px;">${(t('foodsToAvoid')||'❌ Avoid').replace('❌ ','')}</div>
          ${(r.diet.avoid||[]).map(i=>`<div style="font-size:12px;color:#5a2a20;margin-bottom:4px;">• ${i}</div>`).join('')}
        </div>
      </div>
    </div>` : ''}

    <!-- Precautions -->
    ${(r.precautions?.length) ? `
    <div style="margin-bottom:20px;">
      <div style="font-size:10px;font-weight:700;color:#8899aa;letter-spacing:.08em;text-transform:uppercase;border-bottom:1px solid #dde3ec;padding-bottom:6px;margin-bottom:10px;">${(t('precautionsTitle')||'PRECAUTIONS').toUpperCase()}</div>
      ${r.precautions.map(p=>`<div style="background:#fff9ec;border:1px solid #c67c12;border-radius:8px;padding:10px 14px;margin-bottom:6px;font-size:12px;color:#7a4a08;">• ${p}</div>`).join('')}
    </div>` : ''}

    <!-- When to see doctor -->
    ${r.when_to_see_doctor ? `
    <div style="margin-bottom:20px;">
      <div style="background:#e8eeff;border:1.5px solid #5078c8;border-radius:8px;padding:14px 18px;font-size:13px;color:#2846a0;">
        <strong>${t('emergencyGuide')||'When to See a Doctor'}:</strong> ${r.when_to_see_doctor}
      </div>
    </div>` : ''}

    <!-- Footer -->
    <div style="background:#0e1117;border-radius:8px;padding:14px 20px;margin-top:10px;display:flex;justify-content:space-between;align-items:center;">
      <div style="font-size:11px;color:#42a5f5;">MediSmart AI — Educational use only. Always consult a licensed physician.</div>
    </div>
  `;

  document.body.appendChild(wrapper);

  try {
    const canvas = await html2canvas(wrapper, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#ffffff',
      logging: false,
      width: 794,
    });
    document.body.removeChild(wrapper);

    const { jsPDF } = window.jspdf;
    const imgData = canvas.toDataURL('image/png');
    const pageW = 210, pageH = 297;
    const imgW = pageW;
    const imgH = (canvas.height * pageW) / canvas.width;
    const doc = new jsPDF({ unit: 'mm', format: 'a4' });

    let heightLeft = imgH;
    let position = 0;
    doc.addImage(imgData, 'PNG', 0, position, imgW, imgH);
    heightLeft -= pageH;

    while (heightLeft > 0) {
      position -= pageH;
      doc.addPage();
      doc.addImage(imgData, 'PNG', 0, position, imgW, imgH);
      heightLeft -= pageH;
    }

    const u2 = currentUser || {};
    const safeName = (`${u2.firstName||''} ${u2.lastName||''}`.trim() || u2.username || 'Patient').replace(/\s+/g, '_');
    doc.save(`MediSmart_Report_${safeName}_${new Date().toISOString().slice(0,10)}.pdf`);
  } catch(err) {
    if (document.body.contains(wrapper)) document.body.removeChild(wrapper);
    console.error('PDF generation failed:', err);
    alert('PDF generation failed. Please try again.');
  }
}

// ═══════════════════════════════════════════
// EMAIL REMINDERS — EmailJS Integration
// ═══════════════════════════════════════════
let smsReminders = [];  // loaded from server on boot
let smsIntervals = {};

// EmailJS credentials (pre-configured)
let ejsConfig = {
  serviceId:  'service_il6l91j',
  templateId: 'template_7l3lfi7',
  publicKey:  'C7KnVFPxbEtFwZnX2'
};