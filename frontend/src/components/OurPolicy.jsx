import React from 'react'
import { assets } from '../assets/assets'

const OurPolicy = () => {
  return (
    <div className='py-12'>
    <div className='flex flex-col sm:flex-row justify-around gap-12 sm:gap-2 text-center text-xs sm:text-sm ms:text-base text-gray-700'>
       <div>
        <img src={assets.exchange_icon} className='w-12 m-auto mb-5' alt=""/>
        <p className='font-semibold'>Easy Exchange Policy</p>
        <p className='text-gray-400'>We Offer hustle free excahnge policy</p>

       </div>
       <div>
        <img src={assets.quality_icon} className='w-12 m-auto mb-5' alt=""/>
        <p className='font-semibold'>Quality at finest</p>
        <p className='text-gray-400'>7 days return policy</p>

       </div>
       <div>
        <img src={assets.support_img} className='w-12 m-auto mb-5' alt=""/>
        <p className='font-semibold'>Customer 24/7</p>
        <p className='text-gray-400'>We are always available</p>

       </div>
    </div>
   </div> 
  )
}

export default OurPolicy
