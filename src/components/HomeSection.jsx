import React, { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import homeImage from '../assets/home.jpg'

gsap.registerPlugin(ScrollTrigger);

export default function HomeSection() {
  const container = useRef()

  useGSAP(() => {
    // Elegant fade-in for the photo and text
    gsap.from('.home-reveal', {
      scrollTrigger: {
        trigger: container.current,
        start: "top 70%",
        end: "bottom 20%",
        toggleActions: "play reverse play reverse",
      },
      y: 30,
      opacity: 0,
      duration: 1.5,
      stagger: 0.4,
      ease: "power3.out"
    })
  }, { scope: container })

  return (
    <section ref={container} className="relative w-full min-h-screen bg-[#EBE7DF] flex flex-col md:flex-row overflow-hidden">
      
      {/* LEFT SIDE: Cinematic Photo */}
      <div className="home-reveal relative w-full md:w-1/2 h-[50vh] md:h-screen p-6 md:p-12">
        <div className="relative w-full h-full overflow-hidden shadow-2xl">
          <img 
            src={homeImage} 
            alt="Antonio and Danielle"
            className="w-full h-full object-cover grayscale-[30%] sepia-[10%] hover:scale-105 transition-transform duration-[3000ms]"
          />
          {/* Subtle Overlay to match parchment theme */}
          <div className="absolute inset-0 bg-[#B3967A]/5 mix-blend-multiply pointer-events-none" />
        </div>
      </div>

      {/* RIGHT SIDE: The Poem */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-8 md:p-20 relative">
        
        {/* Decorative Vertical Divider (Replaces the broken line) */}
        <div className="absolute left-0 top-1/4 bottom-1/4 w-[1px] bg-[#B3967A]/20 hidden md:block" />

        <div className="home-reveal max-w-lg text-center space-y-8">
          <div className="space-y-2">
            <span className="font-formal text-[10px] uppercase tracking-[0.5em] text-[#B3967A]">
              A Promise Kept
            </span>
            <h2 className="font-script text-6xl md:text-8xl text-[#2C2C2C] lowercase">
              for Danielle
            </h2>
          </div>

          {/* THE POEM */}
          <div className="space-y-6 font-formal text-[#2C2C2C]/80 italic text-xl md:text-2xl leading-relaxed">
            <p>In the quiet spaces between our words,</p>
            <p>I found a home I never knew to seek.</p>
            <p>Your laughter is the anchor to my soul,</p>
            <p>The strength that makes the weary spirit speak.</p>
            
            <p className="pt-4">Two paths that crossed beneath a desert sun,</p>
            <p>Now walk as one through every coming year.</p>
            <p>My hand in yours, until the days are done,</p>
            <p>With nothing left to hold but love, my dear.</p>
          </div>

          <div className="pt-8 flex flex-col items-center">
            <div className="w-12 h-[1px] bg-[#B3967A]/40 mb-6" />
            <p className="font-formal text-[11px] uppercase tracking-[0.4em] text-zinc-400">
              August 12 — 2026
            </p>
          </div>
        </div>
      </div>

      {/* Background Texture Overlay */}
      <div className="absolute inset-0 opacity-20 pointer-events-none z-0"
        style={{ backgroundImage: `url('https://www.transparenttextures.com/patterns/natural-paper.png')` }}
      />
    </section>
  )
}