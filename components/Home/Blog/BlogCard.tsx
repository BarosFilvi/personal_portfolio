import Image from 'next/image'
import React from 'react'

type blogCardProps = {
    image: string,
    title: string,
    date: string
}

const BlogCard = ({ image, title, date }: blogCardProps) => {
  return (
    <div>
      <Image src={image} alt="blog" width={500} height={500} className="object-cover" />
      <p className="mt-4 text-base font-medium text-gray-500 sm:text-lg">
        {date}
      </p>
      <h1 className="mt-4 text-lg sm:text-xl font-bold text-white hover:text-violet-400 hover:underline cursor-pointer
      transition-all duration-300">
        {title}
      </h1>
      <div className="mt-4 flex gap-2 items-center">
        <p className="px-4 py-1.5 bg-violet-950 text-white text-sm sm:text-base font-bold rounded-full">
            React
        </p>
        <p className="px-4 py-1.5 bg-violet-950 text-white text-sm sm:text-base font-bold rounded-full">
            Next JS
        </p>
        <p className="px-4 py-1.5 bg-violet-950 text-white text-sm sm:text-base font-bold rounded-full">
            Taiwind CSS
        </p>
      </div>
    </div>
  )
}

export default BlogCard
