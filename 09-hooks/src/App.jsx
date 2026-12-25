import React, { useState } from 'react'

const App = () => {

  const [a, seta] = useState(0)

  
  return (
    <div>
      <h1>The value of a is : {a}</h1>
      <button onClick={()=>seta(a+1)}>click to add</button>
      <button onClick={()=>seta(a-1)}>click to subtract</button>
      <button onClick={()=>seta(a+5)}>Increase by 5</button>
      <button onClick={()=>seta(a-5)}>Decrease by 5</button>
    </div>
  )
}

export default App