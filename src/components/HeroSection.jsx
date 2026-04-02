import React, { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import heroImage from '../assets/hero-gallery/family.jpg'

export default function HeroSection() {
  const container = useRef()

  useGSAP(() => {
    // Elegant text entrance
    gsap.from('.hero-reveal', {
      y: 60,
      opacity: 0,
      stagger: 1.15,
      duration: 3,
      ease: "power4.inOut"
    })
  }, { scope: container })

  return (
    <section ref={container} className="relative w-full h-screen bg-[#EBE7DF] overflow-hidden flex items-center justify-center">
      
      {/* Background Texture */}
      <div 
        className="absolute inset-0 z-0 opacity-40"
        style={{
          backgroundImage: `url('https://www.transparenttextures.com/patterns/natural-paper.png')`,
          backgroundColor: '#EBE7DF'
        }}
      />

      {/* Hero Content */}
      
      <div className="hero-content relative z-10 flex flex-col items-center text-center px-4">
      
        <span className="hero-reveal uppercase tracking-[0.5em] text-zinc-400 text-[10px] mb-8">
          The Celebration of Two Souls
        </span>

        <h1 className="hero-reveal flex flex-col md:flex-row items-center gap-4 md:gap-10 text-[#2C2C2C] font-serif text-6xl md:text-[11rem] leading-[0.8] mb-12 select-none">
          <span>Antonio</span>
          <span className="italic font-light text-[#B3967A] text-4xl md:text-[9rem]">&</span>
          <span>Danielle</span>
        </h1>

        <div className="hero-reveal flex flex-col items-center">
          <p className="text-[#2C2C2C] font-light text-xl md:text-3xl tracking-[0.4em] uppercase">
            08 . 12 . 26
          </p>
        </div>
      </div>

      {/* Minimalist Framing */}
      <div className="absolute top-10 left-10 right-10 bottom-10 border border-[#B3967A]/10 pointer-events-none" />
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <div className="w-[1px] h-12 bg-[#B3967A]" />
        <span className="uppercase tracking-widest text-[8px] text-[#B3967A]">Scroll</span>
      </div>
    </section>
  )
}