import React from 'react'
import './ToggleSwitch.css'
const SpaceToggle = ({label, setChecked}) => {
  return (
    <div className='container'>
        {<h1 className='toggle-title'>{label}</h1>}
        <div className='toggle-switch'>
            <input
                    type="checkbox"
                    className="checkbox"
                    name={label}
                    id={label}
                    onChange={() => setChecked((prev)=> !prev)}
                    
            />
            <label className="label" htmlFor={label}>
                    <span className="inner" />
                    <span className="switch" />
            </label>

        </div>
    </div>
  )
}

export default SpaceToggle