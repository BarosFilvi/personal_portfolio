import React from 'react'
import ServiceCards from './ServiceCards'

const Services = () => {
  return (
    <div className='pt-15 pb-15'>
        <h1 className='text-center text-white text-2xl md:text-3xl xl:text-4xl font-bold tracking-wide'>
        Delivering impactful web solutions<br />
        distinctive branding<br />
        <span className='text-violet-300'>and immersive experiences</span>
        </h1>
        <div className="w-[90%] sm:w-[70%] mx-auto grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-10 mt-20 items-center">
            <div data-aos='fade-right' data-aos-anchor-placement='top-center'>
                <ServiceCards icon="/images/s1.png" name="UI/UX" description="Designing intuitive interfaces and seamless user experiences" />
            </div>
            <div data-aos='fade-right' data-aos-anchor-placement='top-center' data-aos-delay='100'>
                <ServiceCards icon="/images/s2.png" name="Web & Mobile App" description="Developing responsive web and mobile applications for all platforms" />
            </div>
            <div data-aos='fade-right' data-aos-anchor-placement='top-center' data-aos-delay='200'>
                <ServiceCards icon="/images/s3.png" name="Design & Creative" description="Creating visually compelling designs and creative solutions" />
            </div>
            <div data-aos='fade-right' data-aos-anchor-placement='top-center' data-aos-delay='300'>
                <ServiceCards icon="/images/s4.png" name="Development" description="Delivering high-quality, efficient, and scalable development solution" />
            </div>
        </div>
    </div>
  )
}

export default Services
