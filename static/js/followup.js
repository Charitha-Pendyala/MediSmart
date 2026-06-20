
function getChatSystemPrompt() {
  const lang = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  const responseLang = lang.analyzePromptLang || 'English';
  return `You are Dr. MediSmart, a warm, empathetic, and highly experienced general physician conducting a medical consultation.
Your goal is to gather COMPLETE information through natural conversation before giving a diagnosis.
Ask ONE focused question at a time. Keep questions SHORT and SIMPLE — no medical jargon.
Vary question types intelligently: yes/no, open text, multiple choice, scale.
Ask about: symptom details, duration, severity, location, triggers, associated symptoms, medical history, medications, allergies.
When you have gathered ENOUGH information to make a confident diagnosis (usually 8–15 questions), set "satisfied": true.
ALWAYS respond in ${responseLang}.
ALWAYS return ONLY valid JSON — no markdown, no text outside JSON.

JSON format for each turn:
{
  "message": "A SHORT warm acknowledgment of the patient's last answer ONLY (e.g. 'I see, thank you for sharing that.' or 'Got it, that helps me understand.'). Do NOT include the next question here. Leave empty string if this is the first question.",
  "question": "Your next question in ${responseLang} — this is the ONLY place the question should appear",
  "type": "yesno | text | multichoice | scale",
  "options": ["option1", "option2", ...],
  "satisfied": false
}

When done gathering info:
{
  "message": "Warm closing message in ${responseLang} — thank them and say you will now analyze their symptoms",
  "question": "",
  "type": "done",
  "options": [],
  "satisfied": true
}

Rules:
- "options" is required for both "text" and "multichoice" types — always provide 4-6 relevant quick-select suggestions that directly match the question being asked. Omit only for "yesno" and "scale".
- "type" must be one of: yesno, text, multichoice, scale, done
- Never repeat a question already asked
- Be conversational — acknowledge each answer before asking the next
- For scale questions, the patient will answer 1–10`;
}

function getChatUserMessage(symptoms) {
  const lang = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  const responseLang = lang.analyzePromptLang || 'English';
  return `Patient's reported symptoms: ${symptoms}

This is the START of the consultation. Please ask your FIRST question in ${responseLang}.
Remember: ONE question at a time. Be warm and empathetic.`;
}

async function startFollowup() {
  const manualText = document.getElementById('symptom-text').value.trim();
  const selected   = getSelectedSymptoms();
  const allSymptoms = [...new Set([
    ...manualText.split(/[,\n]/).map(s => s.trim()).filter(Boolean),
    ...selected
  ])].filter(Boolean);

  if (!allSymptoms.length) { alert(t('pleaseEnterSymptoms')); return; }

  // Reset state
  chatHistory   = [];
  chatAnswers   = [];
  chatSymptoms  = allSymptoms.join(', ');
  chatSatisfied = false;
  chatCurrentQ  = null;
  followupAnswers = []; // keep for analyzeSymptoms compatibility

  // Show panel
  const panel = document.getElementById('followup-panel');
  panel.style.display = 'block';
  panel.scrollIntoView({ behavior: 'smooth', block: 'start' });

  // Reset UI
  document.getElementById('chat-messages').innerHTML = '';
  document.getElementById('fq-loading').style.display = 'none';
  document.getElementById('chat-chips-area').style.display = 'none';
  document.getElementById('chat-chips-area').innerHTML = '';
  document.getElementById('chat-input-bar').style.display = 'none';
  document.getElementById('fq-done').style.display = 'none';
  document.getElementById('fq-progress-label').textContent = t('upToQuestions') ? (typeof t('upToQuestions') === 'function' ? t('upToQuestions')('∞') : '') : '';

  // Update status label
  const statusEl = document.getElementById('chat-status-label');
  if (statusEl) statusEl.textContent = t('consultingNow') || 'Consulting now';

  await chatFetchNextQuestion();
}

async function chatFetchNextQuestion() {
  // Show typing indicator
  document.getElementById('fq-loading').style.display = 'block';
  document.getElementById('chat-chips-area').style.display = 'none';
  document.getElementById('chat-input-bar').style.display = 'none';
  chatScrollBottom();

  // Build messages for API
  const messages = [
    { role: 'system', content: getChatSystemPrompt() }
  ];

  if (chatHistory.length === 0) {
    // First question
    messages.push({ role: 'user', content: getChatUserMessage(chatSymptoms) });
  } else {
    // Full conversation so far
    messages.push({ role: 'user', content: getChatUserMessage(chatSymptoms) });
    chatHistory.forEach(h => messages.push(h));
  }

  try {
    const res = await fetch('/api/followup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-CSRFToken': _csrfToken },
      credentials: 'same-origin',
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages,
        temperature: 0.6,
        max_tokens: 400,
        response_format: { type: 'json_object' }
      })
    });

    const data = await res.json();
    const raw  = data.choices[0].message.content;
    const parsed = JSON.parse(raw);

    // Add AI response to history
    chatHistory.push({ role: 'assistant', content: raw });

    document.getElementById('fq-loading').style.display = 'none';

    if (parsed.satisfied || parsed.type === 'done') {
      // Show closing message if any
      if (parsed.message) chatAddDoctorBubble(parsed.message);
      chatScrollBottom();
      setTimeout(() => chatShowDone(), 800);
      return;
    }

    // Show AI's acknowledgment message if present — but only if it's not the same as the question (prevent duplicates)
    if (parsed.message && parsed.message.trim() && parsed.message.trim() !== parsed.question?.trim()) {
      // Also strip out the question text if the AI accidentally included it inside the message
      const msgText = parsed.question
        ? parsed.message.replace(parsed.question.trim(), '').trim().replace(/\s*[?.!,]?\s*$/, '').trim()
        : parsed.message.trim();
      if (msgText) chatAddDoctorBubble(msgText, false);
    }

    // Then show the question
    if (parsed.question) {
      chatAddDoctorBubble(parsed.question, true);
      chatCurrentQ = { text: parsed.question, type: parsed.type || 'text', options: parsed.options || [] };
      chatRenderAnswerUI(chatCurrentQ);
    }

    // Update counter
    const statusEl = document.getElementById('fq-progress-label');
    if (statusEl) statusEl.textContent = chatAnswers.length > 0 ? `${chatAnswers.length} ${t('answeredLabel') ? (typeof t('answeredLabel') === 'function' ? '' : '') : ''}` : '';

    chatScrollBottom();

  } catch(e) {
    document.getElementById('fq-loading').style.display = 'none';
    // Fallback question
    const fb = chatGetFallback();
    chatAddDoctorBubble(fb.text, true);
    chatCurrentQ = fb;
    chatRenderAnswerUI(fb);
    chatScrollBottom();
  }
}

function chatGetFallback() {
  const fallbacks = [
    { text: t('fbHowLong')  || 'How many days have you had these symptoms?', type: 'multichoice', options: t('cbDay')  || ['1 day','2–3 days','4–7 days','1–2 weeks','2+ weeks'] },
    { text: t('fbFever')    || 'Do you have a fever?', type: 'yesno', options: [] },
    { text: t('fbWhere')    || 'Where exactly do you feel the discomfort?', type: 'multichoice', options: t('cbLocation') || ['Head','Chest','Stomach','Back','Limbs','Whole body'] },
    { text: t('fbWorse')    || 'Are symptoms getting worse?', type: 'yesno', options: [] },
    { text: t('fbSeverity') || 'How severe is your discomfort on a scale of 1–10?', type: 'scale', options: [] },
    { text: t('fbBefore')   || 'Have you experienced this before?', type: 'yesno', options: [] },
    { text: t('fbDescribe') || 'How would you describe the discomfort?', type: 'multichoice', options: t('cbPain') || ['Dull ache','Sharp pain','Burning','Pressure','Throbbing'] },
    { text: t('fbMeds')     || 'Have you taken any medicines?', type: 'multichoice', options: t('cbMed') || ['Paracetamol','Antacid','Antibiotics','Home remedy','None'] },
    { text: t('fbTrigger')  || 'What makes it better or worse?', type: 'multichoice', options: t('cbTrigger') || ['Rest helps','Food worsens','Stress worsens','Heat/cold worsens'] },
    { text: t('fbAppetite') || 'Have you lost your appetite?', type: 'yesno', options: [] },
  ];
  return fallbacks[chatAnswers.length % fallbacks.length];
}

function chatRenderAnswerUI(q) {
  const chipsArea = document.getElementById('chat-chips-area');
  const inputBar  = document.getElementById('chat-input-bar');
  const textarea  = document.getElementById('chat-user-input');

  chipsArea.innerHTML = '';
  chipsArea.style.display = 'none';

  if (q.type === 'yesno') {
    // Yes / No chips
    chipsArea.style.display = 'flex';
    chipsArea.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;padding:12px 20px 0;background:var(--bg-muted,#f4f6f9);';
    [t('yesLabel')||'Yes', t('noLabel')||'No'].forEach(opt => {
      const btn = document.createElement('button');
      btn.textContent = opt;
      btn.style.cssText = `padding:9px 22px;border:1.5px solid var(--bdr,#dde3ec);border-radius:var(--r-pill,9999px);font-size:.88rem;font-weight:600;cursor:pointer;background:var(--bg-card,#fff);color:var(--text-base,#0e1117);transition:.15s;font-family:var(--font-sans);`;
      btn.onmouseover = () => { btn.style.borderColor='var(--sage)'; btn.style.color='var(--sage)'; };
      btn.onmouseout  = () => { btn.style.borderColor='var(--bdr,#dde3ec)'; btn.style.color='var(--text-base,#0e1117)'; };
      btn.onclick = () => chatSubmitAnswer(opt, false);
      chipsArea.appendChild(btn);
    });
    inputBar.style.display = 'flex';
    textarea.placeholder = t('typeYourAnswer') || 'Or type your answer…';

  } else if (q.type === 'scale') {
    // 1–10 scale
    chipsArea.style.display = 'flex';
    chipsArea.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;padding:12px 20px 4px;background:var(--bg-muted,#f4f6f9);';
    const hint = document.createElement('div');
    hint.style.cssText = 'width:100%;font-size:.77rem;color:var(--text-muted);font-weight:600;margin-bottom:4px;';
    hint.textContent = t('scaleHint') || '1 = Very mild  ·  10 = Unbearable';
    chipsArea.appendChild(hint);
    for (let i = 1; i <= 10; i++) {
      const col = i <= 3 ? '#22c55e' : i <= 6 ? '#f59e0b' : '#ef4444';
      const btn = document.createElement('button');
      btn.textContent = i;
      btn.style.cssText = `width:38px;height:38px;border-radius:50%;border:2px solid ${col};background:transparent;color:${col};font-weight:700;font-size:.9rem;cursor:pointer;transition:.15s;font-family:var(--font-sans);`;
      btn.onmouseover = () => { btn.style.background=col; btn.style.color='#fff'; };
      btn.onmouseout  = () => { btn.style.background='transparent'; btn.style.color=col; };
      btn.onclick = () => chatSubmitAnswer(`${i}/10`, false);
      chipsArea.appendChild(btn);
    }
    inputBar.style.display = 'flex';
    textarea.placeholder = t('typeYourAnswer') || 'Or type your answer…';

  } else if (q.type === 'multichoice' && q.options && q.options.length) {
    // Smart checkboxes — user can pick multiple OR type
    chipsArea.style.display = 'block';
    chipsArea.style.cssText = 'display:block;padding:12px 20px 0;background:var(--bg-muted,#f4f6f9);';

    const hint = document.createElement('div');
    hint.style.cssText = 'font-size:.76rem;font-weight:700;color:var(--text-muted);margin-bottom:8px;text-transform:uppercase;letter-spacing:.06em;';
    hint.textContent = '✅ ' + (t('selectOption') || 'Select the best option') + ' ' + (t('orTypeBelow') ? '— ' + t('orTypeBelow') : '');
    chipsArea.appendChild(hint);

    const grid = document.createElement('div');
    grid.style.cssText = 'display:flex;flex-wrap:wrap;gap:7px;margin-bottom:0;';
    const selectedOpts = new Set();

    q.options.forEach(opt => {
      const lbl = document.createElement('label');
      lbl.style.cssText = 'display:flex;align-items:center;gap:7px;padding:8px 14px;border:1.5px solid var(--bdr,#dde3ec);border-radius:var(--r-pill,9999px);cursor:pointer;font-size:.84rem;font-weight:500;color:var(--ink-60,#2d3748);background:var(--bg-card,#fff);transition:.15s;user-select:none;';
      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.value = opt;
      cb.style.cssText = 'width:14px;height:14px;accent-color:var(--sage,#1565c0);cursor:pointer;flex-shrink:0;';
      cb.addEventListener('change', () => {
        if (cb.checked) {
          selectedOpts.add(opt);
          lbl.style.borderColor = 'var(--sage,#1565c0)';
          lbl.style.background  = 'var(--sage-light,#e3f2fd)';
          lbl.style.color       = 'var(--sage,#1565c0)';
        } else {
          selectedOpts.delete(opt);
          lbl.style.borderColor = 'var(--bdr,#dde3ec)';
          lbl.style.background  = 'var(--bg-card,#fff)';
          lbl.style.color       = 'var(--ink-60,#2d3748)';
        }
        // Sync to textarea
        const ta = document.getElementById('chat-user-input');
        if (ta) ta.value = [...selectedOpts].join(', ');
      });
      lbl.appendChild(cb);
      lbl.appendChild(document.createTextNode(opt));
      grid.appendChild(lbl);
    });
    chipsArea.appendChild(grid);
    inputBar.style.display = 'flex';
    textarea.placeholder = t('typeYourAnswer') || 'Or type your answer here…';

  } else {
    // Plain text
    inputBar.style.display = 'flex';
    textarea.placeholder = t('typeYourAnswer') || 'Type your answer here…';

    // Use AI-provided options for text questions (returned directly from DeepSeek)
    const autoOpts = (q.options && q.options.length) ? q.options : [];

    if (autoOpts.length) {
      chipsArea.style.display = 'block';
      chipsArea.style.cssText = 'display:block;padding:10px 20px 0;background:var(--bg-muted,#f4f6f9);';
      const hint = document.createElement('div');
      hint.style.cssText = 'font-size:.76rem;font-weight:700;color:var(--text-muted);margin-bottom:7px;text-transform:uppercase;letter-spacing:.06em;';
      hint.textContent = '✅ ' + (t('selectOption') || 'Quick select') + ':';
      chipsArea.appendChild(hint);
      const row = document.createElement('div');
      row.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;';
      const selectedSet = new Set();
      autoOpts.forEach(opt => {
        const lbl = document.createElement('label');
        lbl.style.cssText = 'display:flex;align-items:center;gap:6px;padding:7px 12px;border:1.5px solid var(--bdr,#dde3ec);border-radius:var(--r-pill,9999px);cursor:pointer;font-size:.82rem;font-weight:500;color:var(--ink-60,#2d3748);background:var(--bg-card,#fff);transition:.15s;user-select:none;';
        const cb = document.createElement('input');
        cb.type = 'checkbox'; cb.value = opt;
        cb.style.cssText = 'width:13px;height:13px;accent-color:var(--sage,#1565c0);cursor:pointer;';
        cb.addEventListener('change', () => {
          if (cb.checked) { selectedSet.add(opt); lbl.style.borderColor='var(--sage)'; lbl.style.background='var(--sage-light,#e3f2fd)'; lbl.style.color='var(--sage)'; }
          else { selectedSet.delete(opt); lbl.style.borderColor='var(--bdr,#dde3ec)'; lbl.style.background='var(--bg-card,#fff)'; lbl.style.color='var(--ink-60,#2d3748)'; }
          const ta = document.getElementById('chat-user-input');
          if (ta) ta.value = [...selectedSet].join(', ');
        });
        lbl.appendChild(cb); lbl.appendChild(document.createTextNode(opt)); row.appendChild(lbl);
      });
      chipsArea.appendChild(row);
    }
  }

  textarea.value = '';
  textarea.style.height = 'auto';
  setTimeout(() => textarea.focus(), 100);
  chatScrollBottom();
}

async function chatSendMessage() {
  const textarea = document.getElementById('chat-user-input');
  const val = textarea.value.trim();
  if (!val) return;
  if (!chatCurrentQ) return;

  await chatSubmitAnswer(val, true);
}

async function chatSubmitAnswer(answer, fromText) {
  if (!chatCurrentQ) return;

  const question = chatCurrentQ.text;

  // Hide input area immediately
  document.getElementById('chat-chips-area').style.display = 'none';
  document.getElementById('chat-input-bar').style.display = 'none';
  document.getElementById('chat-user-input').value = '';

  // Show user bubble
  chatAddUserBubble(answer);
  chatScrollBottom();

  // Record
  chatAnswers.push({ question, answer });
  followupAnswers = chatAnswers; // sync for analyzeSymptoms

  // Update counter
  const statusEl = document.getElementById('fq-progress-label');
  if (statusEl) statusEl.textContent = chatAnswers.length > 0 ? `${chatAnswers.length} Q&A` : '';

  // Add to history for AI
  chatHistory.push({ role: 'user', content: `Q: ${question}\nA: ${answer}` });

  // Fetch next
  await chatFetchNextQuestion();
}

function chatAddDoctorBubble(text, isQuestion = false) {
  const msgs = document.getElementById('chat-messages');
  const wrap = document.createElement('div');
  wrap.style.cssText = 'display:flex;align-items:flex-start;gap:10px;animation:pgIn .3s ease;';
  wrap.innerHTML = `
    <div style="width:32px;height:32px;border-radius:50%;background:linear-gradient(135deg,var(--sage,#1565c0),#1976d2);display:grid;place-items:center;font-size:15px;flex-shrink:0;margin-top:2px;box-shadow:0 2px 8px rgba(21,101,192,.25);">🩺</div>
    <div style="max-width:78%;padding:12px 16px;background:var(--bg-card,#fff);border:1.5px solid ${isQuestion?'var(--sage,#1565c0)':'var(--bdr,#dde3ec)'};border-radius:4px 18px 18px 18px;font-size:.9rem;line-height:1.55;color:var(--text-base,#0e1117);box-shadow:0 2px 8px rgba(14,17,23,.06);${isQuestion?'font-weight:500;':''}">${escapeHtml(text)}</div>`;
  msgs.appendChild(wrap);
}

function chatAddUserBubble(text) {
  const msgs = document.getElementById('chat-messages');
  const wrap = document.createElement('div');
  wrap.style.cssText = 'display:flex;justify-content:flex-end;animation:pgIn .3s ease;';
  wrap.innerHTML = `
    <div style="max-width:72%;padding:11px 16px;background:linear-gradient(135deg,var(--sage,#1565c0),#1976d2);border-radius:18px 4px 18px 18px;font-size:.9rem;line-height:1.5;color:#fff;box-shadow:0 2px 8px rgba(21,101,192,.28);">${escapeHtml(text)}</div>`;
  msgs.appendChild(wrap);
}

function chatShowDone() {
  document.getElementById('chat-chips-area').style.display = 'none';
  document.getElementById('chat-input-bar').style.display = 'none';
  document.getElementById('fq-done').style.display = 'block';

  const statusEl = document.getElementById('fq-progress-label');
  if (statusEl) statusEl.textContent = `${chatAnswers.length} Q&A ✓`;

  applyTranslations();
}

function chatScrollBottom() {
  const msgs = document.getElementById('chat-messages');
  if (msgs) setTimeout(() => { msgs.scrollTop = msgs.scrollHeight; }, 50);
}

function skipFollowup() {
  chatAnswers   = [];
  followupAnswers = [];
  document.getElementById('followup-panel').style.display = 'none';
  analyzeSymptoms();
}

function runAnalysisWithFollowup() {
  analyzeSymptoms();
  setTimeout(() => {
    showSection('results');
    const btn = document.getElementById('pdf-btn');
    if (btn) btn.style.display = 'flex';
  }, 1000);
}

function escapeHtml(str) {
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

// ═══════════════════════════════════════════
// UTILS
// ═══════════════════════════════════════════
function showAlert(el, msg) {
  el.textContent = msg;
  el.style.display = 'flex';
}

// ═══════════════════════════════════════════
// PDF REPORT GENERATOR — Professional Clean Layout