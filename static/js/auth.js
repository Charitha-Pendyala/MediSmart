// ═══════════════════════════════════════════
// AUTH
// ═══════════════════════════════════════════
function switchAuthTab(tab) {
  document.querySelectorAll('.auth-tab').forEach((t,i) => {
    t.classList.toggle('active', (i===0&&tab==='login')||(i===1&&tab==='register'));
  });
  document.getElementById('form-login').classList.toggle('active', tab==='login');
  document.getElementById('form-register').classList.toggle('active', tab==='register');
}

async function handleLogin(e) {
  e.preventDefault();
  const username = document.getElementById('login-username').value.trim();
  const password = document.getElementById('login-password').value;
  const err = document.getElementById('login-error');
  const btn = e.submitter || e.target.querySelector('button[type=submit]');
  if (btn) { btn.disabled = true; btn.textContent = 'Signing in…'; }
  const res = await apiPost('/api/login', { username, password });
  if (btn) { btn.disabled = false; btn.textContent = (t('signInBtn') || 'Sign In →'); }
  if (res.error) { showAlert(err, res.error); return; }
  err.style.display = 'none';
  currentUser = mapUser(res.user);
  await loadRemindersFromServer();
  bootApp();
}

async function handleRegister(e) {
  e.preventDefault();
  const err = document.getElementById('reg-error');
  const btn = e.submitter || e.target.querySelector('button[type=submit]');
  if (btn) { btn.disabled = true; btn.textContent = 'Creating…'; }
  const res = await apiPost('/api/register', {
    username:   document.getElementById('reg-username').value.trim(),
    password:   document.getElementById('reg-password').value,
    first_name: document.getElementById('reg-first').value.trim(),
    last_name:  document.getElementById('reg-last').value.trim(),
    age:        document.getElementById('reg-age').value,
    gender:     document.getElementById('reg-gender').value,
    weight:     document.getElementById('reg-weight').value,
    blood_group:document.getElementById('reg-blood').value,
  });
  if (btn) { btn.disabled = false; btn.textContent = (t('createAccount') || 'Create Account →'); }
  if (res.error) { showAlert(err, res.error); return; }
  err.style.display = 'none';
  currentUser = mapUser(res.user);
  await loadRemindersFromServer();
  bootApp();
}

// Map server user object to the shape the frontend expects
function mapUser(u) {
  return {
    username:    u.username,
    firstName:   u.first_name,
    lastName:    u.last_name,
    age:         u.age,
    gender:      u.gender,
    weight:      u.weight,
    blood:       u.blood_group,
    allergies:   u.known_allergies,
    medications: u.current_medications,
    history:     u.medical_history,
    createdAt:   u.created_at,
  };
}

function bootApp() {
  document.getElementById('page-auth').classList.remove('active');
  document.getElementById('page-app').classList.add('active');
  renderSidebarUser();
  buildSymptomChips();
  prefillVitals();
  renderProfile();
  handleApiKeyDisplay();
  showSection('symptoms');
  applyTranslations();
}

async function logout() {
  await apiPost('/api/logout', {});
  currentUser = null; lastAnalysis = null;
  smsReminders = []; smsIntervals = {};
  document.getElementById('page-app').classList.remove('active');
  document.getElementById('page-auth').classList.add('active');
  document.getElementById('login-username').value = '';
  document.getElementById('login-password').value = '';
}

// ═══════════════════════════════════════════
// API KEY — now server-managed
// ═══════════════════════════════════════════
function handleApiKeyDisplay() {
  // Key is on the server. Just show the badge.
  const badge = document.getElementById('api-saved-badge');
  if (badge) badge.style.display = 'flex';
}
