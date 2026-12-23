import os
import re
import json
import time
import secrets
import hashlib
import smtplib
from typing import Optional, Tuple
from email.message import EmailMessage
from pathlib import Path
import streamlit as st
import requests

import ssl
from dotenv import load_dotenv
load_dotenv(override=True)

USERS_FILE = Path("data/users.json")


def _load_users() -> dict:
    if USERS_FILE.exists():
        try:
            return json.loads(USERS_FILE.read_text(encoding="utf-8"))
        except Exception:
            return {}
    return {}


def _save_users(users: dict) -> None:
    USERS_FILE.parent.mkdir(parents=True, exist_ok=True)
    USERS_FILE.write_text(json.dumps(users, indent=2), encoding="utf-8")


def _hash_password(password: str, salt: Optional[str] = None) -> Tuple[str, str]:
    salt = salt or secrets.token_hex(16)
    dk = hashlib.pbkdf2_hmac(
        "sha256", password.encode("utf-8"), salt.encode("utf-8"), 120_000
    )
    return salt, dk.hex()


def _verify_password(password: str, salt: str, expected_hash: str) -> bool:
    _, computed = _hash_password(password, salt)
    return secrets.compare_digest(computed, expected_hash)


def _send_email(to_email: str, subject: str, body: str) -> Tuple[bool, str]:
    """Send email over HTTPS (port 443) via Brevo API."""
    api_key = (os.environ.get("BREVO_API_KEY") or "").strip()
    sender_email = (os.environ.get("SENDER_EMAIL") or "").strip()

    if not (api_key and sender_email):
        return False, "Missing BREVO_API_KEY or SENDER_EMAIL in .env."

    try:
        resp = requests.post(
            "https://api.brevo.com/v3/smtp/email",
            headers={
                "accept": "application/json",
                "api-key": api_key,
                "content-type": "application/json",
            },
            json={
                "sender": {"name": "ScholarNav", "email": sender_email},
                "to": [{"email": to_email}],
                "subject": subject,
                "textContent": body,
            },
            timeout=15,
        )
        if resp.status_code in (200, 201, 202):
            return True, "Email sent successfully."
        return False, f"API Error {resp.status_code}: {resp.text}"
    except Exception as e:
        return False, str(e)


def render_auth_gate() -> None:
    """Block access to the main app until the user logs in or signs up."""
    if "authenticated" not in st.session_state:
        st.session_state["authenticated"] = False
    if "reset_otp" not in st.session_state:
        st.session_state["reset_otp"] = None

    if st.session_state["authenticated"]:
        return

    # Hide sidebar on the authentication screen
    st.markdown(
        "<style>section[data-testid='stSidebar']{display:none;}</style>",
        unsafe_allow_html=True,
    )

    _, auth_col, _ = st.columns([1, 1.35, 1])
    with auth_col:
        st.markdown("<br>", unsafe_allow_html=True)
        st.markdown("## 🎓 ScholarNav")
        st.markdown(
            "<div class='muted-text'>Sign in to access your Scholarship & Scheme Eligibility workspace.</div><br>",
            unsafe_allow_html=True,
        )

        tab_login, tab_signup, tab_forgot = st.tabs(
            ["Log In", "Sign Up", "Forgot Password"]
        )

        # --- TAB 1: LOG IN ---
        with tab_login:
            with st.form("login_form"):
                login_email = st.text_input("Email Address", placeholder="you@example.com")
                login_pass = st.text_input("Password", type="password", placeholder="Enter your password")
                login_submit = st.form_submit_button("Log In", type="primary", use_container_width=True)

            if login_submit:
                email_clean = login_email.strip().lower()
                users = _load_users()
                user_rec = users.get(email_clean)

                if not user_rec or not _verify_password(
                    login_pass, user_rec["salt"], user_rec["password_hash"]
                ):
                    st.error("Invalid email or password.")
                else:
                    st.session_state["authenticated"] = True
                    st.session_state["user_name"] = user_rec["name"]
                    st.session_state["user_email"] = email_clean
                    st.success("Welcome back! Loading your workspace...")
                    st.rerun()

        # --- TAB 2: SIGN UP ---
        with tab_signup:
            with st.form("signup_form"):
                su_name = st.text_input("Full Name", placeholder="Rahul Sharma")
                su_email = st.text_input("Email Address", placeholder="you@example.com")
                su_pass = st.text_input("Password (min 8 chars, 1 number)", type="password")
                su_confirm = st.text_input("Confirm Password", type="password")
                su_submit = st.form_submit_button("Create Account", type="primary", use_container_width=True)

            if su_submit:
                email_clean = su_email.strip().lower()
                users = _load_users()

                if not su_name.strip():
                    st.error("Please enter your full name.")
                elif not re.match(r"^[^@\s]+@[^@\s]+\.[^@\s]+$", email_clean):
                    st.error("Please enter a valid email address.")
                elif len(su_pass) < 8 or not any(c.isdigit() for c in su_pass):
                    st.error("Password must be at least 8 characters and include a number.")
                elif su_pass != su_confirm:
                    st.error("Passwords do not match.")
                elif email_clean in users:
                    st.error("An account with this email already exists. Please log in.")
                else:
                    salt, pw_hash = _hash_password(su_pass)
                    users[email_clean] = {
                        "name": su_name.strip(),
                        "salt": salt,
                        "password_hash": pw_hash,
                        "created_at": int(time.time()),
                    }
                    _save_users(users)

                    sent, _ = _send_email(
                        email_clean,
                        "Welcome to ScholarNav",
                        f"Hi {su_name.strip()},\n\nYour ScholarNav account has been created successfully.\n\nRegards,\nScholarNav Security",
                    )
                    st.session_state["authenticated"] = True
                    st.session_state["user_name"] = su_name.strip()
                    st.session_state["user_email"] = email_clean
                    st.success(
                        "Account created and welcome email sent!"
                        if sent
                        else "Account created! Signing you in..."
                    )
                    st.rerun()

        # --- TAB 3: FORGOT PASSWORD ---
        with tab_forgot:
            with st.form("otp_request_form"):
                fp_email = st.text_input("Registered Email Address", placeholder="you@example.com")
                send_otp_btn = st.form_submit_button("Send Reset Code", type="primary", use_container_width=True)

            if send_otp_btn:
                email_clean = fp_email.strip().lower()
                users = _load_users()
                if email_clean not in users:
                    st.error("No account found with that email address.")
                else:
                    otp_code = f"{secrets.randbelow(900000) + 100000}"
                    sent, info = _send_email(
                        email_clean,
                        "ScholarNav Password Reset Code",
                        f"Your 6-digit password reset code is: {otp_code}\n\nThis code expires in 10 minutes.",
                    )
                    if sent:
                        st.session_state["reset_otp"] = {
                            "email": email_clean,
                            "code": otp_code,
                            "expires_at": time.time() + 600,
                        }
                        st.success(f"A 6-digit reset code has been sent to {email_clean}. Please check your inbox (and spam folder).")
                    else:
                        st.session_state["reset_otp"] = None
                        st.error(f"Failed to send OTP email: {info}")

            if st.session_state.get("reset_otp"):
                with st.form("otp_verify_form"):
                    entered_code = st.text_input("6-Digit Reset Code")
                    new_pw = st.text_input("New Password (min 8 chars, 1 number)", type="password")
                    new_pw_confirm = st.text_input("Confirm New Password", type="password")
                    reset_btn = st.form_submit_button("Reset Password", type="primary", use_container_width=True)

                if reset_btn:
                    otp_data = st.session_state["reset_otp"]
                    if time.time() > otp_data["expires_at"]:
                        st.error("Reset code expired. Please request a new one.")
                        st.session_state["reset_otp"] = None
                    elif entered_code.strip() != otp_data["code"]:
                        st.error("Incorrect reset code.")
                    elif len(new_pw) < 8 or not any(c.isdigit() for c in new_pw):
                        st.error("New password must be at least 8 characters and include a number.")
                    elif new_pw != new_pw_confirm:
                        st.error("Passwords do not match.")
                    else:
                        users = _load_users()
                        salt, pw_hash = _hash_password(new_pw)
                        users[otp_data["email"]]["salt"] = salt
                        users[otp_data["email"]]["password_hash"] = pw_hash
                        _save_users(users)
                        st.session_state["reset_otp"] = None
                        st.success("Password updated! You can now log in with your new password.")

    st.stop()