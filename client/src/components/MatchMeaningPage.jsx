import { useEffect, useRef, useState } from 'react'
import '../index.css'
import Cross from '../assets/Cross1.png'
import SpaceToggle from './SpaceToggle'

const MatchMeaningPage = () => {
    const prevMatch = useRef("")
    const [data, setData]= useState([])
    const [vocab, setVocab] = useState('')
    const [input, setInput] = useState('')
    const [checkedSpace, setCheckedSpace] = useState(false)
    const [verifyMatched, setVerifyMatched] = useState('')
    const [counter , setCounter] = useState(0)
    const [vCount, setVCount] = useState(0)
    const [oMarks, setOmarks] = useState(0)
    const fetchData = async () => {
      try {
        const response = await fetch("http://localhost:8000/")
        const find_data = await response.json()
        if(Array.isArray(find_data.data) && find_data.data.length > 0){
          setData(shuffleData(find_data.data))
        }else{
          console.error("Api returned empty or invalid data.")
        }
      } catch (error) {
        console.error("Error fetching data: " , error)
      }
    }
  
    const shuffleData = (data) => {
      for(let i = data.length - 1; i > 0; i--){
        const randomIndex = Math.floor(Math.random() * (i+1));
        [data[i], data[randomIndex]] = [data[randomIndex], data[i]]
      }
      return data
    }
    
    
    
    const sendVocab = () => {
      if (data.length > 0 && vCount<data.length) {
        setVocab(data[vCount]);
        setVCount((prev)=> prev+1)
      }else if(data.length && vCount === data.length) {
        console.log("reached maximum");
        console.log(vCount);
      }else {
        console.error("Data is empty. Cannot set random vocabulary.");
      }
    }
    const handleSubmit = (e) => {
      if(checkedSpace === true && e.key === " "){
        e.preventDefault()
        setVerifyMatched(matchMeaning())
        // console.log(matchMeaning());
      }else if(e.type === "click" || e.key === "Enter"){
        setVerifyMatched(matchMeaning())
      }
    }
  
    const matchMeaning = () =>{
      setInput('')
      const currentMatch = vocab ? vocab.Meaning.includes(input.trim(" ").toLowerCase()) : "list not initialized yet"
      if(!currentMatch){
        if(prevMatch != "" && prevMatch.current === currentMatch){
          setCounter((prev)=> prev+1)
        }
      }else if(data.length && vCount !== data.length){
        setOmarks((prev)=> prev+2)
      }
      console.log("data length and vCount val", vCount, data.length);
      prevMatch.current = currentMatch
      return currentMatch
    }
  
    
  
    useEffect(()=>{
      fetchData()
    },[])
  
   
    
  
    useEffect(() => {
        sendVocab();
    }, [data]); 
  
    useEffect(()=>{
     if(verifyMatched || counter === 3){
      sendVocab();
      setCounter(0)
     }
    },[verifyMatched,counter,oMarks])
  
    
  
    
  
    
    return (
      <>
        <h1 className='main-title'>Revised your vocab here</h1>
        <div className='cardlayout'>
          <p className='vocab'>{vocab?.Vocabulary || "unknown"}</p>
          <div className='marks-container'>
            <div className='round-marks'><h1 className='toggle-title t-marks'><span>Total</span><span>Marks</span><span className='tm'>{data? data.length*2 : "marks loading.."}</span></h1></div>
            <div className='round-marks'><h1 className='toggle-title t-marks'><span>Obtain</span><span>Marks</span><span className='tm' style={{color: "red"}}>{oMarks}</span></h1></div>
          </div>
          <span style={{display:"flex"}}>
            <div className='input-wrapper'>
              <input type="text" value={input} onChange={(e)=>{setInput(e.target.value)}} onKeyDown={handleSubmit} placeholder='Write Meaning Here' className='vocab-input' />
            <div className='active' style={{display: verifyMatched|| verifyMatched==='' || counter === 0 ? "none" : "block"}}>({counter})<img src={Cross} alt="cross" className='cross-img' /></div>
            </div> 
            <SpaceToggle label="Space Submit" setChecked={setCheckedSpace}/>
            </span>
          <div className='btn-container'>
          <button onClick={()=>{checkedSpace? false : handleSubmit({type: "click"})}}>Enter</button>
          </div>
        </div>
        {vocab ? ( vocab.Meaning.map((item,index)=>(<div key={index}>{item}</div>))): (<p>Loading or data not available</p>)}
      </>
    )
  }

export default MatchMeaningPage