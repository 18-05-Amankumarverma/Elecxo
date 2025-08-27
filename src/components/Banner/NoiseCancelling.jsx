import React from 'react'

const NoiseCancelling = () => {
  return (
    <div 
      className="w-[100%] rounded text-[#1b1b1b] flex flex-col p-20"
      style={{
        backgroundColor: "#f5f5f5", // fallback background color
        backgroundImage: `url('https://img.tatacliq.com/images/i10/437Wx649H/MP000000017346208_437Wx649H_202304251122161.jpeg')`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "contain",
        backgroundPosition: "center"
      }}
    >
      <h1 className="text-4xl">
        Noise Cancelling <span className="font-medium">Headphone</span>
      </h1>
      <p className="text-lg pt-1 pb-2">
        Boso Over-Ear Headphone Wifi, Voice Assistant, Low Latency Game Mode
      </p>
      <button className="w-[100px] mt-2 uppercase bg-blue-800 text-white text-xs p-3 rounded font-semibold">
        Buy now
      </button>
    </div>
  )
}

export default NoiseCancelling
