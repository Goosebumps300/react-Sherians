import React from 'react'
import Card4 from './Card4'
import Card3 from './Card3'
import Card5 from './Card5'
import Card1 from './Card1'

const Bottomdiv = () => {
    const image= "https://images.unsplash.com/photo-1796810991430-a3081d70bc94?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  return (
    <div className='flex justify-between px-12 py-8'>
        <div className="bg-gray-900 h-82 w-62 rounded-4xl">
            <Card1 />
        </div>
        {/* <div className="h-48 w-62 rounded-4xl self-end "> */}
            <img src={image} alt="ehh" className='h-60 w-62 rounded-4xl self-end object-cover'/>
        {/* </div> */}
        <div>
            <Card3 />
        </div>
        <div className="bg-fuchsia-400 h-62 w-62 rounded-4xl self-end p-4">
            <Card4 />
        </div>
        <div className= " h-82 w-62 rounded-4xl background p-4">
            <Card5 />
        </div>
    </div>
  )
}

export default Bottomdiv