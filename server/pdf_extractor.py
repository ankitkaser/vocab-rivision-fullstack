import PyPDF2 as pdf
import re
from shared_state import FileState
import json

a = pdf.PdfReader(FileState.latest_filename)
data = a.pages[0].extract_text().replace("1000","")

pattern = re.compile(r"(\d+)\s+([A-Za-z]+)\s+([^\u0900-\u097F]+)")

json_data = []
for match in pattern.finditer(data):
    sno = int(match.group(1))  # Serial number
    vocabulary = match.group(2)  # Vocabulary word
    meaning_list = [match.group(3).replace("\n", " ").strip()][0].split(', ')   # Meaning in English, excluding Hindi, with line breaks removed
    
    
    json_data.append({
        "Sno": sno,
        "Vocabulary": vocabulary,
        "Meaning":meaning_list,
    })
    
         

# Convert the list to JSON format
json_output = json.dumps(json_data, indent=4, ensure_ascii=False)