import React, { useState } from 'react'

const App = () => {

  const [user, setuser] = useState({name : 'Sandipan', age : 23})

  const change = () => {
    const newUser = {...user}
    newUser.name ='Hriddhiman'
    newUser.age = 13
    setuser(newUser)
    console.log(newUser)
  }

  const [num, setNum] = useState(10)

  const update = () =>{
    setNum(num => num+1)        // all these work
    setNum(hello => hello+1)
    setNum(prev => prev+1)
  }

  const [arr, setArr] = useState([10, 20, 30])

  const addArr =() =>{
    const newArr = [...arr]
    newArr.push(40)
    setArr(newArr)

  }

  return (
    <div>
      <h1>{user.name}, {user.age}</h1>
      <button onClick={change}>click</button>
      <h1>{num}</h1>
      <button onClick={update}>click</button>
      <h1>
        {arr.map(a =>
        <span >
          {a}, { }
        </span>
      )}
      </h1>
      <button onClick={addArr}>click</button>
    </div>
  )
}

export default App