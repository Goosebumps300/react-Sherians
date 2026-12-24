import React from 'react'

const App = () => {

  function typing(val){
    console.log(val.target.value)
  }

  function clicked(){
    console.log("another button clicked")
  }

  function move(val){
    console.log('Screenx = ' , val.screenX)
    console.log('ScreenY = ' , val.screenY)
  }

  return (
    <div>
      <input onChange={function(e){
        typing(e)
      }} type="text" />


    <button onClick={()=>{
      console.log('button clicked')
    }}>click me</button>

    <button onClick={clicked}>click me</button>

    <div onPointerMove={(element) =>{ move(element) }} className='div'></div>

    </div>
  )
}

export default App