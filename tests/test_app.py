"""
tests/test_app.py — Unit and integration tests for MediSmart.
Run with: pytest tests/ -v
"""

import json
import pytest
from app import app as flask_app, db, User, Analysis, Reminder, UserSetting


# ─── Fixtures ────────────────────────────────────────────────────────────────

@pytest.fixture
def app():
    flask_app.config.update({
        "TESTING": True,
        "SQLALCHEMY_DATABASE_URI": "sqlite:///:memory:",
        "WTF_CSRF_ENABLED": False,
        "SECRET_KEY": "test-secret-key-32-chars-minimum!",
    })
    with flask_app.app_context():
        db.create_all()
        yield flask_app
        db.drop_all()


@pytest.fixture
def client(app):
    return app.test_client()


@pytest.fixture
def registered_user(client):
    """Register and return a test user via the API."""
    resp = client.post("/api/register", json={
        "username": "testuser",
        "password": "securepass123",
        "first_name": "Test",
        "last_name": "User",
        "age": 25,
        "gender": "Female",
        "weight": 60.0,
        "blood_group": "B+",
    })
    assert resp.status_code == 200
    return resp.get_json()


@pytest.fixture
def auth_client(client, registered_user):
    """A client that is already logged in."""
    client.post("/api/login", json={
        "username": "testuser",
        "password": "securepass123",
    })
    return client


# ─── Auth Tests ───────────────────────────────────────────────────────────────

class TestRegistration:
    def test_register_success(self, client):
        resp = client.post("/api/register", json={
            "username": "newuser",
            "password": "password123",
            "first_name": "New",
            "last_name": "User",
            "age": 30,
            "gender": "Male",
        })
        data = resp.get_json()
        assert resp.status_code == 200
        assert data["success"] is True
        assert data["user"]["username"] == "newuser"

    def test_register_duplicate_username(self, client, registered_user):
        resp = client.post("/api/register", json={
            "username": "testuser",
            "password": "password123",
            "first_name": "Another",
            "last_name": "User",
            "age": 20,
            "gender": "Male",
        })
        assert resp.status_code == 409
        assert "already taken" in resp.get_json()["error"]

    def test_register_weak_password(self, client):
        resp = client.post("/api/register", json={
            "username": "weakuser",
            "password": "123",           # too short
            "first_name": "Weak",
            "last_name": "User",
            "age": 20,
            "gender": "Male",
        })
        assert resp.status_code == 400

    def test_register_missing_required_fields(self, client):
        resp = client.post("/api/register", json={
            "username": "incomplete",
            # missing password, first_name, last_name
        })
        assert resp.status_code == 400

    def test_register_invalid_age(self, client):
        resp = client.post("/api/register", json={
            "username": "badage",
            "password": "password123",
            "first_name": "Bad",
            "last_name": "Age",
            "age": 999,              # out of range
            "gender": "Male",
        })
        assert resp.status_code == 400


class TestLogin:
    def test_login_success(self, client, registered_user):
        resp = client.post("/api/login", json={
            "username": "testuser",
            "password": "securepass123",
        })
        data = resp.get_json()
        assert resp.status_code == 200
        assert data["success"] is True
        assert "user" in data

    def test_login_wrong_password(self, client, registered_user):
        resp = client.post("/api/login", json={
            "username": "testuser",
            "password": "wrongpassword",
        })
        assert resp.status_code == 401

    def test_login_nonexistent_user(self, client):
        resp = client.post("/api/login", json={
            "username": "nobody",
            "password": "anything",
        })
        assert resp.status_code == 401

    def test_logout(self, auth_client):
        resp = auth_client.post("/api/logout")
        assert resp.status_code == 200
        # After logout, /api/me should return 401
        me_resp = auth_client.get("/api/me")
        assert me_resp.status_code == 401


class TestAuthRequired:
    """Routes that require login should return 401 when unauthenticated."""

    def test_me_requires_auth(self, client):
        assert client.get("/api/me").status_code == 401

    def test_analyses_requires_auth(self, client):
        assert client.get("/api/analyses").status_code == 401

    def test_reminders_requires_auth(self, client):
        assert client.get("/api/reminders").status_code == 401

    def test_profile_update_requires_auth(self, client):
        assert client.put("/api/profile", json={}).status_code == 401


# ─── Profile Tests ────────────────────────────────────────────────────────────

class TestProfile:
    def test_get_me(self, auth_client):
        resp = auth_client.get("/api/me")
        data = resp.get_json()
        assert resp.status_code == 200
        assert data["user"]["username"] == "testuser"

    def test_update_profile(self, auth_client):
        resp = auth_client.put("/api/profile", json={
            "known_allergies": "Penicillin",
            "medical_history": "Asthma since 2015",
        })
        data = resp.get_json()
        assert resp.status_code == 200
        assert data["user"]["known_allergies"] == "Penicillin"

    def test_update_profile_invalid_weight(self, auth_client):
        resp = auth_client.put("/api/profile", json={"weight": 9999})
        assert resp.status_code == 400


# ─── Analyses Tests ───────────────────────────────────────────────────────────

class TestAnalyses:
    SAMPLE_RESULT = {
        "final_diagnosis": "Common Cold",
        "confidence_score": 82.5,
        "severity": "Mild",
        "diseases": [{"name": "Common Cold", "confidence": 82.5, "icd_code": "J00"}],
        "medicines": [],
        "diet": {"recommended": [], "avoid": []},
        "precautions": [],
        "lifestyle_tips": [],
        "clinical_reasoning": "Symptoms match viral URTI.",
        "recovery_time": "7 days",
        "when_to_see_doctor": "If symptoms worsen after 5 days.",
    }

    def test_save_analysis(self, auth_client):
        resp = auth_client.post("/api/analyses", json={
            "symptoms": "Fever, headache, runny nose",
            "result": self.SAMPLE_RESULT,
        })
        data = resp.get_json()
        assert resp.status_code == 200
        assert data["success"] is True
        assert data["analysis"]["diagnosis"] == "Common Cold"

    def test_list_analyses_paginated(self, auth_client):
        # Save two analyses
        for _ in range(2):
            auth_client.post("/api/analyses", json={
                "symptoms": "Cough",
                "result": self.SAMPLE_RESULT,
            })
        resp = auth_client.get("/api/analyses?page=1&limit=10")
        data = resp.get_json()
        assert resp.status_code == 200
        assert "analyses" in data
        assert "total" in data
        assert len(data["analyses"]) == 2

    def test_delete_analysis(self, auth_client):
        # Create one
        create_resp = auth_client.post("/api/analyses", json={
            "symptoms": "Nausea",
            "result": self.SAMPLE_RESULT,
        })
        aid = create_resp.get_json()["analysis"]["id"]
        # Delete it
        del_resp = auth_client.delete(f"/api/analyses/{aid}")
        assert del_resp.status_code == 200
        # Should be gone
        list_resp = auth_client.get("/api/analyses")
        analyses = list_resp.get_json()["analyses"]
        assert all(a["id"] != aid for a in analyses)


# ─── Reminders Tests ──────────────────────────────────────────────────────────

class TestReminders:
    SAMPLE_REMINDER = {
        "name": "Ravi Kumar",
        "med": "Paracetamol",
        "dosage": "500mg",
        "time": "08:00",
        "email": "test@example.com",
        "startD": "2025-01-01",
        "endD": "2025-01-10",
        "custom": "Take after meals",
    }

    def test_create_reminder(self, auth_client):
        resp = auth_client.post("/api/reminders", json=self.SAMPLE_REMINDER)
        data = resp.get_json()
        assert resp.status_code == 200
        assert data["reminder"]["med"] == "Paracetamol"

    def test_list_reminders(self, auth_client):
        auth_client.post("/api/reminders", json=self.SAMPLE_REMINDER)
        resp = auth_client.get("/api/reminders")
        data = resp.get_json()
        assert resp.status_code == 200
        assert len(data["reminders"]) >= 1

    def test_invalid_reminder_time_format(self, auth_client):
        bad = {**self.SAMPLE_REMINDER, "time": "8am"}   # wrong format
        resp = auth_client.post("/api/reminders", json=bad)
        assert resp.status_code == 400

    def test_delete_reminder(self, auth_client):
        create_resp = auth_client.post("/api/reminders", json=self.SAMPLE_REMINDER)
        rid = create_resp.get_json()["reminder"]["id"]
        del_resp = auth_client.delete(f"/api/reminders/{rid}")
        assert del_resp.status_code == 200

    def test_toggle_reminder_active(self, auth_client):
        create_resp = auth_client.post("/api/reminders", json=self.SAMPLE_REMINDER)
        rid = create_resp.get_json()["reminder"]["id"]
        # Pause it
        resp = auth_client.put(f"/api/reminders/{rid}", json={"active": False})
        assert resp.get_json()["reminder"]["active"] is False


# ─── Settings Tests ───────────────────────────────────────────────────────────

class TestSettings:
    def test_get_settings(self, auth_client):
        resp = auth_client.get("/api/settings")
        data = resp.get_json()
        assert resp.status_code == 200
        assert "theme" in data["settings"]

    def test_update_theme(self, auth_client):
        resp = auth_client.put("/api/settings", json={"theme": "dark"})
        data = resp.get_json()
        assert resp.status_code == 200
        assert data["settings"]["theme"] == "dark"

    def test_api_key_not_exposed(self, auth_client):
        """The DeepSeek API key must never appear in settings response."""
        resp = auth_client.get("/api/settings")
        raw = resp.data.decode()
        # Should not contain any real key format
        assert "sk-" not in raw


# ─── Input Validation Tests ───────────────────────────────────────────────────

class TestInputValidation:
    def test_analysis_symptoms_too_short(self, auth_client):
        resp = auth_client.post("/api/analyses", json={
            "symptoms": "ab",     # less than 3 chars
            "result": {},
        })
        assert resp.status_code == 400

    def test_analysis_symptoms_too_long(self, auth_client):
        resp = auth_client.post("/api/analyses", json={
            "symptoms": "x" * 2001,   # over 2000 chars
            "result": {},
        })
        assert resp.status_code == 400

    def test_reminder_missing_required(self, auth_client):
        resp = auth_client.post("/api/reminders", json={
            "name": "Test",
            # missing med and time
        })
        assert resp.status_code == 400


# ─── Security Tests ───────────────────────────────────────────────────────────

class TestSecurity:
    def test_cannot_access_other_users_analysis(self, client, app):
        """User A cannot delete User B's analysis."""
        with app.app_context():
            # Register two users
            client.post("/api/register", json={
                "username": "alice", "password": "password123",
                "first_name": "Alice", "last_name": "A", "age": 25, "gender": "Female",
            })
            client.post("/api/register", json={
                "username": "bob", "password": "password123",
                "first_name": "Bob", "last_name": "B", "age": 30, "gender": "Male",
            })

            # Login as alice, create an analysis
            client.post("/api/login", json={"username": "alice", "password": "password123"})
            create = client.post("/api/analyses", json={
                "symptoms": "Headache",
                "result": {"final_diagnosis": "Migraine", "confidence_score": 70,
                           "severity": "Mild", "diseases": [], "medicines": [],
                           "diet": {}, "precautions": [], "lifestyle_tips": []},
            })
            aid = create.get_json()["analysis"]["id"]
            client.post("/api/logout")

            # Login as bob, try to delete alice's analysis
            client.post("/api/login", json={"username": "bob", "password": "password123"})
            del_resp = client.delete(f"/api/analyses/{aid}")
            assert del_resp.status_code == 404   # bob can't see alice's record
