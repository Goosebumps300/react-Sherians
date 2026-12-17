import React, { useState } from 'react'
import DisplayData from './components/DisplayData'
import Updater from './components/Updater'

function App(props) {
  const [a, setA] = useState(0)

  const [theme, setTheme] = useState("bg-zinc-200")
  const [textColor, setTextColor] = useState("text-black")
  const [boxColor, setBoxColor] = useState("bg-zinc-300")


  function handleTheme(){
    if(theme === "bg-zinc-200" && textColor === "text-black" && boxColor === "bg-zinc-300"){
      setTheme("bg-zinc-800")
      setTextColor("text-white")
      setBoxColor("bg-zinc-500")
    }else{
      setTheme("bg-zinc-200")
      setTextColor("text-black")
      setBoxColor("bg-zinc-300")
    }
  }

  function handleClick() {
    setA(a + 1)
  }

  return (
    <div className={`w-full h-full ${theme} ${textColor} pb-6`}>
      <h1 className="text-3xl font-bold text-center pt-20">
        Hello {props.name} !
      </h1>
      <button 
      className="bg-violet-500 rounded-lg p-3 m-auto block mt-10 hover:bg-violet-700" onClick={handleClick}>
        the count is {a}
      </button>
      <button 
      className="bg-violet-500 rounded-lg p-3 m-auto block mt-10 hover:bg-violet-700" onClick={handleTheme}>
        Theme
      </button>
      <DisplayData data ={{name :"Sandipan", age : 23}} textColor={textColor} boxColor={boxColor} />
      <Updater textColor={textColor} boxColor={boxColor} />
    </div>
  )
}

export default App