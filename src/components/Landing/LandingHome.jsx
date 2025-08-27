import React from 'react'
import NoiseCancelling from '../Banner/NoiseCancelling'
import PlayStationBanner from '../Banner/PlayStationBanner'
import KeyBoardBanner from '../Banner/KeyBoardBanner'
import OkodoBanner from '../Banner/OkodoBanner'
import SportWatch from '../Banner/SportWatch'

const LandingHome = () => {
    return (
        <div className='landingPage w-full h-screen flex justify-center items-center gap-2 '>
            <div className='left w-[60%] flex flex-col gap-[8px] h-full'>
                <div className='w-[100%] h-1/2'>
                    <NoiseCancelling />
                </div>
                <div className='flex w-[100%] gap-2 h-1/2'>
                    <PlayStationBanner />
                    <KeyBoardBanner />
                </div>
            </div>
            <div className='right w-[40%] flex flex-col gap-2 h-full'>
                <div  className='h-1/2'><SportWatch /></div>
                <div className='h-1/2'>
                    <OkodoBanner />
                </div>
            </div>
        </div>
    )
}

export default LandingHome
