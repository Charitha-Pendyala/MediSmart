"""
config.py — Centralized application configuration.
All magic numbers and environment-dependent settings live here.
"""

import os
from datetime import timedelta


class Config:
    """Base configuration shared across all environments."""

    # ── Security ────────────────────────────────────────────────────────────
    SECRET_KEY: str = os.environ.get("SECRET_KEY", "")
    PERMANENT_SESSION_LIFETIME: timedelta = timedelta(days=7)
    WTF_CSRF_TIME_LIMIT: int = 3600          # seconds
    WTF_CSRF_CHECK_DEFAULT: bool = False      # manual per-route enforcement

    # ── Database ─────────────────────────────────────────────────────────────
    SQLALCHEMY_DATABASE_URI: str = os.environ.get(
        "DATABASE_URL", "sqlite:///instance/medismart.db"
    )
    SQLALCHEMY_TRACK_MODIFICATIONS: bool = False

    # ── AI Service ───────────────────────────────────────────────────────────
    DEEPSEEK_API_KEY: str = os.environ.get("DEEPSEEK_API_KEY", "")
    DEEPSEEK_MODEL: str = "deepseek-chat"
    DEEPSEEK_TEMPERATURE: float = 0.7
    DEEPSEEK_MAX_TOKENS: int = 3000
    DEEPSEEK_TIMEOUT: int = 60               # seconds

    # ── Followup AI ──────────────────────────────────────────────────────────
    FOLLOWUP_MAX_TOKENS: int = 600
    FOLLOWUP_TIMEOUT: int = 30

    # ── Confidence threshold ─────────────────────────────────────────────────
    MIN_CONFIDENCE_SCORE: float = 30.0       # reject AI results below this

    # ── Rate Limiting ────────────────────────────────────────────────────────
    RATELIMIT_LOGIN: str = "5 per minute"
    RATELIMIT_REGISTER: str = "10 per hour"
    RATELIMIT_ANALYZE: str = "20 per hour"
    RATELIMIT_FOLLOWUP: str = "60 per hour"

    # ── Encryption ───────────────────────────────────────────────────────────
    FERNET_KEY: str = os.environ.get("FERNET_KEY", "")

    # ── Pagination ───────────────────────────────────────────────────────────
    ANALYSES_PER_PAGE: int = 20
    ANALYSES_MAX_PER_PAGE: int = 100

    # ── Scheduler ────────────────────────────────────────────────────────────
    REMINDER_MISFIRE_GRACE: int = 300        # seconds
    EMAILJS_SEND_URL: str = "https://api.emailjs.com/api/v1.0/email/send"
    EMAILJS_TIMEOUT: int = 15


class DevelopmentConfig(Config):
    DEBUG: bool = True
    SQLALCHEMY_ECHO: bool = False            # set True to log SQL queries


class ProductionConfig(Config):
    DEBUG: bool = False
    SESSION_COOKIE_SECURE: bool = True       # HTTPS only
    SESSION_COOKIE_HTTPONLY: bool = True
    SESSION_COOKIE_SAMESITE: str = "Lax"


class TestingConfig(Config):
    TESTING: bool = True
    SQLALCHEMY_DATABASE_URI: str = "sqlite:///:memory:"
    WTF_CSRF_ENABLED: bool = False


# ── Config selector ──────────────────────────────────────────────────────────
config_map = {
    "development": DevelopmentConfig,
    "production":  ProductionConfig,
    "testing":     TestingConfig,
}

def get_config() -> Config:
    env = os.environ.get("FLASK_ENV", "development")
    return config_map.get(env, DevelopmentConfig)
