
// ── EmailJS Config Management (credentials are hardcoded) ───────────────
function saveEmailJSConfig() { /* no-op: credentials are pre-configured */ }
function clearEmailJSConfig() { /* no-op: credentials are pre-configured */ }

function updateEmailJSBadge(configured) {
  const badge = document.getElementById('emailjs-status-badge');
  if (!badge) return;
  if (configured) {
    badge.style.background = 'var(--sage-light)';
    badge.style.color = 'var(--sage)';
    badge.textContent = '✅ CONFIGURED';
  } else {
    badge.style.background = 'var(--amber-light)';
    badge.style.color = 'var(--amber)';
    badge.textContent = 'NOT CONFIGURED';
  }
}

function showConfigStatus(el, type, msg) {
  if (!el) return;
  el.style.display = 'block';
  const colors = {
    success: 'rgba(21,101,192,.1)',
    error:   'rgba(201,74,43,.1)',
    info:    'rgba(14,17,23,.05)'
  };
  const textColors = {
    success: 'var(--sage)',
    error:   'var(--coral)',
    info:    'var(--ink-60)'
  };
  el.innerHTML = `<div style="padding:10px 14px;border-radius:var(--r-md);background:${colors[type]};color:${textColors[type]};font-size:.84rem;font-weight:600;">${msg}</div>`;
  setTimeout(() => el.style.display = 'none', 5000);
}

// ── Send Email via EmailJS ──────────────────
async function sendEmailViaEmailJS(reminder) {
  if (!ejsConfig.serviceId || !ejsConfig.templateId || !ejsConfig.publicKey) {
    console.warn('EmailJS not configured — skipping email.');
    return false;
  }
  if (!reminder.email) {
    console.warn('No email address for this reminder — skipping email.');
    return false;
  }

  try {
    emailjs.init({ publicKey: ejsConfig.publicKey });

    const templateParams = {
      to_name:        reminder.name || 'Patient',
      to_email:       reminder.email,
      medicine:       reminder.med || 'Medicine',
      dosage:         reminder.dosage || 'As prescribed',
      time:           reminder.time || '',
      duration:       reminder.duration || '',
      custom_message: reminder.custom || 'Take care and follow your doctor\'s advice.',
      sent_at:        new Date().toLocaleString()
    };

    await emailjs.send(ejsConfig.serviceId, ejsConfig.templateId, templateParams);
    console.log(`✅ Email sent to ${reminder.email}`);
    return true;
  } catch (err) {
    console.error('EmailJS send failed:', err);
    return false;
  }
}

// ── Test EmailJS from config card ───────────
async function testEmailJS() {
  const testEmail = document.getElementById('ejs-test-email').value.trim();
  const statusEl  = document.getElementById('emailjs-config-status');

  if (!ejsConfig.serviceId) {
    showConfigStatus(statusEl, 'error', '⚠️ Save your EmailJS config first before testing.');
    return;
  }
  if (!testEmail) {
    showConfigStatus(statusEl, 'error', '⚠️ Enter your email address in the "Your Email" field below.');
    return;
  }

  showConfigStatus(statusEl, 'info', '📤 Sending test email…');

  const testReminder = {
    name: currentUser ? `${currentUser.firstName || ''} ${currentUser.lastName || ''}`.trim() || 'Test User' : 'Test User',
    email: testEmail,
    med: 'Paracetamol 500mg (TEST)',
    dosage: '1 tablet',
    time: new Date().toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'}),
    duration: '5 days',
    custom: 'This is a test reminder from MediSmart. If you received this, email reminders are working!'
  };

  const success = await sendEmailViaEmailJS(testReminder);
  if (success) {
    showConfigStatus(statusEl, 'success', `✅ Test email sent to ${testEmail}! Check your inbox (and spam folder).`);
  } else {
    showConfigStatus(statusEl, 'error', '❌ Email failed. Check your Service ID, Template ID, and Public Key. Also ensure your EmailJS template has {{to_email}} in the To field.');
  }
}

// ── Test email from the reminder form ───────
async function sendTestEmail() {
  const email  = document.getElementById('sms-email').value.trim();
  const name   = document.getElementById('sms-patient-name').value.trim() || 'Patient';
  const med    = document.getElementById('sms-medicine').value.trim() || 'Medicine';
  const dosage = document.getElementById('sms-dosage').value.trim();
  const status = document.getElementById('sms-add-status');
  if (!ejsConfig.serviceId) {
    status.style.display = 'block';
    status.innerHTML = `<div style="padding:10px 14px;border-radius:var(--r-md);background:rgba(201,74,43,.1);color:var(--coral);font-size:.84rem;font-weight:600;">⚠️ EmailJS not configured. Fill in the EmailJS Setup card above first.</div>`;
    setTimeout(() => status.style.display = 'none', 4000); return;
  }
  if (!email) {
    status.style.display = 'block';
    status.innerHTML = `<div style="padding:10px 14px;border-radius:var(--r-md);background:rgba(201,74,43,.1);color:var(--coral);font-size:.84rem;font-weight:600;">⚠️ Enter the patient's email address first.</div>`;
    setTimeout(() => status.style.display = 'none', 4000); return;
  }
  status.style.display = 'block';
  status.innerHTML = `<div style="padding:10px 14px;border-radius:var(--r-md);background:rgba(21,101,192,.08);color:var(--sage);font-size:.84rem;font-weight:600;">📤 Sending test email to ${email}…</div>`;
  const ok = await sendEmailViaEmailJS({ name, email, med, dosage, time: new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}), custom: 'This is a test reminder from MediSmart.' });
  status.innerHTML = ok
    ? `<div style="padding:10px 14px;border-radius:var(--r-md);background:rgba(21,101,192,.1);color:var(--sage);font-size:.84rem;font-weight:600;">✅ Test email sent to ${email}! Check your inbox.</div>`
    : `<div style="padding:10px 14px;border-radius:var(--r-md);background:rgba(201,74,43,.1);color:var(--coral);font-size:.84rem;font-weight:600;">❌ Email failed. Check EmailJS config above.</div>`;
  setTimeout(() => status.style.display = 'none', 5000);
}

// ── Init EmailJS on page load if previously saved ──
function initEmailJSIfSaved() {
  // Credentials are hardcoded — always initialise automatically
  try {
    emailjs.init({ publicKey: ejsConfig.publicKey });
  } catch(e) { console.warn('EmailJS init failed:', e); }
}

function saveTextbeltKey() { /* compatibility stub */ }

function requestNotifPermission() {
  const st = document.getElementById('notif-status');
  if (!('Notification' in window)) { if (st) st.textContent = '⚠️ Browser does not support notifications.'; return; }
  if (Notification.permission === 'granted') {
    if (st) st.textContent = '✅ Notifications already enabled!';
    new Notification('💊 MediSmart', { body: 'Notifications working!', tag: 'test' }); return;
  }
  Notification.requestPermission().then(perm => {
    if (!st) return;
    if (perm === 'granted') {
      st.textContent = '✅ Notifications enabled!';
      new Notification('💊 MediSmart', { body: 'You will now get medicine reminders on time.', tag: 'test' });
    } else {
      st.textContent = '⚠️ Notifications blocked. Use email reminders instead.';
    }
  });
}

function setTodayDates() {
  const today = new Date().toISOString().slice(0,10);
  const end   = new Date(Date.now() + 7*86400000).toISOString().slice(0,10);
  const sd = document.getElementById('sms-start-date');
  const ed = document.getElementById('sms-end-date');
  if (sd && !sd.value) sd.value = today;
  if (ed && !ed.value) ed.value = end;
}

function renderSMSAutofill(r) {
  const card = document.getElementById('sms-autofill-card');
  const cont = document.getElementById('sms-autofill-meds');
  if (!card || !cont || !r.medicines?.length) { if (card) card.style.display = 'none'; return; }
  card.style.display = '';
  cont.innerHTML = r.medicines.map(m => `
    <button class="btn btn-ghost btn-sm" style="gap:6px;" onclick='autofillSMSMed(${JSON.stringify(m)})'>
      💊 ${m.name} — ${m.dosage} ${m.frequency}
    </button>`).join('');
}

function autofillSMSMed(m) {
  const mEl   = document.getElementById('sms-medicine');
  const dEl   = document.getElementById('sms-dosage');
  const durEl = document.getElementById('sms-duration');
  if (mEl)   mEl.value   = m.name + (m.dosage ? ' ' + m.dosage : '');
  if (dEl)   dEl.value   = m.frequency || '';
  if (durEl) durEl.value = m.duration  || '';
  setTodayDates();
  showSection('reminders');
  setTimeout(() => { const el = document.getElementById('sms-email'); if(el) el.focus(); }, 200);
}

async function addSMSReminder() {
  const name    = document.getElementById('sms-patient-name').value.trim();
  const email   = document.getElementById('sms-email').value.trim();
  const med     = document.getElementById('sms-medicine').value.trim();
  const dosage  = document.getElementById('sms-dosage').value.trim();
  const duration= document.getElementById('sms-duration').value.trim();
  const time    = document.getElementById('sms-time').value;
  const startD  = document.getElementById('sms-start-date').value;
  const endD    = document.getElementById('sms-end-date').value;
  const custom  = document.getElementById('sms-custom-msg').value.trim();
  const status  = document.getElementById('sms-add-status');

  if (!med || !time) {
    status.style.display = 'block';
    status.innerHTML = `<div class="alert alert-error" style="margin:0;padding:10px 14px;">⚠️ Medicine name and Reminder Time are required.</div>`;
    setTimeout(() => status.style.display = 'none', 4000); return;
  }
  if (!email) {
    status.style.display = 'block';
    status.innerHTML = `<div class="alert alert-error" style="margin:0;padding:10px 14px;">⚠️ Please enter the patient's Gmail address. It is required to send reminders.</div>`;
    setTimeout(() => status.style.display = 'none', 4000); return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    status.style.display = 'block';
    status.innerHTML = `<div class="alert alert-error" style="margin:0;padding:10px 14px;">⚠️ Please enter a valid email address (e.g. patient@gmail.com).</div>`;
    setTimeout(() => status.style.display = 'none', 4000); return;
  }

  const res = await apiPost('/api/reminders', {
    name: name || 'Patient', email, med, dosage, duration, time,
    startD, endD, custom, active: true
  });

  if (res.error) {
    status.style.display = 'block';
    status.innerHTML = `<div class="alert alert-error" style="margin:0;padding:10px 14px;">⚠️ ${res.error}</div>`;
    setTimeout(() => status.style.display = 'none', 4000); return;
  }

  const reminder = res.reminder;
  smsReminders.push(reminder);
  scheduleReminder(reminder);
  renderRemindersList();

  const emailConfigured = ejsConfig.serviceId ? '📧 Gmail email at ' + time + ' daily' : '⚠️ EmailJS not connected yet — configure Step 1 above to activate email delivery';
  status.style.display = 'block';
  status.innerHTML = `<div class="alert alert-success" style="margin:0;padding:12px 16px;">
    ✅ Reminder saved for <b>${name || 'Patient'}</b> — <b>${med}</b><br>
    <span style="font-size:.82rem;opacity:.9;margin-top:4px;display:block;">${emailConfigured}</span>
    ${!ejsConfig.serviceId ? `<span style="font-size:.8rem;color:var(--amber);margin-top:4px;display:block;">👆 Complete Step 1 (Connect Gmail) above to start sending emails.</span>` : ''}
  </div>`;
  setTimeout(() => { if(status) status.style.display = 'none'; }, 7000);

  ['sms-patient-name','sms-email','sms-medicine','sms-dosage','sms-duration','sms-custom-msg'].forEach(id => {
    const el = document.getElementById(id); if (el) el.value = '';
  });
}

function scheduleReminder(reminder) {
  if (smsIntervals[reminder.id]) { clearTimeout(smsIntervals[reminder.id]); delete smsIntervals[reminder.id]; }
  if (!reminder.active) return;
  function scheduleNext() {
    const now = new Date();
    const [rHr, rMin] = reminder.time.split(':').map(Number);
    const next = new Date();
    next.setHours(rHr, rMin, 0, 0);
    if (next <= now) next.setDate(next.getDate() + 1);
    const msUntilNext = next - now;
    smsIntervals[reminder.id] = setTimeout(async () => {
      if (!reminder.active) return;
      const todayStr = new Date().toISOString().slice(0, 10);
      if (reminder.startD && todayStr < reminder.startD) { scheduleNext(); return; }
      if (reminder.endD   && todayStr > reminder.endD)  { updateReminderLog(reminder.id, '⏹ Reminder period ended.'); return; }
      await fireReminder(reminder);
      scheduleNext();
    }, msUntilNext);
  }
  scheduleNext();
}

// Keep legacy name for compatibility
async function sendSMS(reminder) { await fireReminder(reminder); }

async function sendTestSMS() {
  const name   = document.getElementById('sms-patient-name').value.trim() || 'Patient';
  const med    = document.getElementById('sms-medicine').value.trim() || 'Medicine';
  const dosage = document.getElementById('sms-dosage').value.trim();
  const status = document.getElementById('sms-add-status');
  if ('Notification' in window) {
    if (Notification.permission === 'default') await Notification.requestPermission();
    if (Notification.permission === 'granted') {
      new Notification('💊 MediSmart Test Reminder', {
        body: `${name}: Time to take ${med}${dosage ? ' — ' + dosage : ''}`,
        icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">💊</text></svg>',
        tag: 'medismart-test'
      });
      status.style.display = 'block';
      status.innerHTML = `<div style="padding:10px 14px;border-radius:var(--r-md);background:rgba(21,101,192,.1);color:var(--sage);font-size:.84rem;font-weight:600;">✅ Browser notification sent!</div>`;
      setTimeout(() => status.style.display = 'none', 4000); return;
    }
  }
  status.style.display = 'block';
  status.innerHTML = `<div style="padding:10px 14px;border-radius:var(--r-md);background:rgba(201,74,43,.1);color:var(--coral);font-size:.84rem;font-weight:600;">⚠️ Notifications blocked. Please enable them above.</div>`;
  setTimeout(() => status.style.display = 'none', 4000);
}

async function fireReminder(reminder) {
  const results = [];

  // 1. Send real Gmail via EmailJS
  if (reminder.email && ejsConfig.serviceId) {
    const ok = await sendEmailViaEmailJS(reminder);
    results.push(ok ? '📧 Gmail sent' : '📧 Gmail failed — check EmailJS config');
  } else if (reminder.email && !ejsConfig.serviceId) {
    results.push('📧 Gmail skipped — complete EmailJS setup (Step 1)');
  }

  // 2. Browser push notification (backup while tab is open)
  if ('Notification' in window && Notification.permission === 'granted') {
    new Notification('💊 MediSmart — Medicine Reminder', {
      body: `${reminder.name}: Time to take ${reminder.med}${reminder.dosage ? ' — ' + reminder.dosage : ''}`,
      icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">💊</text></svg>',
      tag:  'medismart-' + reminder.id
    });
    results.push('🔔 Browser alert sent');
  }

  // 3. Log result
  const logMsg = results.length
    ? results.join(' · ') + ' at ' + new Date().toLocaleTimeString()
    : '⚠️ Not delivered — connect Gmail via EmailJS (Step 1) to send real emails';
  updateReminderLog(reminder.id, logMsg);

  // 4. In-app status
  const statusDiv = document.getElementById('sms-add-status');
  if (statusDiv) {
    statusDiv.style.display = 'block';
    statusDiv.innerHTML = `<div style="padding:10px 14px;border-radius:var(--r-md);background:rgba(21,101,192,.1);color:var(--sage);font-size:.84rem;font-weight:600;">
      🔔 Reminder fired for <b>${reminder.name}</b> — <b>${reminder.med}</b> at ${reminder.time}<br>
      <span style="opacity:.8;">${results.join(' · ')}</span>
    </div>`;
    setTimeout(() => statusDiv.style.display = 'none', 6000);
  }
}

// Keep old sendSMS name for compatibility with window.load reschedule
async function sendSMS(reminder) {
  await fireReminder(reminder);
}

function showReminderNotification(reminder) {
  // Legacy — now handled inside fireReminder
  fireReminder(reminder);
}

// WhatsApp removed — Gmail-only reminders

// buildSMSMessage removed — Gmail-only

async function updateReminderLog(id, status) {
  const idx = smsReminders.findIndex(r => r.id === id);
  if (idx > -1) {
    smsReminders[idx].lastStatus = status;
    await apiPut(`/api/reminders/${id}`, { lastStatus: status });
    renderRemindersList();
  }
}

async function toggleReminderActive(id) {
  const idx = smsReminders.findIndex(r => r.id === id);
  if (idx > -1) {
    const newActive = !smsReminders[idx].active;
    smsReminders[idx].active = newActive;
    await apiPut(`/api/reminders/${id}`, { active: newActive });
    if (!newActive && smsIntervals[id]) clearTimeout(smsIntervals[id]);
    if (newActive) scheduleReminder(smsReminders[idx]);
    renderRemindersList();
  }
}

async function deleteReminder(id) {
  if (!confirm('Delete this reminder?')) return;
  if (smsIntervals[id]) clearInterval(smsIntervals[id]);
  await apiDelete(`/api/reminders/${id}`);
  smsReminders = smsReminders.filter(r => r.id !== id);
  renderRemindersList();
}

async function loadRemindersFromServer() {
  const res = await apiGet('/api/reminders');
  smsReminders = (res.reminders || []).map(r => ({
    ...r,
    id: r.id,
    name: r.name,
    med: r.med,
    dosage: r.dosage,
    time: r.time,
    email: r.email,
    startD: r.startD,
    endD: r.endD,
    custom: r.custom,
    active: r.active,
    lastStatus: r.lastStatus,
    created: r.created,
  }));
}

function renderRemindersList() {
  const cont = document.getElementById('sms-reminders-list');
  if (!cont) return;
  if (!smsReminders.length) {
    cont.innerHTML = `<div class="empty-state" style="padding:32px 16px;">
      <div class="empty-state-icon" style="font-size:32px;">📭</div>
      <h3 style="font-size:1rem;">${t('noRemindersYet')}</h3>
      <p style="color:var(--text-muted);font-size:.84rem;">Add a Gmail reminder above — the patient will receive an email at the scheduled time every day.</p>
    </div>`;
    return;
  }
  cont.innerHTML = smsReminders.map(r => `
    <div style="display:flex;align-items:flex-start;gap:14px;padding:18px;background:var(--bg-muted);border:1.5px solid ${r.active?'rgba(21,101,192,.35)':'var(--bdr)'};border-radius:var(--r-md);margin-bottom:12px;transition:.2s;box-shadow:${r.active?'0 2px 8px rgba(21,101,192,.08)':'none'};">
      <div style="font-size:26px;flex-shrink:0;margin-top:2px;">💊</div>
      <div style="flex:1;min-width:0;">
        <div style="font-weight:700;font-size:.97rem;color:var(--text-base);margin-bottom:4px;">${r.med}${r.dosage?` <span style="font-weight:400;font-size:.82rem;color:var(--text-muted);">— ${r.dosage}</span>`:''}</div>
        <div style="font-size:.82rem;color:var(--text-muted);margin-bottom:5px;display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
          <span>👤 <b>${r.name}</b></span>
          <span style="opacity:.4;">·</span>
          <span>⏰ <b>${r.time}</b> daily</span>
          ${r.email ? `<span style="opacity:.4;">·</span><span>📧 ${r.email}</span>` : ''}
          ${r.startD ? `<span style="opacity:.4;">·</span><span>📅 ${r.startD} → ${r.endD||'ongoing'}</span>` : ''}
        </div>
        ${r.custom ? `<div style="font-size:.8rem;color:var(--text-muted);font-style:italic;margin-bottom:4px;">📝 ${r.custom}</div>` : ''}
        ${r.lastStatus ? `<div style="font-size:.78rem;margin-top:5px;padding:4px 10px;background:rgba(21,101,192,.08);border-radius:4px;color:var(--sage);display:inline-block;">${r.lastStatus}</div>` : ''}
        <div style="font-size:.72rem;color:var(--text-muted);margin-top:6px;">Added: ${r.created}</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:7px;flex-shrink:0;align-items:flex-end;">
        <div style="display:flex;align-items:center;gap:8px;">
          <span style="font-size:.75rem;font-weight:700;padding:3px 9px;border-radius:999px;background:${r.active?'rgba(21,101,192,.12)':'rgba(14,17,23,.06)'};color:${r.active?'var(--sage)':'var(--text-muted)'};">${r.active?'● Active':'○ Paused'}</span>
          <button class="btn btn-ghost btn-sm" style="padding:5px 12px;font-size:.78rem;" onclick="toggleReminderActive(${r.id})">${r.active?t('pause'):t('resume')}</button>
        </div>
        ${r.email ? `<button class="btn btn-ghost btn-sm" style="padding:5px 12px;font-size:.78rem;color:var(--sage);border-color:rgba(21,101,192,.3);" onclick="sendEmailViaEmailJS(${JSON.stringify(r).replace(/"/g,'&quot;')}).then(ok=>{const msg=ok?'✅ Gmail sent to ${r.email}!':'❌ Email failed — check EmailJS config (Step 1)';alert(msg);})">📧 Send Now</button>` : ''}
        <button class="btn btn-ghost btn-sm" style="padding:5px 12px;font-size:.78rem;color:var(--coral);border-color:rgba(201,74,43,.25);" onclick="deleteReminder(${r.id})">🗑 Delete</button>
      </div>
    </div>`).join('');
}

// ── Single combined window load listener
window.addEventListener('load', async () => {
  // Init EmailJS if previously saved
  initEmailJSIfSaved();

  // Apply saved language
  const savedLang = localStorage.getItem('medismart_lang') || 'en';
  currentLang = savedLang;
  applyTranslations();

  // Highlight correct lang button
  document.querySelectorAll('.lang-btn, .lang-btn-auth').forEach(btn => {
    const oc = btn.getAttribute('onclick') || '';
    btn.classList.toggle('active', oc.includes("'" + currentLang + "'"));
  });

  // Restore session via server cookie
  try {
    const res = await apiGet('/api/me');
    if (res.user) {
      currentUser = mapUser(res.user);
      await loadRemindersFromServer();
      // Re-schedule active reminders
      smsReminders.forEach(r => { if (r.active) scheduleReminder(r); });
      bootApp();
    }
  } catch(e) {}
});

// Session managed server-side via Flask cookies
