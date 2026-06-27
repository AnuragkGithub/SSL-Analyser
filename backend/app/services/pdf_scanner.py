import fitz
import re

SUSPICIOUS = [
    "cmd.exe",
    "powershell",
    "javascript",
    "launch",
    "submitform",
    "openaction",
    "embeddedfile"
]


def scan_pdf(path):

    doc = fitz.open(path)

    score = 100
    findings = []

    metadata = doc.metadata

    pages = doc.page_count

    encrypted = doc.needs_pass

    if encrypted:
        findings.append("Encrypted PDF")
        score -= 10

    text = ""

    for page in doc:
        try:
            text += page.get_text()
        except:
            pass

    text_lower = text.lower()

    for word in SUSPICIOUS:

        if word in text_lower:

            findings.append(f"Suspicious keyword: {word}")

            score -= 15

    pdf_bytes = open(path, "rb").read()

    if b"/JavaScript" in pdf_bytes or b"/JS" in pdf_bytes:

        findings.append("Embedded JavaScript")

        score -= 30

    if b"/Launch" in pdf_bytes:

        findings.append("Launch Action")

        score -= 30

    if b"/OpenAction" in pdf_bytes:

        findings.append("OpenAction Detected")

        score -= 25

    if b"/EmbeddedFiles" in pdf_bytes:

        findings.append("Embedded Files")

        score -= 20

    urls = re.findall(
        rb"https?://[^\s<>\"]+",
        pdf_bytes
    )

    if len(urls):

        findings.append(f"{len(urls)} URL(s) Found")

        score -= min(15, len(urls))

    if score < 0:
        score = 0

    if score >= 90:
        risk = "LOW"
    elif score >= 70:
        risk = "MEDIUM"
    elif score >= 40:
        risk = "HIGH"
    else:
        risk = "CRITICAL"

    return {

        "type":"PDF",

        "score":score,

        "risk":risk,

        "pages":pages,

        "encrypted":encrypted,

        "metadata":metadata,

        "findings":findings

    }