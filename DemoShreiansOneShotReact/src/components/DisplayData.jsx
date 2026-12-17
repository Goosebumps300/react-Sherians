import React from 'react'

function DisplayData({data, textColor, boxColor}) {
  return (
    <div className={`${textColor} ${boxColor} w-1/2 h-64 m-auto rounded-xl p-3 mt-10`}>
        <h1 className="text-2xl font-bold">
            {data.name}
            </h1>
        <p className="text-lg">
            Age: {data.age}
        </p>
    </div>
  )
}

export default DisplayData