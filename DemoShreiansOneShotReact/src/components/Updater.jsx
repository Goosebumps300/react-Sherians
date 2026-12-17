import React, { useState } from 'react'

function Updater({ textColor, boxColor }) {
    const [a, setA] = useState(true)

    function handleClick() {
        setA(!a)
    }

  return (
    <div className={`${textColor} ${boxColor} w-1/2 h-64 m-auto rounded-xl p-3 mt-10`}>
        <h1 
        className={`text-2xl font-bold text-center ${a ? "text-green-500" : "text-red-500"}`}>
            {a ? "Hello": "Hii"}
        </h1>
        <button 
        onClick = {handleClick} 
        className="bg-violet-500 rounded-lg p-3 m-auto block mt-10 hover:bg-violet-700">
            Click here to update
        </button>
        
    </div>
  )
}

export default Updater