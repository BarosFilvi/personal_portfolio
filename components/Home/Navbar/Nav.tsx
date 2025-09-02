"use client"
import { NavLinks } from '@/constant/constant'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import { BiDownload } from 'react-icons/bi'
import { FaCode } from 'react-icons/fa'
import { HiBars3BottomRight } from 'react-icons/hi2'

type navProps = {
  openNav: () => void
}

const Nav = ({ openNav }: navProps) => {
  const [navBg, setNavBg] = useState(false)

  useEffect(() => {
    const handler = () => {
      if (window.scrollY >= 90) setNavBg(true)
      else setNavBg(false)
    }

    window.addEventListener('scroll', handler)

    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <div className={`trasition-all ${navBg ? "bg-[#0f142ed9] shadow-md" : "fixed"} duration-200 h-[12vh] z-[10000] fixed w-full`}>
      <div className="flex items-center h-full justify-between w-[90%] mx-auto">
        {/* LOGO */}
        <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center flex-col">
                <FaCode className='w-5 h-5 text-black'/>
            </div>
            <span className='text-white font-bold text-xl hidden sm:block md:text-2xl'>BAROS</span>
        </div>
        {/* NavLinks */}
        <div className="hidden lg:flex items-center space-x-10">
          {NavLinks.map((link) => {
            return <Link key={link.id} 
                          href={link.url} 
                            className='text-base hover:text-cyan-700 text-white font-medium transition-all duration-200'
                    >
                      <p>{link.label}</p>
            </Link>
          })}
        </div>
        {/* Button */}
        <div className="flex items-center space-x-4">
          {/* CV Button */}
          <button className="px-8 py-3.5 cursor-pointer text-sm rounded-lg bg-purple-600 hover:bg-purple-700
            transition-all duration-300 text-white flex items-center space-x-2">
            <BiDownload className='w-5 h-5'/>
            <span>Download CV</span>
          </button>
          {/* Menu */}
          <HiBars3BottomRight onClick={openNav} className='w-8 h-8 cursor-pointer text-white lg:hidden'/>
        </div>
      </div>
    </div>
  )
}

export default Nav
