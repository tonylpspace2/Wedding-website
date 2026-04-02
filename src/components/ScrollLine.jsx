import React, { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger);

export default function ScrollLine() {
  const lineRef = useRef();
  const svgRef = useRef();

  useGSAP(() => {
    // The "Drawing" animation
    gsap.fromTo(lineRef.current, 
      { strokeDasharray: "1000", strokeDashoffset: "1000" },
      {
        strokeDashoffset: "0",
        scrollTrigger: {
          trigger: "body", // Animates based on the total page scroll
          start: "top top",
          end: "bottom bottom",
          scrub: 0.5,
        },
        ease: "none"
      }
    );
  })

  return (
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[2px] h-full z-20 pointer-events-none">
      <svg ref={svgRef} className="w-full h-full">
        <line 
          ref={lineRef}
          x1="50%" y1="0" 
          x2="50%" y2="100%" 
          stroke="#B3967A" 
          strokeWidth="1" 
          strokeOpacity="0.4"
          strokeDasharray="1000"
        />
      </svg>
    </div>
  )
}