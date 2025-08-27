import React from 'react'

const OkodoBanner = () => {
  return (
    <div 
      className="w-[100%] rounded text-white flex flex-col p-20 h-full"
      style={{
        backgroundColor: "#111827", // ✅ Dark base (Tailwind gray-900)
        backgroundImage: `
          linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), 
          url('https://w0.peakpx.com/wallpaper/549/1003/HD-wallpaper-nikon-camer.jpg')
        `,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center"
      }}
    >
      <h1 className="text-4xl">
        OKODO <span className="font-semibold">HERO 11+ BLACK</span>
      </h1>
      <h4 className="w-[100px] mt-2 text-blue-500 text-3xl font-semibold">
        <span className="text-gray-400 text-xs font-semibold">FROM</span> <br /> $169
      </h4>
    </div>
  )
}

export default OkodoBanner
