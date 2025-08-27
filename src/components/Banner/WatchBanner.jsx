import React from 'react'

const WatchBanner = () => {
  return (
    <div className='w-[100%] overflow-hidden relative rounded text-white flex flex-col  p-40 bg-blue-800' >
      <div>
        <h1 className=' text-5xl'>SMART WATCH</h1>
        <p className='text-lg pt-1 pb-2'>Various designs and brands</p>
        <button className="w-[100px] mt-2 uppercase bg-blue-500 text-xs p-3 rounded font-semibold ">view</button>
      </div>
      <div>
        <img/>
        <span className='bg-blue-400 top-[-21%] right-[-13%] rounded-full h-[151%] w-[50%] absolute'></span>
      </div>
    </div>
  )
}

export default WatchBanner
