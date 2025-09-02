import React from 'react'
import BlogCard from './BlogCard'

const Blog = () => {
  return (
    <div className='pt-16 pb-16'>
      <h1 className='text-center text-2xl md:text-3xl xl:text-4xl font-bold text-white'>
        Latest Blog<span className='text-violet-300'><br />Posts</span>  
      </h1>
      <div className="w-[70%] mx-auto grid grid-cols-1 xl:grid-cols-3 xl:gap-4 gap-10 items-center mt-16">
        <div
          data-aos='fade-right'
          data-aos-anchor-placement='top-center'
          data-aos-delay='0'
        >
            <BlogCard image="/images/b1.jpg" title="Learn how to build an amazing portfolio website using nextjs" date='January 1, 2025'/>
        </div>
        <div
          data-aos='fade-right'
          data-aos-anchor-placement='top-center'
          data-aos-delay='100'
        >
            <BlogCard image="/images/b2.jpg" title="Learn how to build an amazing blog website using nextjs" date='February 13, 2025'/>
        </div>
        <div
          data-aos='fade-right'
          data-aos-anchor-placement='top-center'
          data-aos-delay='200'
        >
            <BlogCard image="/images/b3.jpg" title="Learn how to build an amazing social media website using nextjs" date='March 21, 2025'/>
        </div>
      </div>
    </div>
  )
}

export default Blog
