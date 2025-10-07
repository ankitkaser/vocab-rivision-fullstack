import React, { useContext, useEffect, useRef, useState } from 'react'
import './InputFile.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import FileCard from './FileCard'
import { FileCardContext } from '../context/FileCardContext'

const InputFilePage = () => {
  const { fileCard, setFileCard } = useContext(FileCardContext);
  const inputRef = useRef()
  const navigate = useNavigate()
  const [selectedFile, setSelectedFile] = useState(null)
  const [progress, setProgress] = useState(0)
  const [uploadStatus, setUploadStatus] = useState("select")

  const handleFileChange = (e) => {
    if(e.target.files && e.target.files.length > 0){
      setSelectedFile(e.target.files[0])
    }
  }
  const onChooseFile = () => {
    inputRef.current.click()
  }
  const clearFileInput = () => {
    inputRef.current.value = ""
    setSelectedFile(null)
    setProgress(0)
    setUploadStatus("select")
  }

  const handleUpload = async() => {
    if(uploadStatus === "done"){
      clearFileInput()
      return
    }
    try {
      setUploadStatus("uploading")
      const formData = new FormData()
      formData.append("file",selectedFile)

      const response = await axios.post("http://localhost:8000/uploadfile",formData,{onUploadProgress: (ProgressEvent)=>{
        const percentCompleted = Math.round((ProgressEvent.loaded *100)/ProgressEvent.total)
        setProgress(percentCompleted);
        
      }})
      const filename = response?.data?.filename;
      if (filename) {
        setFileCard((prev)=> [...prev, filename]);
      }

      setUploadStatus("done")
      
    } catch (error) {
      setUploadStatus("select")
    }
  }
  const removeFile = async(id) =>{
    const response = await axios.delete(`http://localhost:8000/delete//${id}`)
    console.log(response);
  }
useEffect(()=>{
  if(uploadStatus === "done"){
    setTimeout(()=>{
      navigate('/uploadfiles')
    },2000)
  }
},[uploadStatus])

useEffect(()=>{
  console.log(fileCard);
},[fileCard])
  
  
  return (
    <div className='container center'>
        <input type="file"
        ref={inputRef}
        onChange={handleFileChange}
        style={{display: 'none'}}
        />

        {!selectedFile && (
          <div className='upload-container center'>
          <button className='file-btn' onClick={onChooseFile}>
            <span><img className='file-img' src="file.png" alt="upload" /></span>
            Upload File
          </button>
          <div className='file-container'>
            {fileCard && fileCard.length > 0 ? (fileCard.map((item, id)=>(<FileCard item={item} id={id} removeFile={removeFile}/>))):(<div style={{color:"white"}}>No File Uploaded Yet</div>)}
          </div>
          </div>
        )}

        {selectedFile && (
          <>
           <div className='file-card'>
            <span><img src="file-disc.svg" alt="disc" /></span>
            <div className="file-info">
              <div style={{flex: 1}}>
                <h6>{selectedFile.name}</h6>
                <div className="progress-bg">
                  <div className='progress' style={{width:`${progress}%`}}/>
                </div>
              </div>
              <img className='close-btn' onClick={clearFileInput}  src="close.png" alt="close" />
            </div>
           </div>
           <button className='upload-btn' onClick={handleUpload}>Upload</button>
          </>
        )}
    </div>
  )
}

export default InputFilePage