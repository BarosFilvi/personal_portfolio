import Image from 'next/image'
import React from 'react'

const Project = () => {
  return (
    <div className='pt-16 pb-16'>
      <h1 className='text-white text-2xl md:text-3xl xl:text-4xl font-bold text-center'>
        A small selection of recent<span className='text-violet-300'><br />projects</span>
      </h1>
      <div className="w-[70%] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 mt-16">
        {/* Project 1 */}
        <div data-aos='fade-up' data-aos-anchor-placement='top-center' data-aos-delay='0'>
            <Image src="/images/p1.jpg" alt='img' width={800} height={650} className='rounded-lg shadow-lg' />
            <h1 className='mt-4 text-xl sm:text-2xl font-semibold text-white'>
                Modern Finance Dashboard UI
            </h1>
            <h1 className='pt-2 font-medium text-white/80'>Apps, UI/UX</h1>
        </div>
        {/* Project 2 */}
        <div data-aos='fade-up' data-aos-anchor-placement='top-center' data-aos-delay='100'>
            <Image src="/images/p2.jpg" alt='img' width={800} height={650} className='rounded-lg shadow-lg' />
            <h1 className='mt-4 text-xl sm:text-2xl font-semibold text-white'>
                Portfolio Website for Creatives
            </h1>
            <h1 className='pt-2 font-medium text-white/80'>Branding and Motion</h1>
        </div>
        {/* Project 3 */}
        <div data-aos='fade-up' data-aos-anchor-placement='top-center' data-aos-delay='200'>
            <Image src="/images/p3.jpg" alt='img' width={800} height={650} className='rounded-lg shadow-lg' />
            <h1 className='mt-4 text-xl sm:text-2xl font-semibold text-white'>
                SAAS Dashboard Development
            </h1>
            <h1 className='pt-2 font-medium text-white/80'>Apps, UI/UX</h1>
        </div>
        {/* Project 4 */}
        <div data-aos='fade-up' data-aos-anchor-placement='top-center' data-aos-delay='300'>
            <Image src="/images/p4.jpg" alt='img' width={800} height={650} className='rounded-lg shadow-lg' />
            <h1 className='mt-4 text-xl sm:text-2xl font-semibold text-white'>
                Brand Identity for Startups
            </h1>
            <h1 className='pt-2 font-medium text-white/80'>Branding, UI/UX</h1>
        </div>
      </div>
    </div>
  )
}

export default Project
