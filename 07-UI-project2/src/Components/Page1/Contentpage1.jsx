import React from 'react'
import Section1 from './Section1'
import Section2 from './Section2'

const Contentpage1 = (props) => {
  // console.log(props.users)
  return (
    <div>
        <Section1 />
        <Section2 users={props.users} />
    </div>
  )
}

export default Contentpage1