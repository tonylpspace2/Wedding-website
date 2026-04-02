import React, { useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { supabase } from '../SupabaseClient'

gsap.registerPlugin(ScrollTrigger);

export default function NewRegistration() {

  
  //supabase logic
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const handleRSVP = async (e) => {
    e.preventDefault()
    setLoading(true)

    // Grab data from the form
    const formData = new FormData(e.target)
    const name = formData.get('full_name')
    const status = formData.get('attendance') === 'attending'
    const email = formData.get('email')
    const guests = formData.get('number_of_guests')
    const dietary = formData.get('dietary_restrictions')
    const song = formData.get('song_requests')
    const message = formData.get('message')

    const { error } = await supabase
      .from('rsvps') // Matches your table name in Supabase
      .insert([{ full_name: name, attending: status, email: email, number_of_guests: guests, dietary_restrictions: dietary, song_requests: song, message: message }])

    if (error) {
      alert("Error submitting RSVP: " + error.message)
    } else {
      setSubmitted(true)
    }
    setLoading(false)
  }

  // GSAP Scroll Animation
  const container = useRef()
  

  useGSAP(() => {
    gsap.from('.reg-item', {
      scrollTrigger: {
        trigger: container.current,
        start: "top 70%",
        end: "bottom 20%",
        toggleActions: "play reverse play reverse",
      },
      y: 40,
      opacity: 0,
      stagger: 0.2,
      duration: 1,
      ease: "power2.out"
    });
  }, { scope: container })

  return (
    <section ref={container} className="relative w-full min-h-screen bg-[#EBE7DF] py-32 flex items-center justify-center overflow-hidden">
      
      {/* The Anchor Point: Where the line "plugs in" */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-20 bg-[#B3967A]/40" />
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full border border-[#B3967A] bg-[#EBE7DF] z-30" />

      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-24 lg:gap-0 items-start relative z-10">
        
        {/* Left Column: RSVP */}
        <div className="reg-item flex justify-center lg:justify-end lg:pr-20">
          <div className="w-full max-w-md bg-white p-10 md:p-14 shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-[#B3967A]/10">
            <h3 className="font-formal text-4xl text-[#2C2C2C] mb-10 italic">RSVP</h3>
            {!submitted ? (
              <form onSubmit={handleRSVP} className="space-y-8">
                <div className="group">
                  <input name="full_name" type="text" placeholder="Full Name" className="w-full border-b border-zinc-200 py-3 outline-none font-formal bg-transparent focus:border-[#B3967A] transition-colors" required />
                  <input name="email" type="email" placeholder="Email Address" className="w-full border-b border-zinc-200 py-3 outline-none font-formal bg-transparent focus:border-[#B3967A] transition-colors mt-6" required />
                  <input name="number_of_guests" type="text" placeholder="Number of Guests" className="w-full border-b border-zinc-200 py-3 outline-none font-formal bg-transparent focus:border-[#B3967A] transition-colors mt-6" required />
                  <input name="dietary_restrictions" type="text" placeholder="Dietary Restrictions (optional)" className="w-full border-b border-zinc-200 py-3 outline-none font-formal bg-transparent focus:border-[#B3967A] transition-colors mt-6" />
                  <input name="song_requests" type="text" placeholder="Song Request (optional)" className="w-full border-b border-zinc-200 py-3 outline-none font-formal bg-transparent focus:border-[#B3967A] transition-colors mt-6" />
                  <input name="message" type="text" placeholder="Message for the Couple (optional)" className="w-full border-b border-zinc-200 py-3 outline-none font-formal bg-transparent focus:border-[#B3967A] transition-colors mt-6" />
                </div>
                <div className="flex gap-10">
                  <label className="text-[10px] uppercase tracking-widest flex items-center gap-3 cursor-pointer font-formal font-bold">
                    <input type="radio" name="attendance" value="attending" required className="accent-[#B3967A] w-4 h-4"/> Attending
                  </label>
                  <label className="text-[10px] uppercase tracking-widest flex items-center gap-3 cursor-pointer font-formal font-bold">
                    <input type="radio" name="attendance" value="declining" className="accent-[#B3967A] w-4 h-4"/> Declining
                  </label>
                </div>
                <button className="w-full bg-[#2C2C2C] text-white py-5 text-[10px] uppercase tracking-[0.4em] font-bold hover:bg-[#B3967A] transition-all">
                  Submit Response
                </button>
              </form>
            ) : (
              <div className="text-center py-10">
                <p className="font-script text-5xl text-[#B3967A] mb-4">Warmest Thanks</p>
                <p className="font-formal text-xs tracking-widest text-zinc-400 uppercase">See you in Riverdale</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Registry */}
        <div className="reg-item flex justify-center lg:justify-start lg:pl-20 lg:pt-20">
          <div className="max-w-md space-y-12">
            <div className="space-y-4 text-center lg:text-left">
              <span className="text-[#B3967A] font-formal uppercase tracking-[0.4em] text-[10px]">Gift Registry</span>
              <h2 className="font-formal text-7xl md:text-8xl text-[#2C2C2C] leading-[0.8]">
                For the <br/> <span className="font-script text-[#B3967A] lowercase ml-6">Home</span>
              </h2>
            </div>
            
            <div className="flex flex-col gap-4">
              {['Amazon', 'Target', 'Honeyfund'].map(link => (
                <button key={link} className="group flex justify-between items-center px-10 py-6 border border-[#B3967A]/20 text-[10px] uppercase tracking-[0.3em] font-formal bg-white/20 backdrop-blur-md hover:bg-white transition-all">
                  {link} <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                </button>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}