import Image from 'next/image'
import React from 'react'

type clientPreviewCardProps = {
    name: string,
    image: string,
    role: string
}

const ClientPreviewCard = ({ name, image, role }: clientPreviewCardProps) => {
  return (
    <div className='m-2'>
      <Image src={image} alt={name} width={80} height={80} className='rounded-full'/>
      <p className='mt-6 text-base text-gray-200 font-medium'>
        &quot;Lorem ipsum dolor sit amet consectetur, adipisicing elit. Dolores deserunt soluta ad similique quod, fugit voluptatem, placeat molestias, exercitationem esse maiores dolorem quae eveniet aliquam!&quot;
      </p>
      <h2 className='mt-6 text-2xl font-bold text-violet-300'>{name}</h2>
      <p className='mt-1 text-white'>{role}</p>
    </div>
  )
}

export default ClientPreviewCard
