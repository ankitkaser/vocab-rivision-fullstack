from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI, File , UploadFile
from shared_state import FileState
from typing import Annotated
import os

app = FastAPI()

UPLOAD_FOLDER = "Upload"
os.makedirs(UPLOAD_FOLDER,exist_ok=True)

origins = [
    "http://localhost:5173",
    "localhost:5173"
]


app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

@app.get("/")
def read_root():
 from pdf_extractor import json_data    
 return {"data": json_data}

@app.post('/files/')
async def create_files(file: Annotated[bytes, File()]):
    return {
        "file-name": len(file)
    }

@app.post("/uploadfile/")
async def create_upload_file(file: UploadFile):
     file_path = os.path.join(UPLOAD_FOLDER,file.filename)
     FileState.latest_filename = file_path

     try:
        if not os.path.isfile(file_path):
          with open(file_path, "wb") as buffer:
              buffer.write(await file.read())
  
          return {"filename": file.filename,"message": "file uploded successfully"}
        else:
            return {"message": "file exist "}
            # print("file exist")
     
     except Exception as e:
        return {"error": str(e)}       

@app.delete("/delete/{id}")
async def delete_file(id: int):
   items = os.listdir('Upload')
   if(len(items) > 0):
        os.remove(f"Upload/{id}")
        return {"id": id}
   else:
      return {"message": "No file to return"}
