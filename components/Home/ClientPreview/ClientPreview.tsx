'use client'

import React from 'react'
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import ClientPreviewCard from './ClientPreviewCard';

const responsive = {
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 3,
    slidesToSlide: 1 // optional, default to 1.
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 2,
    slidesToSlide: 1 // optional, default to 1.
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 1,
    slidesToSlide: 1 // optional, default to 1.
  }
};

const ClientPreview = () => {
  return (
    <div className='pt-16 pb-16'>
        <h1 className='text-center text-2xl md:text-3xl xl:text-4xl font-bold text-white'>
          Positive feedback from<span className='text-violet-300'><br />clients</span>
        </h1>
        <div className="mt-16 w-[70%] mx-auto">
            <Carousel
                showDots={false}
                responsive={responsive}
                infinite={true}
                autoPlay={true}
                autoPlaySpeed={1000}
                >
                <ClientPreviewCard image="/images/c1.png" name="John Cena" role="CEO, Lanscape"/>
                <ClientPreviewCard image="/images/c2.png" name="Jane Smith" role="CTO, TechCorp"/>
                <ClientPreviewCard image="/images/c3.png" name="Mike Johnson" role="Designer, Creatives"/>
                <ClientPreviewCard image="/images/c4.png" name="Emily Davis" role="Manager, BusinessCo"/>
            </Carousel>
        </div>
    </div>
  )
}

export default ClientPreview
