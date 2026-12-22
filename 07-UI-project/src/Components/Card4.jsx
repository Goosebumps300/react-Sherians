import React from 'react'
import {MoveRight} from 'lucide-react'

const Card4 = () => {
    const image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTADpx90KiUQf33cMWNOjLxb7anhi5eCG3_40nDBuotxQ&s=10"
  return (
    <div className='flex flex-col justify-between w-full h-full'>
        <div className='flex gap-4'>
            <img src={image} alt="" className='h-12 w-12 rounded-4xl object-cover'/>
            <div className='flex gap-1 pt-2'>    
                <h3 className='font-bold text-xl self-center'>Kinjal</h3><span className='text-sm text-gray-600 self-center'>5m ago</span>
            </div>
        </div>
        <span className='text-sm'>Upcoming Events</span>
        <div className='flex flex-col gap-2'>
            <div className='bg-zinc-950 h-17 rounded-2xl p-2 flex'>
                <div className='h-13 w-13 bg-emerald-300 rounded-xl flex flex-col p-1.5'>
                    <span className='text-xs self-center'>Jan</span>
                    <h3 className='font-bold self-center'>23</h3>
                </div>
                <div className='flex flex-col px-4 w-auto'>
                    <span className='text-zinc-300 font-bold self-center'>Design Sync</span>
                    <span className='text-white self-start'>1pm <MoveRight className='inline size-4' /> 9pm</span>
                </div>
            </div>
            <div className='bg-zinc-950 h-17 rounded-2xl p-2 flex'>
                <div className='h-13 w-13 bg-cyan-300 rounded-xl flex flex-col p-1.5'>
                    <span className='text-xs self-center'>Jan</span>
                    <h3 className='font-bold self-center'>29</h3>
                </div>
                <div className='flex flex-col px-4 w-auto'>
                    <span className='text-zinc-300 font-bold self-center'>Board meeting</span>
                    <span className='text-white self-start'>3pm <MoveRight className='inline size-4' /> 5pm</span>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Card4