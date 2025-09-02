'use client'

import React from 'react'
import { SiJavascript, SiNodedotjs, SiReact, SiNextdotjs, SiTailwindcss, SiTypescript } from 'react-icons/si'
import Tilt from 'react-parallax-tilt'

const skillsData = [
    {
        name: "JavaScript",
        icon: <SiJavascript />,
        percentage: 90
    },
    {
        name: "Node.js",
        icon: <SiNodedotjs />,
        percentage: 79
    },
    {
        name: "React",
        icon: <SiReact />,
        percentage: 85
    },
    {
        name: "Next.js",
        icon: <SiNextdotjs />,
        percentage: 90
    },
    {
        name: "Tailwind CSS",
        icon: <SiTailwindcss />,
        percentage: 87
    },
    {
        name: "TypeScript",
        icon: <SiTypescript />,
        percentage: 80
    }
]

const Skills = () => {
  return (
    <div className='text-white pt-16 pb-16'>
      <h1 className='text-center text-2xl md:text-3xl xl:text-4xl font-bold text-white'>
        My main <span className='text-violet-300'>skills</span>
      </h1>
      <div className="flex flex-wrap justify-center gap-6 mt-16">
        {skillsData.map((skill, i) => {
            return <Tilt key={skill.name} scale={1.5} transitionSpeed={400}>
                <div 
                  className="bg-[#14134145] text-center w-40 h-48 rounded-3xl flex flex-col items-center justify-center shadow-lg transition hover:scale-105"
                  data-aos='flip-right' 
                  data-aos-anchor-placement='top-center' 
                  data-aos-delay={i * 100}
                >
                    <div className='text-5xl mb-4 text-gray-300'>{skill.icon}</div>
                    <p className='text-2xl font-semibold'>{skill.name}</p>
                    <p className='text-cyan-400 mt-1'>{skill.percentage}%</p>
                </div>
            </Tilt>
        })}
      </div>
    </div>
  )
}

export default Skills
