import json
import os
from pathlib import Path
from dotenv import load_dotenv
import streamlit as st

load_dotenv(override=True)

# --- Page Configuration ---
st.set_page_config(
    page_title="ScholarNav — Scheme Eligibility Platform",
    page_icon="🎓",
    layout="wide",
    initial_sidebar_state="expanded",
)

chat_message = getattr(st, "chat_message")
chat_input = getattr(st, "chat_input")

# --- Persistent Local Storage Helpers ---
TRACKER_FILE = Path("data/tracker.json")
DEFAULT_TRACKER = [
    {"scheme": "National Overseas Scholarship (NOS)", "status": "Saved", "grant": "Full Tuition + Stipend"},
    {"scheme": "INSPIRE SHE Scholarship", "status": "Documents Ready", "grant": "₹80,000 / year"},
    {"scheme": "ICCR General Scholarship", "status": "Submitted", "grant": "Tuition + HRA"},
]


def load_tracker():
    if TRACKER_FILE.exists():
        try:
            return json.loads(TRACKER_FILE.read_text(encoding="utf-8"))
        except Exception:
            pass
    return [dict(item) for item in DEFAULT_TRACKER]


def save_tracker(items):
    TRACKER_FILE.parent.mkdir(parents=True, exist_ok=True)
    TRACKER_FILE.write_text(json.dumps(items, indent=2, ensure_ascii=False), encoding="utf-8")


# --- Session State Initialization ---
defaults = {
    "bw_theme": "dark",  # "dark" (black) or "light" (white)
    "active_tab": "Chat Assistant",
    "user_name": "Rahul Sharma",
    "user_email": "rahul.sharma@example.com",
    "state_domicile": "All India",
    "social_category": "All Categories",
    "annual_income": 600000,
    "education_level": "All Levels",
    "top_k": 5,
    "groq_key": os.environ.get("GROQ_API_KEY", ""),
    "conversations": {
        "Current Session": []
    },
    "active_chat": "Current Session",
    "pending_prompt": None,
    "tracker_items": load_tracker(),
}

for k, v in defaults.items():
    if k not in st.session_state:
        st.session_state[k] = v

# --- Backend Pipeline Loading ---
pipeline_ready = True
pipeline_notice = ""

try:
    from src.retrieval.vector_store import HybridVectorStore
except Exception as e:
    pipeline_ready = False
    pipeline_notice += f"Vector Store: {e} | "

try:
    try:
        from src.generation.guardrail import ContextGuardrail
    except ImportError:
        try:
            from src.generation.guardrail import RelevanceGuardrail as ContextGuardrail
        except ImportError:
            try:
                from src.generation.guardrail import Guardrail as ContextGuardrail
            except ImportError:
                from src.generation.guardrail import SLMGuardrail as ContextGuardrail
except Exception as e:
    pipeline_ready = False
    pipeline_notice += f"Guardrail: {e} | "

try:
    from src.generation.generator import GroundedAnswerGenerator
except Exception as e:
    pipeline_ready = False
    pipeline_notice += f"Generator: {e} | "


@st.cache_resource
def load_vector_store():
    store = HybridVectorStore()
    store.load_index()
    return store


@st.cache_resource
def load_guardrail():
    return ContextGuardrail()


vector_store = None
guardrail = None

if pipeline_ready:
    try:
        vector_store = load_vector_store()
        guardrail = load_guardrail()
    except Exception as e:
        pipeline_ready = False
        pipeline_notice = str(e)

# --- Strict Monochrome (Black & White) Theme CSS ---
is_dark = st.session_state["bw_theme"] == "dark"

bg_main = "#0D0D0D" if is_dark else "#FFFFFF"
bg_sidebar = "#171717" if is_dark else "#F7F7F8"
bg_card = "#1A1A1A" if is_dark else "#F9F9F9"
bg_hover = "#262626" if is_dark else "#EFEFEF"
text_main = "#F5F5F5" if is_dark else "#0D0D0D"
text_muted = "#A3A3A3" if is_dark else "#666666"
border_col = "#2E2E2E" if is_dark else "#E5E5E5"
btn_bg = "#FFFFFF" if is_dark else "#0D0D0D"
btn_text = "#0D0D0D" if is_dark else "#FFFFFF"

st.markdown(
    f"""
<style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

    /* Hide default Streamlit chrome for a clean platform feel */
    #MainMenu {{visibility: hidden;}}
    footer {{visibility: hidden;}}
    header[data-testid="stHeader"] {{
        background: transparent;
    }}

    html, body, .stApp {{
        background-color: {bg_main} !important;
        color: {text_main} !important;
        font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    }}

    section[data-testid="stSidebar"] {{
        background-color: {bg_sidebar} !important;
        border-right: 1px solid {border_col} !important;
    }}

    section[data-testid="stSidebar"] * {{
        color: {text_main};
    }}

    /* Centered ChatGPT-like reading column */
    .main-container {{
        max-width: 820px;
        margin: 0 auto;
    }}

    /* Minimal monochrome cards */
    .mono-card {{
        background-color: {bg_card};
        border: 1px solid {border_col};
        border-radius: 12px;
        padding: 18px 20px;
        margin-bottom: 14px;
    }}

    .mono-pill {{
        display: inline-block;
        padding: 3px 10px;
        border-radius: 999px;
        border: 1px solid {border_col};
        background-color: {bg_card};
        color: {text_muted};
        font-size: 0.78rem;
        margin-right: 6px;
    }}

    /* Buttons */
    .stButton > button {{
        background-color: {bg_main} !important;
        color: {text_main} !important;
        border: 1px solid {border_col} !important;
        border-radius: 10px !important;
        font-weight: 500 !important;
        transition: background-color 0.15s ease;
    }}
    .stButton > button:hover {{
        background-color: {bg_hover} !important;
        border-color: {text_muted} !important;
    }}
    section[data-testid="stSidebar"] p,
    section[data-testid="stSidebar"] label,
    section[data-testid="stSidebar"] h1,
    section[data-testid="stSidebar"] h2,
    section[data-testid="stSidebar"] h3 {{
        color: {text_main};
    }}

    .stButton > button[kind="primary"],
    .stButton > button[kind="primary"] *,
    button[data-testid="stBaseButton-primary"],
    button[data-testid="stBaseButton-primary"] *,
    section[data-testid="stSidebar"] .stButton > button[kind="primary"],
    section[data-testid="stSidebar"] .stButton > button[kind="primary"] * {{
        background-color: {btn_bg} !important;
        color: {btn_text} !important;
        border-color: {btn_bg} !important;
    }}

    /* Chat message styling */
    .stChatMessage {{
        background-color: transparent !important;
        border-bottom: 1px solid {border_col} !important;
        border-radius: 0px !important;
        padding: 16px 8px !important;
    }}

    /* Inputs & selects */
    .stTextInput input, .stNumberInput input, .stSelectbox div[data-baseweb="select"] > div {{
        background-color: {bg_card} !important;
        color: {text_main} !important;
        border: 1px solid {border_col} !important;
        border-radius: 10px !important;
    }}

    .muted-text {{
        color: {text_muted};
        font-size: 0.88rem;
    }}
</style>
""",
    unsafe_allow_html=True,
)


def run_rag_query(query_text: str):
    """Execute translation + hybrid retrieval + guardrail + profile-aware grounded generation."""
    if pipeline_ready and vector_store and guardrail:
        # 1. Initialize generator & translate non-English query for search
        active_key = (st.session_state.get("groq_key") or os.environ.get("GROQ_API_KEY") or "").strip()
        generator = GroundedAnswerGenerator(api_key=active_key)

        translate_fn = getattr(generator, "translate_for_search", None)
        search_query = translate_fn(query_text) if translate_fn else query_text

        # 2. Retrieve chunks using English search_query
        search_fn = (
            getattr(vector_store, "search_hybrid", None)
            or getattr(vector_store, "search", None)
        )
        raw_chunks = search_fn(search_query, top_k=st.session_state["top_k"])

        # 3. Filter via RelevanceGuardrail
        filter_fn = (
            getattr(guardrail, "filter_chunks", None)
            or getattr(guardrail, "filter_context", None)
            or getattr(guardrail, "audit_chunks", None)
            or getattr(guardrail, "filter", None)
        )
        filtered_chunks = filter_fn(search_query, raw_chunks) if filter_fn else raw_chunks

        # 4. Attach active user profile context & generate answer in original language
        profile_note = (
            f"[User Profile Context: State={st.session_state['state_domicile']}, "
            f"Category={st.session_state['social_category']}, "
            f"Annual Family Income=₹{st.session_state['annual_income']:,}, "
            f"Education={st.session_state['education_level']}]"
        )
        llm_query = f"{query_text}\n\n{profile_note}"

        result = generator.generate_answer(llm_query, filtered_chunks)

        if isinstance(result, dict):
            return (
                result.get("answer", "No response generated."),
                result.get("citations", []),
            )
        return str(result), []

    return (
        f"System is running in preview mode (index not loaded). "
        f"Your query **'{query_text}'** will be evaluated against official circulars using your "
        f"active profile ({st.session_state['social_category']}, {st.session_state['state_domicile']}, "
        f"Income ₹{st.session_state['annual_income']:,}).",
        [],
    )


def render_citations(citations):
    """Render official source citations cleanly."""
    if not citations:
        return
    with st.expander("View Official Sources"):
        for cite in citations:
            label = cite.get("source") or cite.get("doc") or "Official Circular"
            excerpt = cite.get("excerpt") or cite.get("section") or ""
            st.markdown(f"- **{label}**" + (f" — _{excerpt}_" if excerpt else ""))


from src.auth import render_auth_gate
render_auth_gate()


# --- Left Sidebar (ChatGPT-Style Navigation & History) ---
with st.sidebar:
    st.markdown("### 🎓 ScholarNav")
    st.markdown("<div class='muted-text'>Scholarship & Scheme Assistant</div>", unsafe_allow_html=True)
    st.markdown("")

    if st.button("＋ New Chat", type="primary", use_container_width=True):
        new_id = f"Chat {len(st.session_state['conversations']) + 1}"
        st.session_state["conversations"][new_id] = []
        st.session_state["active_chat"] = new_id
        st.session_state["active_tab"] = "Chat Assistant"
        st.rerun()

    st.markdown("---")
    st.markdown("**Platform**")

    nav_items = [
        ("Chat Assistant", "💬  Chat Assistant"),
        ("Scheme Directory", "🗂️  Scheme Directory"),
        ("Application Tracker", "📋  Application Tracker"),
        ("Settings & Profile", "⚙️  Settings & Profile"),
    ]

    for tab_key, tab_label in nav_items:
        is_active = st.session_state["active_tab"] == tab_key
        if st.button(
            tab_label,
            key=f"nav_{tab_key}",
            type="primary" if is_active else "secondary",
            use_container_width=True,
        ):
            st.session_state["active_tab"] = tab_key
            st.rerun()

    st.markdown("---")
    st.markdown("**Recent Chats**")
    for chat_name in list(st.session_state["conversations"].keys())[::-1]:
        prefix = "▸ " if chat_name == st.session_state["active_chat"] else ""
        if st.button(f"{prefix}{chat_name}", key=f"hist_{chat_name}", use_container_width=True):
            st.session_state["active_chat"] = chat_name
            st.session_state["active_tab"] = "Chat Assistant"
            st.rerun()

    st.markdown("---")
    st.markdown(f"**{st.session_state['user_name']}**")
    st.markdown(
        f"<div class='muted-text'>{st.session_state['social_category']} · {st.session_state['state_domicile']}</div>",
        unsafe_allow_html=True,
    )

    st.markdown("")
    if st.button("Log Out", key="logout_btn", use_container_width=True):
        st.session_state["authenticated"] = False
        st.rerun()


# ==============================================================================
# TAB 1: CHAT ASSISTANT (ChatGPT-Style Centered Monochrome Workspace)
# ==============================================================================
if st.session_state["active_tab"] == "Chat Assistant":
    active_chat = st.session_state["active_chat"]
    messages = st.session_state["conversations"][active_chat]

    # Top minimal profile bar
    st.markdown(
        f"""
        <div style="display:flex; justify-content:space-between; align-items:center; padding-bottom:12px; border-bottom:1px solid {border_col}; margin-bottom:16px;">
            <div>
                <span style="font-weight:600; font-size:1.05rem;">{active_chat}</span>
            </div>
            <div>
                <span class="mono-pill">{st.session_state['state_domicile']}</span>
                <span class="mono-pill">{st.session_state['social_category']}</span>
                <span class="mono-pill">Income ≤ ₹{st.session_state['annual_income']:,}</span>
            </div>
        </div>
        """,
        unsafe_allow_html=True,
    )

    if not pipeline_ready and pipeline_notice:
        st.caption(f"Notice: {pipeline_notice}")

    # Empty state (ChatGPT centered welcome)
    if not messages and not st.session_state.get("pending_prompt"):
        st.markdown("<div style='height: 48px;'></div>", unsafe_allow_html=True)
        st.markdown("<h2 style='text-align:center; font-weight:600;'>What scholarship can I help you check?</h2>", unsafe_allow_html=True)
        st.markdown(
            "<p style='text-align:center;' class='muted-text'>Answers are grounded in official government circulars with section-level citations.</p>",
            unsafe_allow_html=True,
        )
        st.markdown("")

        c1, c2 = st.columns(2)
        c3, c4 = st.columns(2)

        starters = [
            (c1, "What is the family income limit for the National Overseas Scholarship?"),
            (c2, "What is the monthly stipend and summer grant for INSPIRE SHE?"),
            (c3, "What are the HRA and contingency allowances under ICCR?"),
            (c4, "Which documents are required for scholarship income verification?"),
        ]
        for col, q_text in starters:
            if col.button(q_text, use_container_width=True):
                st.session_state["pending_prompt"] = q_text
                st.rerun()

    # Render conversation messages
    for msg in messages:
        with chat_message(msg["role"]):
            st.write(msg["content"])
            render_citations(msg.get("citations"))

    # Handle input
    user_input = chat_input("Message ScholarNav...")
    active_query = st.session_state.pop("pending_prompt", None) or user_input

    if active_query:
        # Auto-rename generic chat titles on the first message
        if not messages and (active_chat == "Current Session" or active_chat.startswith("Chat ")):
            short_title = active_query[:34].strip() + ("..." if len(active_query) > 34 else "")
            if short_title not in st.session_state["conversations"]:
                st.session_state["conversations"][short_title] = st.session_state["conversations"].pop(active_chat)
                st.session_state["active_chat"] = short_title
                active_chat = short_title
                messages = st.session_state["conversations"][active_chat]

        messages.append({"role": "user", "content": active_query})
        with chat_message("user"):
            st.write(active_query)

        with chat_message("assistant"):
            with st.spinner("Searching official circulars..."):
                answer_text, citations = run_rag_query(active_query)
            st.write(answer_text)
            render_citations(citations)

        messages.append({"role": "assistant", "content": answer_text, "citations": citations})
        st.rerun()


# ==============================================================================
# TAB 2: SCHEME DIRECTORY
# ==============================================================================
elif st.session_state["active_tab"] == "Scheme Directory":
    st.markdown("## Scheme Directory")
    st.markdown("<div class='muted-text'>Browse indexed government scholarships, check your eligibility, or save them to your tracker.</div>", unsafe_allow_html=True)
    st.markdown("")

    f_col1, f_col2 = st.columns([3, 1.5])
    search_term = f_col1.text_input("Search schemes by name, ministry, or keyword", placeholder="e.g., INSPIRE, Overseas, ICCR...")
    level_filter = f_col2.selectbox("Education Level", ["All", "UG", "PG", "Ph.D."])

    schemes = [
        {
            "name": "National Overseas Scholarship (NOS)",
            "ministry": "Ministry of Social Justice & Empowerment",
            "benefit": "Full Tuition + US $15,400 / year living allowance",
            "eligibility": "SC / Landless Agricultural Laborers · Family income ≤ ₹8,00,000",
            "levels": ["PG", "Ph.D."],
            "query": "Explain the complete eligibility and allowances for National Overseas Scholarship.",
        },
        {
            "name": "INSPIRE SHE Scholarship",
            "ministry": "Department of Science & Technology (DST)",
            "benefit": "₹80,000 / year (₹60,000 stipend + ₹20,000 summer project)",
            "eligibility": "Top 1% in Class 12 Board · Natural & Basic Sciences (UG/PG)",
            "levels": ["UG", "PG"],
            "query": "What are the eligibility rules and stipend details for INSPIRE SHE?",
        },
        {
            "name": "ICCR General Scholarship Scheme",
            "ministry": "Indian Council for Cultural Relations",
            "benefit": "Tuition Waiver + Monthly Stipend + HRA + Contingency",
            "eligibility": "Undergraduate, Postgraduate, and Ph.D. programs",
            "levels": ["UG", "PG", "Ph.D."],
            "query": "What allowances and accommodation rules apply to ICCR scholarships?",
        },
    ]

    filtered = [
        s for s in schemes
        if (not search_term or search_term.lower() in (s["name"] + s["ministry"] + s["eligibility"]).lower())
        and (level_filter == "All" or level_filter in s["levels"])
    ]

    if not filtered:
        st.info("No schemes matched your filter. Try clearing the search box or asking the Chat Assistant directly.")

    saved_names = {item["scheme"] for item in st.session_state["tracker_items"]}

    for idx, s in enumerate(filtered):
        st.markdown(
            f"""
            <div class="mono-card">
                <div style="font-size:1.05rem; font-weight:600; margin-bottom:4px;">{s['name']}</div>
                <div class="muted-text" style="margin-bottom:10px;">{s['ministry']}</div>
                <div style="font-size:0.9rem; margin-bottom:4px;"><b>Benefit:</b> {s['benefit']}</div>
                <div style="font-size:0.9rem;"><b>Criteria:</b> {s['eligibility']}</div>
            </div>
            """,
            unsafe_allow_html=True,
        )
        col_a, col_b, col_c, _ = st.columns([1.4, 1.6, 1.4, 2.6])
        if col_a.button("Ask AI about this", key=f"ask_dir_{idx}", use_container_width=True):
            st.session_state["pending_prompt"] = s["query"]
            st.session_state["active_tab"] = "Chat Assistant"
            st.rerun()

        if col_b.button("Check My Eligibility", key=f"elig_dir_{idx}", use_container_width=True):
            st.session_state["pending_prompt"] = (
                f"Based on my profile (State: {st.session_state['state_domicile']}, "
                f"Category: {st.session_state['social_category']}, "
                f"Annual Family Income: ₹{st.session_state['annual_income']:,}, "
                f"Education: {st.session_state['education_level']}), "
                f"am I eligible for {s['name']}? List the exact rules and any missing details."
            )
            st.session_state["active_tab"] = "Chat Assistant"
            st.rerun()

        is_saved = s["name"] in saved_names
        if col_c.button(
            "Saved ✓" if is_saved else "Save to Tracker",
            key=f"save_dir_{idx}",
            disabled=is_saved,
            use_container_width=True,
        ):
            st.session_state["tracker_items"].append(
                {"scheme": s["name"], "status": "Saved", "grant": s["benefit"]}
            )
            save_tracker(st.session_state["tracker_items"])
            st.toast(f"Saved {s['name']} to Application Tracker.")
            st.rerun()


# ==============================================================================
# TAB 3: APPLICATION TRACKER
# ==============================================================================
elif st.session_state["active_tab"] == "Application Tracker":
    st.markdown("## Application Tracker")
    st.markdown("<div class='muted-text'>Track your scholarship applications across stages, check required documents, or add new schemes.</div>", unsafe_allow_html=True)
    st.markdown("")

    with st.expander("＋ Add Scheme to Tracker"):
        with st.form("add_tracker_form", clear_on_submit=True):
            c_name, c_grant, c_status = st.columns([2, 2, 1.5])
            new_scheme = c_name.text_input("Scheme Name", placeholder="e.g., Post Matric Scholarship")
            new_grant = c_grant.text_input("Benefit / Grant", placeholder="e.g., Tuition + ₹1,200/month")
            new_status = c_status.selectbox("Initial Stage", ["Saved", "Documents Ready", "Submitted", "Approved"])
            if st.form_submit_button("Add to Tracker", type="primary"):
                if new_scheme.strip():
                    st.session_state["tracker_items"].append(
                        {"scheme": new_scheme.strip(), "status": new_status, "grant": new_grant.strip() or "Check circular"}
                    )
                    save_tracker(st.session_state["tracker_items"])
                    st.rerun()

    statuses = ["Saved", "Documents Ready", "Submitted", "Approved"]
    cols = st.columns(4)

    for col, status in zip(cols, statuses):
        with col:
            items = [(i, item) for i, item in enumerate(st.session_state["tracker_items"]) if item["status"] == status]
            st.markdown(f"**{status}** ({len(items)})")
            st.markdown("---")
            if not items:
                st.markdown("<div class='muted-text'>No items</div>", unsafe_allow_html=True)

            s_idx = statuses.index(status)
            for orig_idx, item in items:
                st.markdown(
                    f"""
                    <div class="mono-card" style="padding:12px 14px; margin-bottom:8px;">
                        <div style="font-weight:600; font-size:0.88rem; margin-bottom:4px;">{item['scheme']}</div>
                        <div class="muted-text" style="font-size:0.78rem;">{item['grant']}</div>
                    </div>
                    """,
                    unsafe_allow_html=True,
                )
                b1, b2, b3, b4 = st.columns([1, 1, 1.3, 1])
                if s_idx > 0 and b1.button("←", key=f"back_{orig_idx}", help=f"Move back to {statuses[s_idx - 1]}", use_container_width=True):
                    st.session_state["tracker_items"][orig_idx]["status"] = statuses[s_idx - 1]
                    save_tracker(st.session_state["tracker_items"])
                    st.rerun()
                if s_idx < len(statuses) - 1 and b2.button("→", key=f"fwd_{orig_idx}", help=f"Move to {statuses[s_idx + 1]}", use_container_width=True):
                    st.session_state["tracker_items"][orig_idx]["status"] = statuses[s_idx + 1]
                    save_tracker(st.session_state["tracker_items"])
                    st.rerun()
                if b3.button("Docs", key=f"docs_{orig_idx}", help="Ask AI for required documents", use_container_width=True):
                    st.session_state["pending_prompt"] = f"List all documents required to apply for {item['scheme']}."
                    st.session_state["active_tab"] = "Chat Assistant"
                    st.rerun()
                if b4.button("✕", key=f"del_{orig_idx}", help="Remove from tracker", use_container_width=True):
                    st.session_state["tracker_items"].pop(orig_idx)
                    save_tracker(st.session_state["tracker_items"])
                    st.rerun()


# ==============================================================================
# TAB 4: SETTINGS & PROFILE
# ==============================================================================
elif st.session_state["active_tab"] == "Settings & Profile":
    st.markdown("## Settings & Profile")
    st.markdown("<div class='muted-text'>Manage your appearance, applicant demographics, and API configuration.</div>", unsafe_allow_html=True)
    st.markdown("")

    s_tab1, s_tab2, s_tab3 = st.tabs(["Applicant Profile", "Appearance", "API & System"])

    with s_tab1:
        with st.form("profile_form"):
            name_val = st.text_input("Full Name", value=st.session_state["user_name"])
            email_val = st.text_input("Email Address", value=st.session_state["user_email"])
            state_options = ["All India", "Maharashtra", "Delhi", "Karnataka", "Uttar Pradesh", "Tamil Nadu", "Other"]
            state_idx = state_options.index(st.session_state["state_domicile"]) if st.session_state["state_domicile"] in state_options else 0
            state_val = st.selectbox("State of Domicile", state_options, index=state_idx)

            cat_options = ["All Categories", "Scheduled Caste (SC)", "Scheduled Tribe (ST)", "OBC", "EWS", "General"]
            cat_idx = cat_options.index(st.session_state["social_category"]) if st.session_state["social_category"] in cat_options else 0
            cat_val = st.selectbox("Social Category", cat_options, index=cat_idx)

            inc_val = st.number_input(
                "Annual Family Income (₹)",
                min_value=0,
                max_value=5000000,
                value=st.session_state["annual_income"],
                step=50000,
            )
            deg_options = ["All Levels", "Undergraduate (UG)", "Postgraduate (PG)", "Ph.D. / Doctorate", "Research Internship"]
            deg_idx = deg_options.index(st.session_state["education_level"]) if st.session_state["education_level"] in deg_options else 0
            deg_val = st.selectbox("Education Level", deg_options, index=deg_idx)

            if st.form_submit_button("Save Profile", type="primary"):
                st.session_state["user_name"] = name_val
                st.session_state["user_email"] = email_val
                st.session_state["state_domicile"] = state_val
                st.session_state["social_category"] = cat_val
                st.session_state["annual_income"] = inc_val
                st.session_state["education_level"] = deg_val
                st.success("Profile saved. Your Chat Assistant and Eligibility Checks will now use these details.")

    with s_tab2:
        st.markdown("**Theme Mode**")
        theme_choice = st.radio(
            "Select Interface Theme",
            ["Dark (Black)", "Light (White)"],
            index=0 if st.session_state["bw_theme"] == "dark" else 1,
            horizontal=True,
        )
        desired = "dark" if theme_choice == "Dark (Black)" else "light"
        if desired != st.session_state["bw_theme"]:
            st.session_state["bw_theme"] = desired
            st.rerun()

    with s_tab3:
        chunk_count = len(getattr(vector_store, "chunks", [])) if vector_store else 0
        st.markdown(
            f"""
            <div class="mono-card">
                <div style="font-weight:600; margin-bottom:6px;">Backend Pipeline Status</div>
                <div class="muted-text">
                    Vector Index: {"Loaded (" + str(chunk_count) + " chunks)" if pipeline_ready else "Not Loaded"} ·
                    Groq Key: {"Configured" if (st.session_state.get("groq_key") or os.environ.get("GROQ_API_KEY")) else "Missing"}
                </div>
            </div>
            """,
            unsafe_allow_html=True,
        )

        key_input = st.text_input(
            "Groq API Key",
            type="password",
            value=st.session_state["groq_key"],
            placeholder="gsk_...",
        )
        top_k_val = st.slider("Retrieved Passages (Top-K)", min_value=2, max_value=10, value=st.session_state["top_k"])

        col_save, col_clear = st.columns(2)
        if col_save.button("Save System Settings", type="primary", use_container_width=True):
            st.session_state["groq_key"] = key_input
            st.session_state["top_k"] = top_k_val
            st.success("Settings updated.")
        if col_clear.button("Clear All Chats", use_container_width=True):
            st.session_state["conversations"] = {"Current Session": []}
            st.session_state["active_chat"] = "Current Session"
            st.success("Chat history cleared.")