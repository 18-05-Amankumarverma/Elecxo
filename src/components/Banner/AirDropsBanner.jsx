import React from 'react'

const AirDropsBanner = () => {
  return (
    <div className='w-[50%] rounded text-white flex flex-col p-20' style={
        {
            backgroundImage:"url('https://www.shutterstock.com/image-photo/beautiful-young-girl-wireless-headphones-260nw-1724856484.jpg')",
            backgroundRepeat:"no-repeat",
            backgroundSize:"cover",
            backgroundPosition:"center"
        
        }
    }>
      <h1 className=' font-bold text-4xl'>Airpods <span>Pro</span></h1>
      <p className='text-xl pt-3 pb-2'>From 3095.00/mo. Per Month with EMI, <br/>or</p>
      <span className='font-semibold'>MRP $239.00 <br/> <span className="italic font-medium">(Incl. of all taxes)</span></span>
    </div>
  )
}

export default AirDropsBanner
