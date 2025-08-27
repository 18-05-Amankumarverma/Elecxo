import React from 'react'

const SportWatch = () => {
  return (
    <div 
      className="w-[100%] rounded text-gray-900 flex flex-col p-20"
      style={{
        backgroundColor: "#5687B8", // ✅ Light background color (soft gray)
        backgroundImage: "url('https://hammeronline.in/cdn/shop/files/Hammerglidebluetoothcallingsmartwatch_1.webp?v=1694851875')",
        backgroundRepeat: "no-repeat",
        backgroundSize: "contain",
        backgroundPosition: "center"
      }}
    >
      <h4 className="font-normal">XOMIA</h4>
      <h1 className="text-4xl">Sport Water Resistance Watch</h1>
      <button className="w-[100px] mt-2 uppercase bg-gray-900 text-white text-xs p-3 rounded font-semibold">
        SHOW NOW
      </button>
    </div>
  )
}

export default SportWatch
