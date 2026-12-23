import React from 'react'
import Rightcard from './Rightcard'

const Rightcontent = (props) => {
    // console.log(props.users)
  return (
    <div id='right' className='h-full w-2/3 p-6 flex gap-10 overflow-x-auto'>
        {props.users.map(function(element, idx){
            return <Rightcard id={idx} color={element.color} image={element.img} tag={element.tag} />
        })}
    </div>
  )
}

export default Rightcontent