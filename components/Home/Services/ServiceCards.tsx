import Image from 'next/image'
import React from 'react'

type serviceCardProps = {
    icon: string,
    name: string,
    description: string
}

const ServiceCards = ({icon, name, description}: serviceCardProps) => {
  return (
    <div>
        <Image src={icon} alt='img' width={60} height={60} />
        <h1 className='text-white text-2xl font-bold mt-5 mb-3'>{name}</h1>
        <p className='text-white text-base'>{description}</p>
    </div>
  )
}

export default ServiceCards
