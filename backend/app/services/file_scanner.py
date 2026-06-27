from fastapi import UploadFile
import os

async def scan_file(file: UploadFile):

    extension = os.path.splitext(file.filename)[1].lower()

    if extension == ".pdf":

        return {

            "type":"PDF",

            "filename":file.filename,

            "score":100,

            "risk":"LOW",

            "message":"PDF uploaded successfully."

        }

    elif extension in [".jpg",".jpeg",".png"]:

        return {

            "type":"IMAGE",

            "filename":file.filename,

            "score":100,

            "risk":"LOW",

            "message":"Image uploaded successfully."

        }

    else:

        return {

            "type":"UNKNOWN",

            "filename":file.filename,

            "score":0,

            "risk":"HIGH",

            "message":"Unsupported file."

        }