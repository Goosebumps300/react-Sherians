import React from 'react'

const Navbar = () => {

  const a ="hover:bg-zinc-700 hover:text-white rounded-4xl py-2 px-4 text-sm"

  return (
    <div className='py-8 px-10 flex justify-between pt-14'>
        <div className='text-black font-bold text-2xl'>
          Sandipan
        </div>
        <div className='flex gap-4'>
          <button className={a}>How we work</button>
          <button className={a} >pricing</button>
          <button className={a} >FAQ</button>
          <button className={a} >Resources</button>
        </div>
        <div className='flex gap-4'>
          <button className={a}>login</button>
          <button className='border-black border rounded-4xl py-2 px-4 text-sm hover:bg-zinc-700 hover:border-white hover:text-white'>Sign Up</button>
        </div>
    </div>
  )
}

export default Navbar