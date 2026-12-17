import React from 'react'

const Card = ({data}) => {
  return (
    <div className="card">
      <h1>{data.name}</h1>
        <h2>Age: {data.age}</h2>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod. Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.
      </p>
    </div>
  )
}

export default Card