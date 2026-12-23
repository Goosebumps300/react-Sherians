import React from 'react'
import Contentpage1 from './Components/Page1/Contentpage1'

const App = () => {

  const users=[
    {
      img:'https://images.unsplash.com/photo-1581629736732-70315e25b1e9?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      tag:'Satisfied',
      intro:'',
      color:'seagreen'
    },
    {
      img:'https://images.unsplash.com/photo-1732209556836-511e26d982da?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      tag:'Underserved',
      intro:'',
      color:'pink'
    },
    {
      img:'https://plus.unsplash.com/premium_photo-1661585613424-84bbf3227b08?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      tag:'Underbanked',
      intro:'',
      color:'royalblue'
    },
    {
      img:'https://plus.unsplash.com/premium_photo-1668383207188-f5474588d674?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      tag:'Reduce',
      intro:'',
      color:'orange'
    },
    {
      img:'https://plus.unsplash.com/premium_photo-1669904021308-567d085a0ee7?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      tag:'Reuse',
      intro:'',
      color:'red'
    }
  ]
  return (
    <div>
      <Contentpage1 users={users}/>
    </div>
  )
}

export default App