import React from 'react'
import {ChevronLeft, ChevronRight, CircleCheckBig} from 'lucide-react'

const Card1 = () => {
  return (
    <div className='flex flex-col justify-between px-4 py-6 h-82 w-62'>
        <div className='text-white'>
            <span className='font-light text-sm text-zinc-400'>select slot</span>
            <h2 className='font-semibold text-xl '>January 23, 2027</h2>
        </div>
        <div className='h-19 w-auto bg-zinc-700 rounded-2xl flex justify-around py-3 text-white'>
            <ChevronLeft className='self-center'/>
            <div className='h-13 w-13  rounded-xl flex flex-col p-1.5'>
                <span className='text-xs self-center'>Jan</span>
                <h3 className='font-bold self-center'>22</h3>
            </div>
            <div className='h-13 w-13 bg-zinc-500 rounded-xl flex flex-col p-1.5'>
                <span className='text-xs self-center'>Jan</span>
                <h3 className='font-bold self-center'>23</h3>
            </div>
            <div className='h-13 w-13  rounded-xl flex flex-col p-1.5'>
                <span className='text-xs self-center'>Jan</span>
                <h3 className='font-bold self-center'>24</h3>
            </div>
            <ChevronRight className='self-center'/>
        </div>
        <div>
            <div className='flex text-white flex-row justify-between'>
                <span className='text-xs block self-center'>10:00</span>
                <div className='bg-zinc-500 w-40 rounded-2xl p-3 flex gap-2'><CircleCheckBig/>10:00 - 11:00</div>
            </div>
            <div className='flex text-white flex-row justify-between'>
                <span className='text-xs block self-center'>11:00</span>
                <div className='w-40 rounded-2xl p-3 flex gap-2'><CircleCheckBig/>11:00 - 12:00</div>
            </div>
            <div className='flex text-white flex-row justify-between'>
                <span className='text-xs block self-center'>12:00</span>
                <div className='flex w-40 rounded-2xl p-3 gap-2'><CircleCheckBig/>12:00 - 1:00</div>
            </div>
        </div>
    </div>
  )
}

export default Card1