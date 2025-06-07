import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='my-20 px-6'>
      <div className='grid gap-10 sm:grid-cols-[3fr_1fr_1fr]'>
        {/* Left column */}
        <div>
          <img src={assets.logo} className='mb-5 w-32' alt='Logo' />
          <p className='text-gray-600 max-w-md'>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Deserunt quos quo dignissimos facere recusandae at aut sit quae vero dolorum expedita soluta iste iusto veniam, repellendus impedit, quibusdam, voluptas reprehenderit!
          </p>
        </div>

        {/* Company column */}
        <div>
          <p className='text-xl font-semibold mb-4'>COMPANY</p>
          <ul className='flex flex-col gap-2 text-gray-600'>
            <li className='hover:text-gray-900'>Home</li>
            <li className='hover:text-gray-900'>About Us</li>
            <li className='hover:text-gray-900'>Delivery</li>
            <li className='hover:text-gray-900'>Privacy Policy</li>
          </ul>
        </div>
        <div>
          <p className='text-xl font-semibold mb-4 '>GET IN TOUCH</p>
          <ul className='flex flex-col gap-2 text-gray-600'>
            <li className='hover:text-gray-900'>myemail@email.com</li>
            <li className='hover:text-gray-900'>+123456</li>
          </ul>
        </div>

      </div>
      <div className='py-12'>
        <hr />
        <p className='py-5 text-sm text-center'>Copyright 1999@forever.com-All Rights Reserved</p>
      </div>
    </div>
  )
}

export default Footer
