# 🔒 TLS Security Analyzer & PDF Vulnerability Scanner

A modern cybersecurity web application that analyzes SSL/TLS certificates of websites and performs basic PDF security analysis to detect potential vulnerabilities.

Built using **React**, **FastAPI**, **Python**, and **Tailwind CSS**.

---

## 🚀 Features

### 🌐 SSL/TLS Website Analyzer

- Scan any HTTPS-enabled website
- Detect TLS version
- Detect Cipher Suite
- Certificate Issuer Information
- Certificate Expiry Date
- Days Remaining
- Security Score
- Risk Classification
- Automatic URL normalization

Example:

```
google.com
https://github.com
https://stackoverflow.com
```

---

### 📄 PDF Vulnerability Scanner

Analyze uploaded PDF files for potential security risks.

Checks include:

- Embedded JavaScript Detection
- OpenAction Detection
- Launch Action Detection
- Embedded Files
- Suspicious Keywords
- External URL Detection
- Encryption Detection
- Metadata Extraction
- Number of Pages
- Security Score Generation
- Risk Classification

Supported Formats

- PDF

---

## 🛠 Tech Stack

### Frontend

- React.js
- Tailwind CSS
- Axios
- React Icons

### Backend

- FastAPI
- Python
- SSL
- Socket
- PyMuPDF (fitz)

---

## 📂 Project Structure

```
tls-security-analyzer-fullstack/

│
├── backend/
│   ├── app/
│   │   ├── routes/
│   │   ├── services/
│   │   │      tls_scanner.py
│   │   │      pdf_scanner.py
│   │   ├── main.py
│   │
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │
│   ├── components/
│   │      Sidebar.jsx
│   │      Header.jsx
│   │      Hero.jsx
│   │      ScanCard.jsx
│   │      UploadCard.jsx
│   │      ScoreCard.jsx
│   │
│   └── pages/
│          Dashboard.jsx
│
└── README.md
```

---

## ⚙ Installation

### Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/tls-security-analyzer.git
```

---

### Backend

```bash
cd backend

python -m venv venv

source venv/bin/activate
```

Windows

```bash
venv\Scripts\activate
```

Install packages

```bash
pip install -r requirements.txt
```

Run backend

```bash
uvicorn app.main:app --reload
```

Backend runs on

```
http://localhost:8000
```

---

### Frontend

```bash
cd frontend

npm install

npm run dev
```

Frontend runs on

```
http://localhost:5173
```

---

## 📡 API Endpoints

### Website Scan

```
POST /scan
```

Parameter

```
domain
```

Example

```
google.com
```

---

### PDF Scan

```
POST /pdf-scan
```

Request

```
multipart/form-data
```

Body

```
file
```

---

## 📸 Screenshots

### Dashboard

- Website Scanner
- PDF Scanner
- Security Score Dashboard

(Add screenshots here)

---

## 🔮 Future Enhancements

- Image Vulnerability Analysis
- Security Header Analysis
- HSTS Validation
- Certificate Chain Validation
- AI-based Security Recommendations
- Malware Signature Detection
- Export Reports (PDF/CSV)
- Scan History
- Dashboard Analytics

---
