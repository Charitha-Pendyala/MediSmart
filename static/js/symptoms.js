// ═══════════════════════════════════════════
// NAVIGATION
// ═══════════════════════════════════════════
function showSection(name) {
  document.querySelectorAll('.section-content').forEach(s => s.style.display = 'none');
  document.querySelectorAll('.nav-item, .top-nav-item').forEach(n => n.classList.remove('active'));
  const el = document.getElementById('section-' + name);
  if (!el) return;
  el.style.display = 'flex';
  el.style.flexDirection = 'column';
  const nav = document.getElementById('nav-' + name);
  if (nav) nav.classList.add('active');
  // SMS reminders section init
  if (name === 'reminders') {
    renderRemindersList();
    setTodayDates();
    if (lastAnalysis) renderSMSAutofill(lastAnalysis.result);
    const tk = document.getElementById('textbelt-key-input');
    if (tk && textbeltKey && textbeltKey !== 'textbelt') tk.value = textbeltKey;
  }
  // Emergency section — always re-render for current language
  if (name === 'emergency') {
    renderEmergencySection();
  }
}

// ═══════════════════════════════════════════
// SYMPTOM CHIPS
// ═══════════════════════════════════════════
function buildSymptomChips() {
  const wrap = document.getElementById('symptom-chips');
  if (!wrap) return;
  wrap.innerHTML = '';
  const lang = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  const symptoms = lang.commonSymptoms || TRANSLATIONS.en.commonSymptoms;
  symptoms.forEach(s => {
    const chip = document.createElement('div');
    chip.className = 'symptom-chip';
    chip.textContent = s;
    chip.onclick = () => { chip.classList.toggle('selected'); liveEmergencyCheck(); };
    wrap.appendChild(chip);
  });
}

function getSelectedSymptoms() {
  return [...document.querySelectorAll('.symptom-chip.selected')].map(c => c.textContent);
}

function prefillVitals() {
  if (!currentUser) return;
  if (currentUser.age)        document.getElementById('vital-age').value    = currentUser.age;
  if (currentUser.weight)     document.getElementById('vital-weight').value = currentUser.weight;
  if (currentUser.blood)      document.getElementById('vital-blood').value  = currentUser.blood;
  if (currentUser.allergies)  document.getElementById('input-allergies').value   = currentUser.allergies;
  if (currentUser.medications)document.getElementById('input-medications').value = currentUser.medications;
  if (currentUser.history)    document.getElementById('input-history').value     = currentUser.history;
}

// ═══════════════════════════════════════════
// EMERGENCY CHECK
// ═══════════════════════════════════════════
function checkEmergency(text) {
  const lower = text.toLowerCase();
  return EMERGENCY_KEYWORDS.find(k => lower.includes(k)) || null;
}

// ═══════════════════════════════════════════
// AI ANALYSIS
// ═══════════════════════════════════════════
async function analyzeSymptoms() {
  const manualText = document.getElementById('symptom-text').value.trim();
  const selected   = getSelectedSymptoms();
  const allSymptoms = [...new Set([
    ...manualText.split(/[,\n]/).map(s => s.trim()).filter(Boolean),
    ...selected
  ])].join(', ');

  if (!allSymptoms) {
    alert(t('pleaseDescribe'));
    return;
  }

  const age         = document.getElementById('vital-age').value;
  const weight      = document.getElementById('vital-weight').value;
  const bp          = document.getElementById('vital-bp').value;
  const temp        = document.getElementById('vital-temp').value;
  const hr          = document.getElementById('vital-hr').value;
  const blood       = document.getElementById('vital-blood').value;
  const allergies   = document.getElementById('input-allergies').value;
  const medications = document.getElementById('input-medications').value;
  const history     = document.getElementById('input-history').value;

  const emergencyKw = checkEmergency(allSymptoms);
  document.getElementById('loading-overlay').classList.add('show');

  const lang = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  const responseLang = lang.analyzePromptLang || 'English';

  try {
    // API call now goes to OUR Flask backend — key never leaves the server
    const res = await fetch('/api/analyze', {
      method: 'POST',
      headers: {'Content-Type':'application/json','X-CSRFToken':_csrfToken},
      credentials: 'same-origin',
      body: JSON.stringify({
        symptoms: allSymptoms,
        age, weight, bp, temp, hr, blood, allergies, medications, history,
        followup_qa: followupAnswers,
        language: responseLang
      })
    });

    const data = await res.json();

    if (!res.ok || data.error) {
      throw new Error(data.error || 'Analysis failed');
    }

    const result = data.result;

    lastAnalysis = {
      result, symptoms: allSymptoms, emergencyKw,
      timestamp: new Date().toLocaleString(),
      followupQA: followupAnswers.slice()
    };

    document.getElementById('loading-overlay').classList.remove('show');
    document.getElementById('followup-panel').style.display = 'none';
    followupAnswers = [];
    followupQuestions = [];
    renderResults(result, allSymptoms, emergencyKw);
    renderMedicine(result);
    const pdfBtn = document.getElementById('pdf-btn');
    if (pdfBtn) pdfBtn.style.display = 'flex';
    const pdfBtnMed = document.getElementById('pdf-btn-med');
    if (pdfBtnMed) pdfBtnMed.style.display = 'flex';
    renderSMSAutofill(result);
    showSection('results');

  } catch (err) {
    document.getElementById('loading-overlay').classList.remove('show');
    alert('Error: ' + err.message + '\n\nPlease try again.');
  }
}

// ═══════════════════════════════════════════
// RENDER RESULTS
// ═══════════════════════════════════════════
function renderResults(r, symptoms, emergencyKw) {
  const container = document.getElementById('results-content');
  const severityColor = {
    Mild:     'var(--sage)',
    Moderate: 'var(--amber)',
    Severe:   'var(--coral)'
  };
  const sColor = severityColor[r.severity] || 'var(--sage)';

  let html = '';

  if (emergencyKw) {
    const emergencyMsg = t('emergencyDetectedAlert') ||
      `🚨 EMERGENCY DETECTED — Please call 112 immediately or go to the nearest hospital. Do not delay.`;
    html += `<div class="alert-emergency" style="background:linear-gradient(135deg,#7f0000,#c0392b);border:2px solid #ff4444;border-radius:14px;padding:20px 24px;margin-bottom:20px;animation:emergencyPulse 1.2s ease-in-out infinite;box-shadow:0 0 32px rgba(255,68,68,.6);">
      <div style="font-size:1.2rem;font-weight:800;color:#fff;margin-bottom:6px;">🚨 EMERGENCY DETECTED: <span style="text-decoration:underline;">${emergencyKw.toUpperCase()}</span></div>
      <div style="color:rgba(255,255,255,.92);font-size:.95rem;margin-bottom:14px;">The AI has identified a potentially <b>life-threatening symptom</b>. Please do not delay — go to the hospital Emergency ward <b>immediately</b>.</div>
      <div style="display:flex;flex-wrap:wrap;gap:10px;">
        <a href="tel:112" style="display:inline-flex;align-items:center;gap:8px;background:#fff;color:#c0392b;font-weight:800;font-size:.95rem;padding:11px 22px;border-radius:999px;text-decoration:none;box-shadow:0 4px 14px rgba(0,0,0,.3);">📞 Call 112 NOW</a>
        <a href="tel:108" style="display:inline-flex;align-items:center;gap:8px;background:rgba(255,255,255,.18);color:#fff;font-weight:700;font-size:.95rem;padding:11px 22px;border-radius:999px;text-decoration:none;border:1.5px solid rgba(255,255,255,.45);">🚑 Ambulance 108</a>
        <button onclick="showSection('emergency')" style="display:inline-flex;align-items:center;gap:8px;background:rgba(255,255,255,.12);color:#fff;font-weight:700;font-size:.92rem;padding:11px 22px;border-radius:999px;border:1.5px solid rgba(255,255,255,.35);cursor:pointer;">🏥 View Emergency Guide</button>
      </div>
    </div>`;
  }

  // Also check if AI itself flagged Severe — show urgent hospital advisory
  if (!emergencyKw && r.severity === 'Severe') {
    html += `<div style="background:linear-gradient(135deg,#7a2d00,#d35400);border:2px solid #e67e22;border-radius:14px;padding:18px 22px;margin-bottom:20px;box-shadow:0 0 20px rgba(230,126,34,.4);">
      <div style="font-size:1.05rem;font-weight:800;color:#fff;margin-bottom:5px;">⚠️ SEVERE CONDITION — Hospital Visit Strongly Advised</div>
      <div style="color:rgba(255,255,255,.9);font-size:.92rem;margin-bottom:12px;">The AI has assessed your condition as <b>Severe</b>. Please consult a doctor or visit a hospital as soon as possible. Do not self-medicate.</div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <a href="tel:112" style="display:inline-flex;align-items:center;gap:7px;background:#fff;color:#d35400;font-weight:800;font-size:.9rem;padding:9px 18px;border-radius:999px;text-decoration:none;">📞 Call 112</a>
        <button onclick="showSection('emergency')" style="display:inline-flex;align-items:center;gap:7px;background:rgba(255,255,255,.15);color:#fff;font-weight:700;font-size:.9rem;padding:9px 18px;border-radius:999px;border:1.5px solid rgba(255,255,255,.4);cursor:pointer;">🏥 Emergency Guide</button>
      </div>
    </div>`;
  }

  html += `<div class="result-hero">
    <div class="result-hero-label">AI Diagnosis — ${new Date().toLocaleString()}</div>
    <div class="result-hero-diagnosis">${r.final_diagnosis || 'Unknown'}</div>
    <div class="result-hero-meta">
      <div class="result-hero-badge">📈 Confidence: <strong>${r.confidence_score}%</strong></div>
      <div class="result-hero-badge" style="color:${sColor}">⚡ Severity: <strong>${r.severity || 'N/A'}</strong></div>
      <div class="result-hero-badge">⏱ Recovery: <strong>${r.recovery_time || 'N/A'}</strong></div>
    </div>
  </div>`;

  html += `<div class="card" style="margin-bottom:20px;">
    <div class="card-header"><div class="card-header-icon icon-sage">🩺</div><h2>Symptoms Analyzed</h2></div>
    <div class="card-body">
      <div class="symptom-chips">
        ${symptoms.split(',').map(s => `<div class="symptom-chip selected" style="cursor:default">${s.trim()}</div>`).join('')}
      </div>
    </div>
  </div>`;

  html += `<div class="card" style="margin-bottom:20px;">
    <div class="card-header"><div class="card-header-icon icon-mist">🦠</div><h2>Disease Analysis</h2></div>
    <div class="card-body">
      <div class="disease-list">`;

  (r.diseases || []).forEach((d, i) => {
    html += `<div class="disease-item ${i===0?'top':''}">
      <div class="disease-rank">${i+1}</div>
      <div style="flex:1">
        <div class="disease-name">${d.name}</div>
        ${d.icd_code ? `<div class="text-sm text-muted">ICD: ${d.icd_code}</div>` : ''}
      </div>
      <div class="conf-bar-wrap">
        <div class="conf-bar-bg"><div class="conf-bar-fill" style="width:${d.confidence}%"></div></div>
      </div>
      <div class="disease-conf">${d.confidence}%</div>
    </div>`;
  });

  html += `</div></div></div>`;

  if (r.clinical_reasoning) {
    html += `<div class="card" style="margin-bottom:20px;">
      <div class="card-header"><div class="card-header-icon icon-sage">🔬</div><h2>Clinical Reasoning</h2></div>
      <div class="card-body"><div class="reasoning-box">${r.clinical_reasoning}</div></div>
    </div>`;
  }

  if (r.when_to_see_doctor) {
    html += `<div class="alert alert-info" style="margin-bottom:20px;">
      <span>🏥</span><span><strong>When to See a Doctor:</strong> ${r.when_to_see_doctor}</span>
    </div>`;
  }

  if (r.lifestyle_tips?.length) {
    html += `<div class="card" style="margin-bottom:20px;">
      <div class="card-header"><div class="card-header-icon icon-sage">✨</div><h2>Lifestyle Tips</h2></div>
      <div class="card-body">
        <div class="precaution-list">
          ${r.lifestyle_tips.map(t => `<div class="precaution-item"><span class="precaution-icon">💡</span>${t}</div>`).join('')}
        </div>
      </div>
    </div>`;
  }

  html += `<div class="alert alert-info">
    <span>ℹ️</span>
    <span>This AI analysis is for educational purposes only and does not replace professional medical advice. Always consult a qualified doctor for diagnosis and treatment.</span>
  </div>`;

  container.innerHTML = html;
}
