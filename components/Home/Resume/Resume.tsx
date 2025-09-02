import React from 'react'
import ResumeCards from './ResumeCards'
import { FaCodepen, FaGraduationCap, FaReact } from 'react-icons/fa'
import { BsDatabase } from 'react-icons/bs'
import { MdSchool } from 'react-icons/md'
import { GiNotebook } from 'react-icons/gi'

const Resume = () => {
  return (
    <div className='pt-20 pb-16'>
      <div className='w-[90%] sm:w-[70%] mx-auto grid grid-cols-1 xl:grid-cols-2 gap-10'>
        {/* WORK */}
        <div>
            <h1 className='text-white text-2xl font-bold'>
                My Work
                <span className='text-violet-300'> Experience</span>
            </h1>
            <div className="mt-10" data-aos='zoom-in' data-aos-anchor-placement='top-center'>
                <ResumeCards Icon={FaReact} role="Front-end Developer"/>
                <ResumeCards Icon={BsDatabase} role="Back-end Developer"/>
                <ResumeCards Icon={FaCodepen} role="Full-stack Developer"/>
            </div>
        </div>
        {/* EDUCATION */}
        <div>
            <h1 className='text-white text-2xl font-bold'>
                My Education
                <span className='text-violet-300'> Background</span>
            </h1>
            <div className="mt-10" data-aos='zoom-out' data-aos-anchor-placement='top-center' data-aos-delay='300'>
                <ResumeCards Icon={FaGraduationCap} role="Bachelor of Science in Software Engineering" date='Aug 2020 - Dec 2025'/>
                <ResumeCards Icon={MdSchool} role="Cambridge B1 Certification" date='Feb 2024 - Apr 2024'/>
                <ResumeCards Icon={GiNotebook} role="Agile/Scrum Certification" date='May 2024 - Jun 2024'/>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Resume
