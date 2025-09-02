import React from 'react'
import { BiEnvelope, BiMailSend, BiMap, BiPhoneCall } from 'react-icons/bi'
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa'

const Contact = () => {
  return (
    <div className='pt-16 pb-16'>
      <div className="w-[90%] md:w-[80%] lg:w-[70%] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        {/* content text */}
        <div>
            <h1 className='text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-300'>
                Make a call with me and see what I can help you with
            </h1>
            <p className="text-gray-500 mt-6 text-base sm:text-lg">
                Reach out to me for collaborations, inquiries, or just to say hello. I&apos;m always open to discussing new projects and opportunities.
            </p>
            {/* contact details */}
            <div className="mt-10">
                <div className="flex items-center space-x-3 mb-4">
                    <BiPhoneCall className='w-8 h-8 text-violet-300'/>
                    <p className='text-xl font-bold text-gray-400'>+1 (234) 567-8901</p>
                </div>
                <div className="flex items-center space-x-3 mb-4">
                    <BiEnvelope className='w-8 h-8 text-violet-300'/>
                    <p className='text-xl font-bold text-gray-400'>nicetomeetyou@example.com</p>
                </div>
                <div className="flex items-center space-x-3 mb-4">
                    <BiMap className='w-8 h-8 text-violet-300'/>
                    <p className='text-xl font-bold text-gray-400'>123 Main St, HCM city, Vietnam</p>
                </div>
            </div>
            {/* social media */}
            <div className="flex items-center mt-10 space-x-3">
                <div className="w-18 h-18 bg-violet-950/50 rounded-full flex items-center justify-center cursor-pointer flex-col 
                hover:bg-blue-800 transition-all duration-300">
                    <FaFacebookF className='text-white w-10 h-10'/>
                </div>
                <div className="w-18 h-18 bg-violet-950/50 rounded-full flex items-center justify-center cursor-pointer flex-col 
                hover:bg-pink-500 transition-all duration-300">
                    <FaInstagram className='text-white w-10 h-10'/>
                </div>
                <div className="w-18 h-18 bg-violet-950/50 rounded-full flex items-center justify-center cursor-pointer flex-col 
                hover:bg-sky-500 transition-all duration-300">
                    <FaTwitter className='text-white w-10 h-10'/>
                </div>
                <div className="w-18 h-18 bg-violet-950/50 rounded-full flex items-center justify-center cursor-pointer flex-col 
                hover:bg-red-500 transition-all duration-300">
                    <FaYoutube className='text-white w-10 h-10'/>
                </div>
            </div>
        </div>
        {/* contact form */}
        <div
            className="p-5 md:p-10 bg-violet-950/50 rounded-lg"
        >
            <input 
                type="text" 
                placeholder='Name' 
                className='px-4 py-4 bg-violet-900/50 text-white outline-none rounded-md w-full 
                placeholder:text-gray-300'
            />
            <input 
                type="text" 
                placeholder='Email Address' 
                className='px-4 py-4 mt-6 bg-violet-900/50 text-white outline-none rounded-md w-full 
                placeholder:text-gray-300'
            />
            <input 
                type="number" 
                placeholder='Phone Number'
                className='px-4 py-4 mt-6 bg-violet-900/50 text-white outline-none rounded-md w-full 
                placeholder:text-gray-300'
            />
            <textarea 
                placeholder='Message' 
                className='px-4 py-4 mt-6 bg-violet-900/50 text-white outline-none rounded-md w-full 
                placeholder:text-gray-300 h-[12rem]'>
            </textarea>
            <button className="mt-10 px-12 py-4 bg-purple-600 hover:bg-purple-700 transition-all duration-300
            cursor-pointer rounded-full text-white">
                <BiMailSend className='w-6 h-6 inline-block mr-2'/>
                <span>Send Message</span>
            </button>
        </div>
      </div>
    </div>
  )
}

export default Contact
