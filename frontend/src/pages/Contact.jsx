import React from 'react';
import Title from '../components/Title';
import { assets } from '../assets/assets';
import NewsLetterBox from '../components/NewsLetterBox';

const Contact = () => {
  return (
    <div>
      {/* Title */}
      <div className='text-center text-2xl pt-10 border-t'>
        <Title text1={"CONTACT"} text2={"US"} />
      </div>

      {/* Contact Section */}
      <div className='my-10 flex flex-col md:flex-row gap-10 mb-28 container mx-auto px-4'>
        {/* Image */}
        <img
          src={assets.contact_img}
          alt='Contact illustration'
          className='w-full md:max-w-[480px]'
        />

        {/* Contact Info */}
        <div className='flex flex-col justify-center items-start gap-6'>
          <p className='font-semibold text-xl text-gray-600'>Our Store</p>
          <p className='text-gray-500'>L.B NAGAR <br /> HYDERABAD</p>
          
          <address className='text-gray-500 not-italic'>
            Phn no: +91 22345 45678 <br />
            Email: forever@gmail.com
          </address>

          <p className='font-semibold text-gray-600'>Careers at Forever</p>
          <p className='text-gray-500'>Learn More About Us</p>
          
          <button className='border border-black px-8 py-4 text-sm hover:bg-black hover:text-white hover:scale-105 transition-all duration-300'>
            Explore Jobs
          </button>
        </div>
      </div>
      <NewsLetterBox />
    </div>
  );
};

export default Contact;
