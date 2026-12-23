import React from 'react'
import {ArrowRight} from "lucide-react"

const RightCardContent = (props) => {
  return (
    <div className='absolute h-full w-full top-0 left-0 flex flex-col justify-between p-10'>
                <h3 className=' bg-white h-10 w-10 rounded-4xl flex justify-center items-center font-bold'>{props.id+1}</h3>
                <div className='text-white'>
                    <p className='text-xl mb-10 leading-relaxed'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente, quaerat natus! Voluptatibus nisi!</p>
                    <div className='flex justify-between'>
                        <button style={{backgroundColor:props.color}} className=' px-7 py-2 rounded-full text-lg font-semibold'>{props.tag}</button>
                        <button style={{backgroundColor:props.color}} className=' px-2.5 py-2 rounded-full text-lg font-semibold'><ArrowRight /></button>
                    </div>
                </div>
    </div>
  )
}

export default RightCardContent