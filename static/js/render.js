// ═══════════════════════════════════════════
// RENDER MEDICINE
// ═══════════════════════════════════════════
function renderMedicine(r) {
  const container = document.getElementById('medicine-content');
  let html = '';

  html += `<div class="card" style="margin-bottom:20px;">
    <div class="card-header"><div class="card-header-icon icon-sage">💊</div><h2>${t('medicinesTitle')}</h2></div>
    <div class="card-body">
      <div class="med-list">`;

  (r.medicines || []).forEach(m => {
    html += `<div class="med-item">
      <div>
        <div class="med-name">${m.name}</div>
        <div class="med-meta">
          <span class="med-tag">${m.type || 'Tablet'}</span>
          <span class="med-tag">${m.dosage}</span>
          <span class="med-tag green">${m.frequency}</span>
          <span class="med-tag green">${m.duration}</span>
        </div>
        ${m.notes ? `<div class="text-sm text-muted" style="margin-top:5px;">📝 ${m.notes}</div>` : ''}
      </div>
      <div class="med-price">${m.price_range}</div>
    </div>`;
  });

  if (!(r.medicines || []).length) {
    html += `<p class="text-muted">No specific medicines recommended. Consult a doctor.</p>`;
  }
  html += `</div></div></div>`;

  html += `<div class="card" style="margin-bottom:20px;">
    <div class="card-header"><div class="card-header-icon icon-sage">🥗</div><h2>${t('dietTitle')}</h2></div>
    <div class="card-body">
      <div class="diet-grid">
        <div class="diet-box rec">
          <div class="diet-box-title">✅ ${t('recommendedFoodsLabel')}</div>
          <ul class="diet-list">
            ${(r.diet?.recommended||['No specific restrictions']).map(i=>`<li>${i}</li>`).join('')}
          </ul>
        </div>
        <div class="diet-box avoid">
          <div class="diet-box-title">❌ ${t('foodsToAvoidLabel')}</div>
          <ul class="diet-list">
            ${(r.diet?.avoid||['No specific items']).map(i=>`<li>${i}</li>`).join('')}
          </ul>
        </div>
      </div>
    </div>
  </div>`;

  if (r.precautions?.length) {
    html += `<div class="card" style="margin-bottom:20px;">
      <div class="card-header"><div class="card-header-icon icon-amber">🛡️</div><h2>${t('precautionsTitle')}</h2></div>
      <div class="card-body">
        <div class="precaution-list">
          ${r.precautions.map(p=>`<div class="precaution-item"><span class="precaution-icon">⚠️</span>${p}</div>`).join('')}
        </div>
      </div>
    </div>`;
  }

  html += `<div class="alert alert-info">
    <span>&#x26A0;&#xFE0F;</span>
    <span>${t('aiDisclaimer')}</span>
  </div>`;

  container.innerHTML = html;
}

// ═══════════════════════════════════════════
// PROFILE
// ═══════════════════════════════════════════
function renderSidebarUser() {
  if (!currentUser) return;
  const full = `${currentUser.firstName} ${currentUser.lastName}`.trim() || currentUser.username;
  const initials = ((currentUser.firstName || currentUser.username || '?')[0]).toUpperCase();
  document.getElementById('sidebar-user-info').innerHTML = `
    <div class="brand-user-chip" onclick="showSection('profile')" title="@${currentUser.username}">
      <div class="brand-avatar">${initials}</div>
      <span class="brand-username">${full}</span>
    </div>
    <button class="brand-logout" onclick="logout()">${t('logoutBtn')}</button>`;
}

function renderProfile() {
  if (!currentUser) return;
  const u = currentUser;
  const full = `${u.firstName} ${u.lastName}`.trim() || u.username;
  const initials = ((u.firstName||'?')[0]+(u.lastName||'?')[0]).toUpperCase();

  let html = `
    <div class="profile-hero">
      <div class="profile-avatar">${initials}</div>
      <div>
        <div class="profile-name">${full}</div>
        <div class="profile-username">@${u.username}</div>
        <div class="profile-badges">
          ${u.blood  ? `<div class="profile-badge">Blood: ${u.blood}</div>` : ''}
          ${u.gender ? `<div class="profile-badge">${u.gender}</div>` : ''}
          <div class="profile-badge">Member since ${u.createdAt||'Today'}</div>
        </div>
      </div>
    </div>`;

  html += `<div class="card" style="margin-bottom:20px;">
    <div class="card-header"><div class="card-header-icon icon-mist">📋</div><h2>${t('healthOverview')}</h2></div>
    <div class="card-body">
      <div class="info-grid">
        <div><div class="info-label">${t('ageLabel')}</div><div class="info-value">${u.age||'—'} ${t('years')}</div></div>
        <div><div class="info-label">${t('weightLabel')}</div><div class="info-value">${u.weight||'—'} kg</div></div>
        <div><div class="info-label">${t('bloodGroupLabel')}</div><div class="info-value">${u.blood||'—'}</div></div>
        <div><div class="info-label">${t('genderLabel')}</div><div class="info-value">${u.gender||'—'}</div></div>
      </div>
    </div>
  </div>`;

  html += `<div class="card" style="margin-bottom:20px;">
    <div class="card-header"><div class="card-header-icon icon-amber">📁</div><h2>${t('medicalBackground')}</h2></div>
    <div class="card-body">
      <form onsubmit="saveProfile(event)" class="section-gap">
        <div class="field">
          <label>${t('knownAllergiesLabel')}</label>
          <input type="text" id="profile-allergies" value="${u.allergies||''}" placeholder="${t('allergyPlaceholder')}"/>
        </div>
        <div class="field">
          <label>${t('currentMedicationsLabel')}</label>
          <input type="text" id="profile-medications" value="${u.medications||''}" placeholder="${t('medicationPlaceholder')}"/>
        </div>
        <div class="field">
          <label>${t('medicalHistoryLabel')}</label>
          <textarea id="profile-history" rows="3" placeholder="${t('historyPlaceholder')}">${u.history||''}</textarea>
        </div>
        <div id="profile-save-msg" style="display:none"></div>
        <div><button type="submit" class="btn btn-sage">${t('saveChanges')}</button></div>
      </form>
    </div>
  </div>`;

  if (lastAnalysis) {
    html += `<div class="card" style="margin-bottom:20px;">
      <div class="card-header"><div class="card-header-icon icon-sage">🕐</div><h2>${t('lastAnalysisTitle')}</h2></div>
      <div class="card-body">
        <div class="info-grid">
          <div><div class="info-label">${t('dateLabel')}</div><div class="info-value">${lastAnalysis.timestamp}</div></div>
          <div><div class="info-label">${t('diagnosisLabel')}</div><div class="info-value">${lastAnalysis.result.final_diagnosis}</div></div>
          <div><div class="info-label">${t('confidenceLabel')}</div><div class="info-value">${lastAnalysis.result.confidence_score}%</div></div>
          <div><div class="info-label">${t('severityLabel')}</div><div class="info-value">${lastAnalysis.result.severity||'N/A'}</div></div>
        </div>
        <div style="margin-top:14px;">
          <button class="btn btn-ghost btn-sm" onclick="showSection('results')">${t('viewFullResults')}</button>
        </div>
      </div>
    </div>`;
  }

  document.getElementById('profile-content').innerHTML = html;
}

async function saveProfile(e) {
  e.preventDefault();
  const allergies   = document.getElementById('profile-allergies').value;
  const medications = document.getElementById('profile-medications').value;
  const history     = document.getElementById('profile-history').value;

  currentUser.allergies   = allergies;
  currentUser.medications = medications;
  currentUser.history     = history;

  await apiPut('/api/profile', {
    known_allergies:     allergies,
    current_medications: medications,
    medical_history:     history,
  });

  document.getElementById('input-allergies').value   = allergies;
  document.getElementById('input-medications').value = medications;
  document.getElementById('input-history').value     = history;

  const msg = document.getElementById('profile-save-msg');
  msg.className = 'alert alert-success';
  msg.textContent = t('profileSaved');
  msg.style.display = 'flex';
  setTimeout(() => msg.style.display = 'none', 3000);
}

// ═══════════════════════════════════════════
// DARK MODE
// ═══════════════════════════════════════════
let darkMode = localStorage.getItem('medismart_dark') === 'true';

function applyDarkMode() {
  document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
  const toggle = document.getElementById('dm-toggle');
  if (toggle) toggle.classList.toggle('on', darkMode);
}

function toggleDarkMode() {
  darkMode = !darkMode;
  localStorage.setItem('medismart_dark', darkMode);
  applyDarkMode();
}
