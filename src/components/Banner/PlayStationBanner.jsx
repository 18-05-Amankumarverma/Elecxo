import React from 'react'

const PlayStationBanner = () => {
  return (
    <div 
      className="w-[50%] rounded text-[#1b1b1b] flex flex-col p-20"
      style={{
        backgroundColor: "#f5f5f5", // ✅ Base background color
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.6), rgba(255,255,255,0.6)),
          url('https://whatnot.in/wp-content/uploads/2023/08/playstation-5-horizontal-product-shot-01-ps5-en-23nov20-scaled.webp')
        `,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center"
      }}
    >
      <h1 className="text-4xl">Sony PlayStation 5</h1>
      <p className="text-lg pt-1 pb-2">
        from <span className="text-blue-500">$569</span>
      </p>
      <button className="w-[100px] mt-2 uppercase text-xs p-3 rounded font-semibold underline">
        discover now
      </button>
    </div>
  )
}

export default PlayStationBanner
