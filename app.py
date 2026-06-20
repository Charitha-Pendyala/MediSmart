"""
MediSmart — Fixed app.py
Fixes applied:
  1. SECRET_KEY loaded from .env, never regenerated on restart
  2. DeepSeek API call moved to backend — key never exposed to browser
  3. CSRF protection on all state-changing routes (flask-wtf)
  4. Rate limiting on login and AI analysis endpoints (flask-limiter)
  5. Input validation with marshmallow schemas
  6. Reminder scheduling moved to APScheduler (server-side, tab-independent)
  7. EmailJS credentials encrypted at rest
  8. Password minimum raised to 8 characters
  9. Pagination on /api/analyses
"""

from flask import Flask, render_template, request, jsonify, session
from flask_sqlalchemy import SQLAlchemy
from flask_bcrypt import Bcrypt
from flask_cors import CORS
from flask_wtf.csrf import CSRFProtect, generate_csrf
from flask_limiter import Limiter
from flask_limiter.util import get_remote_address
from apscheduler.schedulers.background import BackgroundScheduler
from apscheduler.triggers.cron import CronTrigger
from marshmallow import Schema, fields, validate, ValidationError, EXCLUDE
from cryptography.fernet import Fernet
from datetime import datetime, timedelta
from dotenv import load_dotenv
from config import get_config
import json, os, requests, logging

load_dotenv()

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = Flask(__name__)

# ─── CONFIG ──────────────────────────────────────────────────────────────────

# FIX 1: Load secret key from environment — stable across restarts
secret_key = os.environ.get('SECRET_KEY')
if not secret_key:
    raise RuntimeError(
        "SECRET_KEY not set. Copy .env.example to .env and set SECRET_KEY."
    )

cfg = get_config()
app.config.from_object(cfg)

# Encryption key for storing EmailJS credentials
FERNET_KEY = os.environ.get('FERNET_KEY')
if not FERNET_KEY:
    # Auto-generate and warn — in production, set this in .env
    FERNET_KEY = Fernet.generate_key().decode()
    logger.warning("FERNET_KEY not set in .env — generated ephemeral key. "
                   "EmailJS credentials will be unreadable after restart. "
                   "Add FERNET_KEY=%s to your .env file.", FERNET_KEY)
fernet = Fernet(FERNET_KEY.encode() if isinstance(FERNET_KEY, str) else FERNET_KEY)

db      = SQLAlchemy(app)
bcrypt  = Bcrypt(app)
csrf    = CSRFProtect(app)
CORS(app, supports_credentials=True)

# FIX 4: Rate limiter
limiter = Limiter(
    key_func=get_remote_address,
    app=app,
    default_limits=[],          # no global limit; set per-route
    storage_uri="memory://"
)

# ─── ENCRYPTION HELPERS ──────────────────────────────────────────────────────

def encrypt_value(plain: str) -> str:
    if not plain:
        return ''
    return fernet.encrypt(plain.encode()).decode()

def decrypt_value(cipher: str) -> str:
    if not cipher:
        return ''
    try:
        return fernet.decrypt(cipher.encode()).decode()
    except Exception:
        return ''


# ─── MODELS ──────────────────────────────────────────────────────────────────

class User(db.Model):
    id            = db.Column(db.Integer, primary_key=True)
    username      = db.Column(db.String(80), unique=True, nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)
    first_name    = db.Column(db.String(80), nullable=False)
    last_name     = db.Column(db.String(80), nullable=False)
    age           = db.Column(db.Integer)
    gender        = db.Column(db.String(20))
    weight        = db.Column(db.Float)
    blood_group   = db.Column(db.String(10))
    known_allergies     = db.Column(db.Text, default='')
    current_medications = db.Column(db.Text, default='')
    medical_history     = db.Column(db.Text, default='')
    created_at    = db.Column(db.DateTime, default=datetime.utcnow)
    analyses  = db.relationship('Analysis', backref='owner', lazy=True, cascade='all, delete-orphan')
    reminders = db.relationship('Reminder', backref='owner', lazy=True, cascade='all, delete-orphan')
    settings  = db.relationship('UserSetting', backref='owner', lazy=True,
                                 cascade='all, delete-orphan', uselist=False)

    def to_dict(self):
        return {
            'id': self.id,
            'username': self.username,
            'first_name': self.first_name,
            'last_name': self.last_name,
            'age': self.age,
            'gender': self.gender,
            'weight': self.weight,
            'blood_group': self.blood_group,
            'known_allergies': self.known_allergies,
            'current_medications': self.current_medications,
            'medical_history': self.medical_history,
            'created_at': self.created_at.strftime('%b %Y') if self.created_at else '',
        }


class Analysis(db.Model):
    id          = db.Column(db.Integer, primary_key=True)
    user_id     = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    symptoms    = db.Column(db.Text, nullable=False)
    result_json = db.Column(db.Text, nullable=False)
    diagnosis   = db.Column(db.String(255))
    confidence  = db.Column(db.Float)
    severity    = db.Column(db.String(50))
    created_at  = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            'id': self.id,
            'symptoms': self.symptoms,
            'result': json.loads(self.result_json),
            'diagnosis': self.diagnosis,
            'confidence': self.confidence,
            'severity': self.severity,
            'created_at': self.created_at.strftime('%d %b %Y, %I:%M %p'),
        }


class Reminder(db.Model):
    id         = db.Column(db.Integer, primary_key=True)
    user_id    = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    name       = db.Column(db.String(120), nullable=False)
    med        = db.Column(db.String(120), nullable=False)
    dosage     = db.Column(db.String(80))
    time       = db.Column(db.String(20), nullable=False)   # "HH:MM"
    email      = db.Column(db.String(120))
    start_date = db.Column(db.String(30))
    end_date   = db.Column(db.String(30))
    custom_msg = db.Column(db.Text)
    active     = db.Column(db.Boolean, default=True)
    last_status= db.Column(db.Text)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'med': self.med,
            'dosage': self.dosage,
            'time': self.time,
            'email': self.email,
            'startD': self.start_date,
            'endD': self.end_date,
            'custom': self.custom_msg,
            'active': self.active,
            'lastStatus': self.last_status,
            'created': self.created_at.strftime('%d %b %Y'),
        }


class UserSetting(db.Model):
    id           = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False,
                              unique=True, primary_key=True)
    theme        = db.Column(db.String(20), default='light')
    language     = db.Column(db.String(10), default='en')
    # FIX 2: DeepSeek key is no longer stored per user — it's a server env variable.
    # FIX 5: EmailJS credentials encrypted at rest.
    _ejs_service  = db.Column('ejs_service',  db.Text)
    _ejs_template = db.Column('ejs_template', db.Text)
    _ejs_public   = db.Column('ejs_public',   db.Text)

    @property
    def ejs_service(self):
        return decrypt_value(self._ejs_service or '')
    @ejs_service.setter
    def ejs_service(self, v):
        self._ejs_service = encrypt_value(v or '')

    @property
    def ejs_template(self):
        return decrypt_value(self._ejs_template or '')
    @ejs_template.setter
    def ejs_template(self, v):
        self._ejs_template = encrypt_value(v or '')

    @property
    def ejs_public(self):
        return decrypt_value(self._ejs_public or '')
    @ejs_public.setter
    def ejs_public(self, v):
        self._ejs_public = encrypt_value(v or '')

    def to_dict(self):
        return {
            'theme': self.theme,
            'language': self.language,
            'ejs_service':  self.ejs_service,
            'ejs_template': self.ejs_template,
            'ejs_public':   self.ejs_public,
            # Never expose api_key to frontend — it lives on the server only
            'api_key': '*** configured on server ***' if os.environ.get('DEEPSEEK_API_KEY') else '',
        }


# ─── VALIDATION SCHEMAS ───────────────────────────────────────────────────────

class RegisterSchema(Schema):
    class Meta:
        unknown = EXCLUDE
    username   = fields.Str(required=True, validate=validate.Length(min=3, max=40))
    password   = fields.Str(required=True, validate=validate.Length(min=8, max=128))
    first_name = fields.Str(required=True, validate=validate.Length(min=1, max=80))
    last_name  = fields.Str(required=True, validate=validate.Length(min=1, max=80))
    age        = fields.Int(allow_none=True, validate=validate.Range(min=1, max=120))
    gender     = fields.Str(allow_none=True, validate=validate.OneOf(['Male','Female','Other','']))
    weight     = fields.Float(allow_none=True, validate=validate.Range(min=1, max=500))
    blood_group= fields.Str(allow_none=True, validate=validate.OneOf(
                    ['A+','A-','B+','B-','O+','O-','AB+','AB-','']))


class ProfileSchema(Schema):
    class Meta:
        unknown = EXCLUDE
    first_name          = fields.Str(validate=validate.Length(max=80))
    last_name           = fields.Str(validate=validate.Length(max=80))
    age                 = fields.Int(allow_none=True, validate=validate.Range(min=1, max=120))
    gender              = fields.Str(allow_none=True)
    weight              = fields.Float(allow_none=True, validate=validate.Range(min=1, max=500))
    blood_group         = fields.Str(validate=validate.Length(max=10))
    known_allergies     = fields.Str(validate=validate.Length(max=500))
    current_medications = fields.Str(validate=validate.Length(max=500))
    medical_history     = fields.Str(validate=validate.Length(max=2000))


class AnalysisSchema(Schema):
    class Meta:
        unknown = EXCLUDE
    symptoms = fields.Str(required=True, validate=validate.Length(min=3, max=2000))
    result   = fields.Dict(required=True)


class ReminderSchema(Schema):
    class Meta:
        unknown = EXCLUDE
    name       = fields.Str(required=True, validate=validate.Length(min=1, max=120))
    med        = fields.Str(required=True, validate=validate.Length(min=1, max=120))
    dosage     = fields.Str(validate=validate.Length(max=80))
    time       = fields.Str(required=True, validate=validate.Regexp(r'^\d{2}:\d{2}$'))
    email      = fields.Email(allow_none=True, load_default=None)
    startD     = fields.Str(validate=validate.Length(max=30), load_default='')
    endD       = fields.Str(validate=validate.Length(max=30), load_default='')
    custom     = fields.Str(validate=validate.Length(max=500), load_default='')


class AnalyzeSchema(Schema):
    """Schema for the new backend AI analysis endpoint."""
    class Meta:
        unknown = EXCLUDE
    symptoms    = fields.Str(required=True, validate=validate.Length(min=3, max=2000))
    age         = fields.Str(load_default='Not provided')
    weight      = fields.Str(load_default='Not provided')
    bp          = fields.Str(load_default='Not provided')
    temp        = fields.Str(load_default='Not provided')
    hr          = fields.Str(load_default='Not provided')
    blood       = fields.Str(load_default='Not provided')
    allergies   = fields.Str(load_default='None')
    medications = fields.Str(load_default='None')
    history     = fields.Str(load_default='None')
    followup_qa = fields.List(fields.Dict(), load_default=[])
    language    = fields.Str(load_default='English')


# ─── HELPERS ─────────────────────────────────────────────────────────────────

def current_user():
    uid = session.get('user_id')
    return db.session.get(User, uid) if uid else None

def require_login():
    if not session.get('user_id'):
        return jsonify({'error': 'Not authenticated'}), 401
    return None

# ─── CSRF TOKEN ENDPOINT ─────────────────────────────────────────────────────

@app.route('/api/csrf-token', methods=['GET'])
def get_csrf_token():
    """Frontend fetches this on load to get a CSRF token for POST requests."""
    return jsonify({'csrf_token': generate_csrf()})


# ─── CSRF VALIDATION DECORATOR ───────────────────────────────────────────────

def csrf_protect(f):
    """Validate X-CSRFToken header on state-changing API calls."""
    from functools import wraps
    @wraps(f)
    def decorated(*args, **kwargs):
        # Skip CSRF for GET/HEAD/OPTIONS
        if request.method in ('GET', 'HEAD', 'OPTIONS'):
            return f(*args, **kwargs)
        token = request.headers.get('X-CSRFToken', '')
        try:
            from flask_wtf.csrf import validate_csrf
            validate_csrf(token)
        except Exception:
            return jsonify({'error': 'Invalid or missing CSRF token'}), 403
        return f(*args, **kwargs)
    return decorated


# ─── AUTH ROUTES ─────────────────────────────────────────────────────────────

@app.route('/api/register', methods=['POST'])
@csrf_protect
# FIX 4: Rate-limit registration to 10/hour per IP
@limiter.limit(cfg.RATELIMIT_REGISTER)
def register():
    try:
        data = RegisterSchema().load(request.get_json() or {})
    except ValidationError as e:
        return jsonify({'error': list(e.messages.values())[0][0]}), 400

    username = data['username'].strip().lower()
    password = data['password']

    if User.query.filter_by(username=username).first():
        return jsonify({'error': 'Username already taken'}), 409

    pw_hash = bcrypt.generate_password_hash(password).decode('utf-8')
    user = User(
        username=username, password_hash=pw_hash,
        first_name=data['first_name'].strip(),
        last_name=data['last_name'].strip(),
        age=data.get('age'),
        gender=data.get('gender', ''),
        weight=data.get('weight'),
        blood_group=data.get('blood_group', ''),
    )
    db.session.add(user)
    db.session.flush()
    db.session.add(UserSetting(id=user.id))
    db.session.commit()

    session.permanent = True
    session['user_id'] = user.id
    return jsonify({'success': True, 'user': user.to_dict(),
                    'settings': user.settings.to_dict()})


@app.route('/api/login', methods=['POST'])
@csrf_protect
# FIX 4: Brute-force protection — 5 attempts per minute per IP
@limiter.limit(cfg.RATELIMIT_LOGIN)
def login():
    data = request.get_json() or {}
    username = str(data.get('username', '')).strip().lower()
    password = str(data.get('password', ''))

    user = User.query.filter_by(username=username).first()
    if not user or not bcrypt.check_password_hash(user.password_hash, password):
        return jsonify({'error': 'Invalid username or password'}), 401

    session.permanent = True
    session['user_id'] = user.id

    settings = user.settings or UserSetting(id=user.id)
    return jsonify({'success': True, 'user': user.to_dict(), 'settings': settings.to_dict()})


@app.route('/api/logout', methods=['POST'])
@csrf_protect
def logout():
    session.pop('user_id', None)
    return jsonify({'success': True})


@app.route('/api/me', methods=['GET'])
def me():
    err = require_login()
    if err: return err
    user = current_user()
    settings = user.settings or UserSetting(id=user.id)
    last = Analysis.query.filter_by(user_id=user.id)\
               .order_by(Analysis.created_at.desc()).first()
    return jsonify({
        'user': user.to_dict(),
        'settings': settings.to_dict(),
        'last_analysis': last.to_dict() if last else None,
    })


# ─── PROFILE ─────────────────────────────────────────────────────────────────

@app.route('/api/profile', methods=['PUT'])
@csrf_protect
def update_profile():
    err = require_login()
    if err: return err
    try:
        data = ProfileSchema().load(request.get_json() or {})
    except ValidationError as e:
        return jsonify({'error': str(e.messages)}), 400

    user = current_user()
    for field in ('first_name','last_name','age','gender','weight','blood_group',
                  'known_allergies','current_medications','medical_history'):
        if field in data:
            setattr(user, field, data[field])
    db.session.commit()
    return jsonify({'success': True, 'user': user.to_dict()})


# ─── SETTINGS ────────────────────────────────────────────────────────────────

@app.route('/api/settings', methods=['GET', 'PUT'])
@csrf_protect
def settings_route():
    err = require_login()
    if err: return err
    user = current_user()
    if not user.settings:
        s = UserSetting(id=user.id)
        db.session.add(s)
        db.session.commit()

    if request.method == 'PUT':
        data = request.get_json() or {}
        s = user.settings
        # FIX 2: Ignore any 'api_key' sent by frontend — it's server-only now
        if 'theme'        in data: s.theme        = data['theme'][:20]
        if 'language'     in data: s.language     = data['language'][:10]
        # FIX 5: EmailJS credentials stored encrypted
        if 'ejs_service'  in data: s.ejs_service  = data['ejs_service']
        if 'ejs_template' in data: s.ejs_template = data['ejs_template']
        if 'ejs_public'   in data: s.ejs_public   = data['ejs_public']
        db.session.commit()
        return jsonify({'success': True, 'settings': s.to_dict()})

    return jsonify({'settings': user.settings.to_dict()})


# ─── AI ANALYSIS ─────────────────────────────────────────────────────────────
# FIX 2: DeepSeek API call now happens here on the server.
# The API key is read from the environment — never sent to or from the browser.

@app.route('/api/analyze', methods=['POST'])
@csrf_protect
@limiter.limit(cfg.RATELIMIT_ANALYZE)
def analyze():
    err = require_login()
    if err: return err

    try:
        data = AnalyzeSchema().load(request.get_json() or {})
    except ValidationError as e:
        return jsonify({'error': str(e.messages)}), 400

    api_key = cfg.DEEPSEEK_API_KEY
    if not api_key:
        return jsonify({'error': 'AI service not configured on this server. '
                                 'Set DEEPSEEK_API_KEY in .env'}), 503

    symptoms    = data['symptoms']
    age         = data['age']
    weight      = data['weight']
    bp          = data['bp']
    temp        = data['temp']
    hr          = data['hr']
    blood       = data['blood']
    allergies   = data['allergies']
    medications = data['medications']
    history     = data['history']
    followup_qa = data['followup_qa']
    lang        = data['language']

    followup_text = ''
    if followup_qa:
        lines = [f"- {qa.get('question','')} → {qa.get('answer','')}" for qa in followup_qa]
        followup_text = '\nFOLLOW-UP ANSWERS:\n' + '\n'.join(lines)

    prompt = f"""You are an expert medical AI assistant. Analyze the patient's symptoms and provide a detailed diagnosis in valid JSON.
Respond entirely in {lang}. Use simple, everyday language that a patient can understand — do NOT use complex medical jargon.

PATIENT DATA:
- Symptoms: {symptoms}
- Age: {age} years
- Weight: {weight} kg
- Blood Pressure: {bp} mmHg
- Temperature: {temp} F
- Heart Rate: {hr} bpm
- Blood Group: {blood}
- Known Allergies: {allergies}
- Current Medications: {medications}
- Medical History: {history}
{followup_text}

Return ONLY valid JSON with this exact structure:
{{
  "diseases": [
    {{"name": "Simple Disease Name", "confidence": 75.0, "icd_code": "ICD code"}},
    {{"name": "Disease 2", "confidence": 15.0, "icd_code": "ICD code"}},
    {{"name": "Disease 3", "confidence": 10.0, "icd_code": "ICD code"}}
  ],
  "final_diagnosis": "Most probable disease name in simple everyday language",
  "confidence_score": 75.0,
  "severity": "Mild|Moderate|Severe",
  "clinical_reasoning": "Simple explanation of why this diagnosis",
  "recovery_time": "5-7 days",
  "when_to_see_doctor": "Simple advice on when to consult a doctor",
  "medicines": [
    {{"name": "Medicine 1", "type": "Tablet", "dosage": "500mg", "frequency": "3 times daily",
      "duration": "5 days", "price_range": "Rs.10-30", "notes": "Safe and effective note"}},
    {{"name": "Medicine 2", "type": "Tablet", "dosage": "dosage", "frequency": "frequency",
      "duration": "duration", "price_range": "Rs.15-40", "notes": "note"}},
    {{"name": "Medicine 3", "type": "Tablet", "dosage": "dosage", "frequency": "frequency",
      "duration": "duration", "price_range": "Rs.5-25", "notes": "note"}}
  ],
  "diet": {{
    "recommended": ["item1","item2","item3","item4","item5"],
    "avoid": ["item1","item2","item3","item4"]
  }},
  "precautions": ["precaution1","precaution2","precaution3"],
  "lifestyle_tips": ["tip1","tip2","tip3"]
}}"""

    try:
        resp = requests.post(
            'https://api.deepseek.com/v1/chat/completions',
            headers={
                'Content-Type': 'application/json',
                'Authorization': f'Bearer {api_key}',
            },
            json={
                'model': cfg.DEEPSEEK_MODEL,
                'messages': [
                    {'role': 'system',
                     'content': 'You are a medical AI. Return only valid JSON. No markdown.'},
                    {'role': 'user', 'content': prompt}
                ],
                'temperature': cfg.DEEPSEEK_TEMPERATURE,
                'max_tokens': cfg.DEEPSEEK_MAX_TOKENS,
                'response_format': {'type': 'json_object'},
            },
            timeout=60
        )
        resp.raise_for_status()
        ai_data = resp.json()
        result = json.loads(ai_data['choices'][0]['message']['content'])

        # Normalize confidence scores
        diseases = result.get('diseases', [])
        total = sum(d.get('confidence', 0) for d in diseases)
        if total > 0 and abs(total - 100) > 1:
            for d in diseases:
                d['confidence'] = round((d.get('confidence', 0) / total) * 100, 1)
        result['diseases'] = diseases

        # FIX confidence threshold: suppress low-confidence results
        if result.get('confidence_score', 100) < cfg.MIN_CONFIDENCE_SCORE:
            return jsonify({'error': 'AI confidence too low to provide a reliable diagnosis. '
                                     'Please provide more specific symptoms.'}), 422

        # Save to DB
        user = current_user()
        a = Analysis(
            user_id    = user.id,
            symptoms   = symptoms,
            result_json= json.dumps(result),
            diagnosis  = result.get('final_diagnosis'),
            confidence = result.get('confidence_score'),
            severity   = result.get('severity'),
        )
        db.session.add(a)
        db.session.commit()

        return jsonify({'success': True, 'result': result, 'analysis_id': a.id})

    except requests.exceptions.Timeout:
        return jsonify({'error': 'AI service timed out. Please try again.'}), 504
    except requests.exceptions.RequestException as e:
        logger.error("DeepSeek API error: %s", e)
        return jsonify({'error': 'AI service unavailable. Please try again later.'}), 502
    except (KeyError, json.JSONDecodeError) as e:
        logger.error("AI response parse error: %s", e)
        return jsonify({'error': 'AI returned an unexpected response. Please try again.'}), 500


# ─── ANALYSES ────────────────────────────────────────────────────────────────

@app.route('/api/analyses', methods=['GET', 'POST'])
@csrf_protect
def analyses():
    err = require_login()
    if err: return err
    user = current_user()

    if request.method == 'POST':
        # This endpoint is now mostly used internally; /api/analyze handles the AI call.
        try:
            data = AnalysisSchema().load(request.get_json() or {})
        except ValidationError as e:
            return jsonify({'error': str(e.messages)}), 400
        result = data.get('result', {})
        a = Analysis(
            user_id    = user.id,
            symptoms   = data['symptoms'],
            result_json= json.dumps(result),
            diagnosis  = result.get('final_diagnosis'),
            confidence = result.get('confidence_score'),
            severity   = result.get('severity'),
        )
        db.session.add(a)
        db.session.commit()
        return jsonify({'success': True, 'analysis': a.to_dict()})

    # FIX 9: Paginated GET
    page  = request.args.get('page',  1,  type=int)
    limit = request.args.get('limit', cfg.ANALYSES_PER_PAGE, type=int)
    limit = min(limit, cfg.ANALYSES_MAX_PER_PAGE)
    paginated = (Analysis.query
                 .filter_by(user_id=user.id)
                 .order_by(Analysis.created_at.desc())
                 .paginate(page=page, per_page=limit, error_out=False))
    return jsonify({
        'analyses': [a.to_dict() for a in paginated.items],
        'total': paginated.total,
        'page': page,
        'pages': paginated.pages,
    })


@app.route('/api/analyses/<int:aid>', methods=['DELETE'])
@csrf_protect
def delete_analysis(aid):
    err = require_login()
    if err: return err
    a = Analysis.query.filter_by(id=aid, user_id=session['user_id']).first_or_404()
    db.session.delete(a)
    db.session.commit()
    return jsonify({'success': True})


# ─── REMINDERS ───────────────────────────────────────────────────────────────

@app.route('/api/reminders', methods=['GET', 'POST'])
@csrf_protect
def reminders():
    err = require_login()
    if err: return err
    user = current_user()

    if request.method == 'POST':
        try:
            data = ReminderSchema().load(request.get_json() or {})
        except ValidationError as e:
            return jsonify({'error': str(e.messages)}), 400
        r = Reminder(
            user_id    = user.id,
            name       = data['name'],
            med        = data['med'],
            dosage     = data.get('dosage', ''),
            time       = data['time'],
            email      = data.get('email'),
            start_date = data.get('startD', ''),
            end_date   = data.get('endD', ''),
            custom_msg = data.get('custom', ''),
            active     = True,
        )
        db.session.add(r)
        db.session.commit()
        # FIX 6: Schedule on APScheduler immediately
        schedule_reminder(r)
        return jsonify({'success': True, 'reminder': r.to_dict()})

    all_r = Reminder.query.filter_by(user_id=user.id)\
                .order_by(Reminder.created_at.desc()).all()
    return jsonify({'reminders': [r.to_dict() for r in all_r]})


@app.route('/api/reminders/<int:rid>', methods=['PUT', 'DELETE'])
@csrf_protect
def reminder_detail(rid):
    err = require_login()
    if err: return err
    r = Reminder.query.filter_by(id=rid, user_id=session['user_id']).first_or_404()

    if request.method == 'DELETE':
        # Remove from scheduler before deleting
        job_id = f'reminder_{r.id}'
        if scheduler.get_job(job_id):
            scheduler.remove_job(job_id)
        db.session.delete(r)
        db.session.commit()
        return jsonify({'success': True})

    data = request.get_json() or {}
    if 'active' in data:
        r.active = bool(data['active'])
        job_id = f'reminder_{r.id}'
        if r.active:
            schedule_reminder(r)
        else:
            if scheduler.get_job(job_id):
                scheduler.remove_job(job_id)
    if 'lastStatus' in data:
        r.last_status = str(data['lastStatus'])[:200]
    db.session.commit()
    return jsonify({'success': True, 'reminder': r.to_dict()})


# ─── FOLLOW-UP QUESTIONS ENDPOINT ────────────────────────────────────────────

@app.route('/api/followup', methods=['POST'])
@csrf_protect
@limiter.limit(cfg.RATELIMIT_FOLLOWUP)
def followup():
    err = require_login()
    if err: return err

    api_key = os.environ.get('DEEPSEEK_API_KEY', '')
    if not api_key:
        return jsonify({'error': 'AI service not configured'}), 503

    data = request.get_json() or {}
    messages = data.get('messages', [])
    model    = data.get('model', 'deepseek-chat')
    temp     = float(data.get('temperature', 0.7))
    max_tok  = min(int(data.get('max_tokens', 600)), 1500)
    resp_fmt = data.get('response_format', {})

    if not messages:
        return jsonify({'error': 'No messages provided'}), 400

    try:
        resp = requests.post(
            'https://api.deepseek.com/v1/chat/completions',
            headers={
                'Content-Type': 'application/json',
                'Authorization': f'Bearer {api_key}',
            },
            json={
                'model': model,
                'messages': messages,
                'temperature': temp,
                'max_tokens': max_tok,
                'response_format': resp_fmt or {'type': 'json_object'},
            },
            timeout=30
        )
        resp.raise_for_status()
        return jsonify(resp.json())
    except requests.exceptions.RequestException as e:
        logger.error("Follow-up API error: %s", e)
        return jsonify({'error': 'AI service unavailable'}), 502


# ─── MAIN ROUTE ──────────────────────────────────────────────────────────────

@app.route('/')
def index():
    return render_template('index.html')


# ─── SCHEDULER (FIX 6) ───────────────────────────────────────────────────────
# Reminders are now fired by APScheduler on the server.
# The tab does NOT need to be open.

scheduler = BackgroundScheduler(daemon=True)

def send_reminder_email(reminder_id: int):
    """Called by APScheduler. Sends email via EmailJS REST API from the server."""
    with app.app_context():
        r = db.session.get(Reminder, reminder_id)
        if not r or not r.active:
            return

        today = datetime.utcnow().strftime('%Y-%m-%d')
        if r.start_date and today < r.start_date:
            return
        if r.end_date and today > r.end_date:
            r.active = False
            r.last_status = '⏹ Reminder period ended.'
            db.session.commit()
            job_id = f'reminder_{r.id}'
            if scheduler.get_job(job_id):
                scheduler.remove_job(job_id)
            return

        user = db.session.get(User, r.user_id)
        if not user:
            return

        settings = user.settings
        if not settings or not settings.ejs_service:
            r.last_status = '⚠️ EmailJS not configured — skipped.'
            db.session.commit()
            return

        # Send via EmailJS public API
        payload = {
            'service_id':  settings.ejs_service,
            'template_id': settings.ejs_template,
            'user_id':     settings.ejs_public,
            'template_params': {
                'to_name':    r.name,
                'to_email':   r.email or '',
                'medicine':   r.med,
                'dosage':     r.dosage or '',
                'time':       r.time,
                'custom_msg': r.custom_msg or '',
            }
        }
        try:
            resp = requests.post(
                cfg.EMAILJS_SEND_URL,
                json=payload,
                timeout=15
            )
            if resp.status_code == 200:
                r.last_status = f'✅ Email sent at {datetime.utcnow().strftime("%d %b %Y %H:%M")} UTC'
            else:
                r.last_status = f'❌ Email failed: {resp.text[:100]}'
        except Exception as e:
            r.last_status = f'❌ Send error: {str(e)[:100]}'
        db.session.commit()


def schedule_reminder(r: Reminder):
    """Add or replace a cron job for this reminder."""
    if not r.active or not r.time:
        return
    try:
        hour, minute = map(int, r.time.split(':'))
    except ValueError:
        return
    job_id = f'reminder_{r.id}'
    # Replace if already exists
    if scheduler.get_job(job_id):
        scheduler.remove_job(job_id)
    scheduler.add_job(
        send_reminder_email,
        trigger=CronTrigger(hour=hour, minute=minute),
        args=[r.id],
        id=job_id,
        replace_existing=True,
        misfire_grace_time=cfg.REMINDER_MISFIRE_GRACE,
    )
    logger.info("Scheduled reminder %d at %02d:%02d UTC", r.id, hour, minute)


def load_all_reminders():
    """On startup, re-schedule all active reminders from the DB."""
    with app.app_context():
        active = Reminder.query.filter_by(active=True).all()
        for r in active:
            schedule_reminder(r)
        logger.info("Loaded %d active reminders into scheduler.", len(active))


# ─── DB INIT & STARTUP ───────────────────────────────────────────────────────

with app.app_context():
    db.create_all()

scheduler.start()

# Schedule existing reminders after tables are ready
import threading
threading.Timer(2.0, load_all_reminders).start()

if __name__ == '__main__':
    app.run(debug=False, port=5000)

