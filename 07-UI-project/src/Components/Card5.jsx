import React from 'react'
import {Play} from 'lucide-react'

const Card5 = () => {
    const openInNewTab = (url) => {
        window.open(url, '_blank', 'noopener,noreferrer');
    };

  return (
    <div >
        <div className='flex flex-col justify-between h-73 w-full'>
            <h1 className='text-white text-3xl font-bold brightness-200'>Instantly know if someone is available</h1>
            <div className='h-16 w-full rounded-4xl flex p-2 card5Bottom'>
                <button className='bg-white h-11 w-11 rounded-4xl opacity-100 flex justify-center cursor-pointer' 
                // onClick={()=>openInNewTab('https://youtu.be/QDia3e12czc')}
                >
                    <Play className='self-center inline'/>
                </button>
                <span className='text-white pt-3 pl-2 '>Watch How it works</span>
            </div>
        </div>
    </div>
  )
}

export default Card5