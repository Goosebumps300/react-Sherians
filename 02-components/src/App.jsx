import React from 'react'
import Card from './components/Card'
import Navbar from './components/Navbar'

const App = () => {
  return (
    <>
      <Navbar />
      <Card data={{name: "Sandipan Debnath", age: 23}} />
      <Card data={{name: "Hriddhiman Debnath", age: 13}} />
    </>
  )
}

export default App