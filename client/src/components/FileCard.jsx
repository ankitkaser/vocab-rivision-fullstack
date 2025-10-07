import './InputFile.css'
import image from '../assets/delete.png'

const FileCard = ({item, id , removeFile }) => {
    
  return (
    <div className='file-card' key={id}>
        <span><img src="file-disc.svg" alt="disc" /></span>
        <div className="file-info">
          <div style={{flex: 1}}>
            <h6>{item}</h6>
          </div>
          <img className='close-btn' onClick={()=> removeFile(id)} src={image} alt="close" />
        </div>
    </div>
  )
}

export default FileCard