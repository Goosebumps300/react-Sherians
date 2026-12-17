import React from 'react'

const Card = (props) => {
  return (
    <div className="card">
            <img src={props.image} alt="Tire" />
            <h1>{props.name}, {props.age}</h1>
            <h3>{props.occupation}</h3>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.</p>
            <button>View profile</button>
    </div>
  )
}

export default Card