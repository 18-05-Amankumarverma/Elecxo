import React from 'react'

const KeyBoardBanner = () => {
  return (
      <div className='w-[50%]  rounded text-white flex flex-col  p-20' style={
        {
          backgroundColor:"#ccbdcc",
          backgroundImage: "url('https://resource.logitech.com/c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/keyboards/pop-keys-wireless-mechanical/gallery/wave-2/pop-keys-gallery-mist-1.png')",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center",

        }
        }>
        <h1 className=' text-4xl text-gray-900 font-semibold'>Logitech Bluetooth <br/> Keyboard</h1>
        <p className="w-[100px] mt-2  text-xs p-3  font-semibold text-gray-900 underline">Best for all device</p>
      </div>
  )
}

export default KeyBoardBanner
