import React from 'react'

import RightCardContent from './RightCardContent'

const Rightcard = (props) => {
    console.log(props)
  return (
    <div className='h-full w-80 bg-amber-300 rounded-3xl overflow-hidden relative shrink-0'>
        <img src={props.image} alt=""  className='h-full w-full object-cover'/>
        <RightCardContent color={props.color} id={props.id} tag={props.tag}/>
    </div>
  )
}

export default Rightcard