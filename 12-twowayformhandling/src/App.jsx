import React, { useState } from 'react'

const App = () => {

  const [value, setvalue] = useState('')
  const [name, setname] = useState('')

  const submitForm =(e)=>{
    e.preventDefault()
    setname(value)
    console.log("form submitted by", name)
    setvalue('')
  }

  return (
    <div>
      <h1>Hello, {name}</h1>
      <form onSubmit={e => {
        submitForm(e)
      }}>
        <input 
        type='text'
        placeholder='Enter your name'
        value={value}
        onChange={e => {
          setvalue(e.target.value)
        }}
        />
        <button>Submit</button>
      </form>
    </div>
  )
}

export default App