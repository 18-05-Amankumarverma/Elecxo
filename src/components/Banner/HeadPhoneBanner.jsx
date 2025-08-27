import React from 'react'

const HeadPhoneBanner = () => {
  return (
    <div className='w-[50%]  rounded text-white flex flex-col  p-20' style={
        {
            backgroundImage:"url('https://cdn.shopify.com/s/files/1/0057/8938/4802/files/Rockerz_650_pp_renders_main_banner.124.png?v=1740735495')",
            backgroundRepeat:"no-repeat",
            backgroundSize:"cover",
            backgroundPosition:"center"
        
        }
    }>
      <h1 className=' text-4xl'>SMART WATCH</h1>
      <p className='text-lg pt-1 pb-2'>Various designs and brands</p>
      <button className="w-[100px] mt-2 uppercase bg-blue-500 text-xs p-3 rounded font-semibold ">view</button>   
    </div>
  )
}

export default HeadPhoneBanner
