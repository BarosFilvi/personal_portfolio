'use client'

import { Container, ISourceOptions, MoveDirection, OutMode } from '@tsparticles/engine';
import Particles, { initParticlesEngine } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';
import React, { useEffect, useMemo, useState } from 'react'

// npm install @tsparticles/react @tsparticles/engine @tsparticles/slim

export default function ParticleBackground() {
    const [init, setInit] = useState(false);

    useEffect(() => {
        initParticlesEngine(async (engine) => {
            await loadSlim(engine);
        }).then(() => {
            setInit(true);
        })
    }, [])

    const particleLoaded = async (container ?: Container) : Promise<void> => {
        console.log(container);
    }

    const options: ISourceOptions = useMemo(() => ({
        background: {
            // transparent for overlay use
            color: {value : "transparent"}
        },
        fullScreen: {
            enable: true,
        },
        fpsLimit: 60,
        interactivity: {
            events: {
                onClick: {enable: true, mode: "push"},
                onHover: {enable: true, mode: "repulse"},
            },
            modes: {
                push: {quantity: 4},
                repulse: {distance: 100, duration: 0.4}
            },
        },
        particles: {
            color: {value: "#5680E9"},
            links: {
                color: {value: "#5680E9"},
                distance: 150,
                enable: true,
                opacity: 0.4,
                width: 1
            },
            move: {
                direction: MoveDirection.none,
                enable: true,
                outModes: {default: OutMode.out},
                speed: 2
            },
            number: {
                density: {enable: true, area: 800},
                value: 100
            },
            opacity: {value : 0.5},
            shape: {type: "circle"},
            size: {value : {min: 1, max: 4}}
        },
        detectRetina: true,
    }), [])

    if (!init) return null;

  return (
    <Particles 
        id='tsparticles'
        particlesLoaded={particleLoaded}
        options={options}
        className='absolute inset-0'
    />
  )
}
