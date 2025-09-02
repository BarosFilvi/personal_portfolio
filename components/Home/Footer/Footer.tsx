import React from 'react'

const Footer = () => {
  return (
    <div className='p-5 bg-violet-900/20'>
      <p className='text-center text-gray-400'>
        &copy; {new Date().getFullYear()} Baros | Personal Portfolio Website.
      </p>
    </div>
  )
}

export default Footer
