import socket
import ssl
from urllib.parse import urlparse
from datetime import datetime

def normalize_host(value: str):
    value = value.strip()

    if not value.startswith(("http://", "https://")):
        value = "https://" + value

    return urlparse(value).hostname


def scan_domain(url: str):

    host = normalize_host(url)

    try:
        context = ssl.create_default_context()

        with socket.create_connection((host, 443), timeout=5) as sock:
            with context.wrap_socket(sock, server_hostname=host) as ssock:

                cert = ssock.getpeercert()
                cipher = ssock.cipher()
                tls = ssock.version()

    except socket.timeout:
        return {
            "score": 0,
            "risk": "CRITICAL",
            "error": "Connection timed out. The website may not support HTTPS or is unreachable."
        }

    except socket.gaierror:
        return {
            "score": 0,
            "risk": "CRITICAL",
            "error": "Invalid domain name."
        }

    except Exception as e:
        return {
            "score": 0,
            "risk": "CRITICAL",
            "error": str(e)
        }

    expiry = cert["notAfter"]

    exp = datetime.strptime(
        expiry,
        "%b %d %H:%M:%S %Y %Z"
    )

    days = (exp - datetime.utcnow()).days

    score = 100
    risk = "LOW"

    if days < 30:
        score -= 20
        risk = "MEDIUM"

    if days < 0:
        score = 0
        risk = "CRITICAL"

    return {
        "hostname": host,
        "issuer": cert["issuer"],
        "expiry": expiry,
        "days_remaining": days,
        "tls_version": tls,
        "cipher": cipher[0],
        "score": score,
        "risk": risk
    }