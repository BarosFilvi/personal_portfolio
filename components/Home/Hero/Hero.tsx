'use client'
import Image from 'next/image'
import React from 'react'
import { BsArrowRight } from 'react-icons/bs'
import Typewriter from 'typewriter-effect'
import ParticleBackground from './ParticleBackground'

const Hero = () => {
  return (
    <div className='relative h-screen flex items-center justify-center text-white overflow-hidden flex-col'>
        <ParticleBackground />
      <div className="relative z-10 flex flex-col items-center">
        <Image 
            src="/images/s1.jpg" 
            alt="Hero Image" 
            width={150} 
            height={150} 
            className='rounded-full border-8 border-violet-950'
            data-aos='fade-up'
        />
        <h1 className='text-2xl sm:text-4xl md:text-5xl lg:text-6xl mt-7 text-center font-bold tracking-wide' 
            data-aos='fade-up' 
            data-aos-delay='200'
        >
            Building impactful web products, <br />
            brands
            <span className='text-violet-400'> and immersive experiences</span>
        </h1>
        <h2 className="mt-5 text-sm px-2 text-center sm:text-2xl font-medium flex items-center"
            data-aos='fade-up' 
            data-aos-delay='200'
        >
            Hi! I&apos;m Baros | A passionate
            <span className="text-violet-300 font-bold">
                <Typewriter options={
                    {
                        strings: [
                            ' Front-end Developer',
                            ' Back-end Developer',
                            ' Full-stack Developer',
                        ],
                        autoStart: true,
                        loop: true,
                        delay: 80,
                        deleteSpeed: 50,
                        wrapperClassName: 'pl-2',
                    }
                }/>
            </span>
        </h2>
        <button className="mt-6 px-10 py-4 bg-purple-600 hover:bg-purple-700 transition-all duration-300 cursor-pointer
        rounded-full text-lg font-medium"
            data-aos='fade-up' 
            data-aos-delay='600'
        >
            <span className='text-white'>Explore my work</span>
            <BsArrowRight className='w-4 h-4 ml-2 inline-block'/>
        </button>
      </div> 
    </div>
  )
}

export default Hero
