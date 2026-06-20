
// ═══════════════════════════════════════════
// STATE  (backend-powered)
// ═══════════════════════════════════════════
let currentUser = null;
let lastAnalysis = null;
let _csrfToken = '';

// ── Fetch CSRF token on page load ──
async function initCsrf() {
  try {
    const r = await fetch('/api/csrf-token', { credentials: 'same-origin' });
    const d = await r.json();
    _csrfToken = d.csrf_token || '';
  } catch(e) { console.warn('CSRF init failed', e); }
}
initCsrf();

// ── API helpers ──────────────────────────────
async function apiPost(url, data) {
  const r = await fetch(url, {
    method: 'POST',
    headers: {'Content-Type':'application/json', 'X-CSRFToken': _csrfToken},
    credentials: 'same-origin',
    body: JSON.stringify(data)
  });
  return r.json();
}
async function apiGet(url) {
  const r = await fetch(url, { credentials: 'same-origin' });
  return r.json();
}
async function apiPut(url, data) {
  const r = await fetch(url, {
    method: 'PUT',
    headers: {'Content-Type':'application/json', 'X-CSRFToken': _csrfToken},
    credentials: 'same-origin',
    body: JSON.stringify(data)
  });
  return r.json();
}
async function apiDelete(url) {
  const r = await fetch(url, {
    method: 'DELETE',
    headers: {'X-CSRFToken': _csrfToken},
    credentials: 'same-origin'
  });
  return r.json();
}

const COMMON_SYMPTOMS = [
  'Fever','Headache','Cough','Cold','Sore Throat','Nausea','Vomiting',
  'Diarrhea','Stomach Pain','Fatigue','Body Pain','Joint Pain','Back Pain',
  'Chest Pain','Shortness of Breath','Dizziness','Skin Rash','Itching',
  'Loss of Appetite','Weight Loss','Frequent Urination','Excessive Thirst',
  'Blurred Vision','Runny Nose','Sneezing','Muscle Weakness','Swelling',
  'Insomnia','Anxiety','Palpitations'
];

const EMERGENCY_KEYWORDS = [
  // Cardiac
  'chest pain','heart attack','cardiac arrest','chest tightness','left arm pain',
  'jaw pain with chest','palpitations severe','heart failure','irregular heartbeat severe',
  // Breathing
  'shortness of breath','difficulty breathing','cannot breathe','severe breathlessness',
  'breathlessness at night','rapid breathing','wheezing severe','choking',
  // Neurological
  'stroke','paralysis','seizure','unconscious','loss of consciousness','sudden confusion',
  'slurred speech','facial drooping','sudden severe headache','sudden vision loss',
  'sudden numbness','coordination problems','fainting','blackout',
  // Bleeding
  'severe bleeding','coughing blood','blood in stool','blood in urine',
  'vomiting blood','rectal bleeding','heavy bleeding',
  // Allergic / Toxic
  'anaphylaxis','severe allergic','swollen throat','throat tightness',
  // High Fever / Infection
  'high fever','fever above 104','fever with stiff neck','fever with rash',
  'meningitis','sepsis','toxic shock',
  // Abdominal
  'severe abdominal pain','appendicitis','intestinal obstruction',
  // Mental / Overdose
  'suicidal','overdose','poisoning','drug overdose'
];

// ── Real-time emergency check on chip select or text input ──
function liveEmergencyCheck() {
  const manualText = (document.getElementById('symptom-text')?.value || '').toLowerCase();
  const selectedChips = [...document.querySelectorAll('.symptom-chip.selected')].map(c => c.textContent.toLowerCase()).join(' ');
  const combined = manualText + ' ' + selectedChips;
  const hit = EMERGENCY_KEYWORDS.find(k => combined.includes(k));
  const banner = document.getElementById('live-emergency-banner');
  if (!banner) return;
  if (hit) {
    banner.style.display = 'flex';
    banner.querySelector('.emg-keyword').textContent = hit.toUpperCase();
  } else {
    banner.style.display = 'none';
  }
}
