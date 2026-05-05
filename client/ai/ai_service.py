from fastapi import FastAPI
import pdfplumber

app = FastAPI()

@app.post("/process")
def process(data: dict):
    file_path = data["file_path"]

    text = ""
    with pdfplumber.open(file_path) as pdf:
        for page in pdf.pages:
            text += page.extract_text()

    return {
        "patientName": "Extracted Name",
        "diagnosis": "Extracted Diagnosis",
        "treatment": "Extracted Treatment"
    }
