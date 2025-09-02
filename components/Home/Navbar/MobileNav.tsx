import { NavLinks } from '@/constant/constant'
import Link from 'next/link'
import React from 'react'
import { IoMdCloseCircleOutline } from 'react-icons/io'

type mobileNavProps = {
  showNav: boolean
  closeNav: () => void
}

const MobileNav = ({ showNav, closeNav }: mobileNavProps) => {

  const openNav = showNav ? "translate-x-0" : "translate-x-[100%]"
  console.log(openNav);

  return (
    <div>
      {/* overlay */}
      <div className={`fixed inset-0 ${openNav} transform transition-all right-0 duration-500 z-[100002] bg-black
      opacity-70 w-full h-screen`}></div>
      {/* Nav links */}
      <div className={`text-white ${openNav} fixed justify-center flex flex-col h-full transform transition-all duration-500
        delay-300 w-[80%] sm:w-[60%] bg-purple-900 space-y-6 z-[100050] right-0`}>
          {NavLinks.map((link) => {
            return (
              <Link key={link.id} href={link.url}>
                <p className='text-white w-fit text-xl ml-12 border-b-[1.5px] pb-1 border-white sm:text-[30px]'>{link.label}</p>
              </Link>
            )
          })}
          {/* close icon */}
          <IoMdCloseCircleOutline onClick={closeNav} className='absolute top-[2rem] right-[2rem] sm:w-8 sm:h-8 w-10 h-10 text-white cursor-pointer' />
      </div>
    </div>
  )
}

export default MobileNav
