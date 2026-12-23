import React from 'react'
import Leftcontent from './Leftcontent'
import Rightcontent from './Rightcontent'

const Section2 = (props) => {
  return (
    <div className='h-[85vh] w-full flex px-13 pb-8 pt-5 justify-between items-center gap-10'>
        <Leftcontent />
        <Rightcontent users={props.users}/>
    </div>
  )
}

export default Section2