import streamlit as st
import streamlit.components.v1 as components
from pathlib import Path

st.set_page_config(
    page_title="SafeHer - AI Safety System",
    page_icon="🛡️",
    layout="wide"
)

html_file = Path("index.html")

if html_file.exists():
    html = html_file.read_text(encoding="utf-8")
    components.html(html, height=900, scrolling=True)
else:
    st.error("index.html not found in the repository.")
