'use client'
import React from 'react'
import Hero from './Hero/Hero'
import Services from './Services/Services'
import Resume from './Resume/Resume'
import Project from './Projects/Project'
import Skills from './Skills/Skills'
import ClientPreview from './ClientPreview/ClientPreview'
import Blog from './Blog/Blog'
import Contact from './Contact/Contact'
import AOSInit from '../Helper/AOSInit'


const Home = () => {

  return (
    <div className='overflow-hidden'>
      <AOSInit />
      <Hero />
      <Services />
      <Resume />
      <Project />
      <Skills />
      <ClientPreview />
      <Blog />
      <Contact />
    </div>
  )
}

export default Home
