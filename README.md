# MediSmart — AI-Powered Medical Assistant

An AI-driven health application for symptom diagnosis, medication reminders, and emergency guidance. Built with Flask, SQLite, and the DeepSeek LLM API.

---

## Features

- **AI Symptom Analysis** — DeepSeek LLM diagnoses symptoms with confidence scores and severity levels
- **Follow-up Consultation** — AI doctor asks clarifying questions before diagnosis
- **Medicine & Diet Plans** — Personalized recommendations with Indian price ranges
- **Medication Reminders** — Server-scheduled email reminders via EmailJS (tab-independent)
- **Emergency Detection** — Real-time keyword detection with emergency contact numbers
- **Health Profile** — Persistent user health data (allergies, medications, history)
- **Multilingual** — English, Hindi, Telugu, Tamil, Kannada, Bengali
- **Dark Mode** — Full dark/light theme support
- **PDF Reports** — Downloadable diagnosis reports

---

## Project Structure

```
medismart/
├── app.py                  # Flask application & API routes
├── config.py               # Centralized configuration & constants
├── requirements.txt        # Python dependencies
├── .env.example            # Environment variable template
├── .gitignore
│
├── static/
│   ├── css/
│   │   └── main.css        # All styles (design tokens, components, dark mode)
│   └── js/
│       ├── api.js          # CSRF, API helpers, emergency keywords
│       ├── auth.js         # Login, register, logout
│       ├── ui.js           # Dark mode, translations, i18n (6 languages)
│       ├── symptoms.js     # Symptom chips, vitals, AI analysis call
│       ├── render.js       # Render results, medicine, profile sections
│       ├── emergency.js    # Emergency section renderer
│       ├── followup.js     # AI doctor follow-up chat flow
│       ├── pdf.js          # PDF report generation
│       └── reminders.js    # Reminder CRUD, EmailJS, scheduling
│
├── templates/
│   └── index.html          # Single-page app shell (HTML only, no inline JS/CSS)
│
└── tests/
    └── test_app.py         # Unit & integration tests (pytest)
```

---

## Setup

### 1. Clone and create virtual environment

```bash
git clone <your-repo-url>
cd medismart
python -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # Mac/Linux
```

### 2. Install dependencies

```bash
pip install -r requirements.txt
```

### 3. Configure environment

```bash
cp .env.example .env
```

Edit `.env` and fill in three values:

| Variable | How to get it |
|----------|--------------|
| `SECRET_KEY` | Run: `python -c "import secrets; print(secrets.token_hex(32))"` |
| `DEEPSEEK_API_KEY` | Get from [platform.deepseek.com](https://platform.deepseek.com) → API Keys |
| `FERNET_KEY` | Run: `python -c "from cryptography.fernet import Fernet; print(Fernet.generate_key().decode())"` |

### 4. Run

```bash
python app.py
```

Visit `http://localhost:5000`

---

## Running Tests

```bash
pytest tests/ -v
```

Expected output: 25+ tests covering auth, profile, analyses, reminders, settings, and security.

---

## Security Features

| Feature | Implementation |
|---------|---------------|
| Session security | Stable `SECRET_KEY` from environment |
| API key protection | DeepSeek key never leaves the server |
| CSRF protection | `flask-wtf` tokens on all state-changing routes |
| Brute-force protection | `flask-limiter` — 5 login attempts/minute |
| AI rate limiting | 20 analyses/hour per IP |
| Input validation | `marshmallow` schemas on every endpoint |
| Credential encryption | EmailJS credentials encrypted with `cryptography.Fernet` |
| Server-side scheduling | `APScheduler` — reminders fire without browser tab open |
| Paginated responses | Analyses paginated to prevent large payload attacks |

---

## Production Deployment

1. Set `FLASK_ENV=production` in `.env`
2. Use PostgreSQL: set `DATABASE_URL=postgresql://...`
3. Run with Gunicorn: `gunicorn -w 4 app:app`
4. Put behind Nginx with HTTPS

---

## Research & Recognition

- **Published Paper:** IJMTST — DOI: [10.5281/zenodo.19536533](https://doi.org/10.5281/zenodo.19536533)
- **Indian Patent Filed:** Application No. 202641027935 A

---

## Disclaimer

MediSmart is for educational purposes only. It does not replace professional medical advice. Always consult a qualified doctor for diagnosis and treatment.
