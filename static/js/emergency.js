// ═══════════════════════════════════════════
function renderEmergencySection() {
  const container = document.getElementById('emergency-dynamic-content');
  if (!container) return;
  const lang = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  const en = TRANSLATIONS.en;

  // Emergency numbers — use current lang if available, else English
  const numbers = lang.emergencyNumbers || en.emergencyNumbers;
  const numbersHTML = numbers.map(n =>
    `<a href="tel:${n.num.replace(/[^0-9]/g,'')}" class="emerg-num">
      <div><div class="emerg-num-digit">${n.num}</div><div class="emerg-num-label">${n.label}</div></div>
    </a>`
  ).join('');

  // Warning signs
  const warnings = lang.emergencyWarnings || en.emergencyWarnings;
  const warningsHTML = warnings.map(w =>
    `<div class="sign-card">
      <div class="sign-icon">${w.icon}</div>
      <div><div class="sign-title">${w.title}</div><div class="sign-desc">${w.desc}</div></div>
    </div>`
  ).join('');

  // First aid steps
  const firstAid = lang.emergencyFirstAid || en.emergencyFirstAid;
  const firstAidHTML = firstAid.map(s =>
    `<div class="fa-step">
      <div class="fa-step-num">${s.num}</div>
      <div class="fa-step-text"><strong>${s.strong}</strong>${s.text}</div>
    </div>`
  ).join('');

  container.innerHTML = `
    <div class="emergency-hero">
      <h2>${t('emergencyHeroTitle')}</h2>
      <p>${t('emergencyHeroDesc')}</p>
      <div class="emergency-numbers">${numbersHTML}</div>
    </div>

    <div class="card" style="margin-bottom:22px;">
      <div class="card-header">
        <div class="card-header-icon icon-coral">⚠️</div>
        <h2>${t('criticalWarnings')}</h2>
      </div>
      <div class="card-body">
        <div class="emergency-signs">${warningsHTML}</div>
      </div>
    </div>

    <div class="card" style="margin-bottom:22px;">
      <div class="card-header">
        <div class="card-header-icon icon-sage">🩹</div>
        <h2>${t('firstAidTitle')}</h2>
      </div>
      <div class="card-body">
        <div class="first-aid-steps">${firstAidHTML}</div>
      </div>
    </div>

    <div class="alert alert-info">
      <span>ℹ️</span>
      <span>${t('emergencyRefInfo')}</span>
    </div>
  `;
}


// ═══════════════════════════════════════════
// AI DOCTOR CHATBOT — UNLIMITED, CONVERSATIONAL
// ═══════════════════════════════════════════
let chatHistory       = [];   // [{role:'assistant'|'user', content:'...'}]
let chatAnswers       = [];   // [{question, answer}] for final analysis
let chatSymptoms      = '';
let chatSatisfied     = false;
let chatCurrentQ      = null; // {text, type, options}