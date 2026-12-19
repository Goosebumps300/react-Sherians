import React from 'react'
import { Save, ArrowRight } from "lucide-react";

const Card = (props) => {

    console.log(props)

  return (
    <div className="card">
        <div className="top">
            <img src={props.logo} alt="Logo" />
            <button className="save">
                <span>Save</span> <Save />
                {/* <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-save preview-icon"><path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"/><path d="M7 3v4a1 1 0 0 0 1 1h7"/></svg> */}
            </button>
            
        </div>
        <div className="middle">
            <div className="namedate">
                <h2 className="name">{props.brand}</h2><h5 className="date">{props.date}</h5>    
            </div>
            <h1 className="role">{props.job}</h1>
            <div className='experience'>
                <span>{props.tag1}</span>
                <span>{props.tag2}</span>
            </div>
        </div>
        <hr/>
        <div className="bottom">
            <div>
                <h3 className="desc">{props.pay}</h3>
                <span>{props.location}</span>
            </div>
            <button>Apply <ArrowRight /></button>
        </div>
    </div>
  )
}

export default Card