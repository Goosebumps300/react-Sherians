import React from 'react'

const Card3 = () => {
  return (
    <div className='h-82 w-62 rounded-4xl flex flex-col justify-between'>
        <div className='bg-gray-300 h-26 w-50 rounded-2xl mx-auto flex flex-col text-center'> 
                <button className='bg-zinc-900 text-white p-4 m-2 rounded-xl '>Try it now</button>
                Free for personal use
            </div>
            <div className='bg-emerald-300 h-max w-62 rounded-3xl'>
                <h3 className='font-semibold text-xl p-6 '>Always know<br/> what you<br/> team is up to</h3>
            </div>
    </div>
  )
}

export default Card3