from fastapi import APIRouter
from fastapi import UploadFile, File

from app.services.tls_scanner import scan_domain
from app.services.pdf_scanner import scan_pdf

import shutil
import os

router = APIRouter()


@router.post("/scan")
def scan(domain:str):

    return scan_domain(domain)


@router.post("/pdf-scan")
async def pdf_scan(file:UploadFile = File(...)):

    os.makedirs("uploads", exist_ok=True)

    path = f"uploads/{file.filename}"

    with open(path,"wb") as buffer:

        shutil.copyfileobj(file.file,buffer)

    result = scan_pdf(path)

    os.remove(path)

    return result