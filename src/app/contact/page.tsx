import React from 'react'
import { Meteors } from "@/components/ui/meteors"

 
function page() {
  return (
     <section className="min-h-screen flex flex-col justify-center items-center bg-[#0B0F1A] text-white px-4 py-20 relative overflow-hidden">
      {/* Background Lines or Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none"></div>
      <div className="text-center relative z-10 max-w-2xl">
        <h1 className="text-8xl font-extrabold mb-4">Contact Us</h1>
        <p className="text-gray-400 mb-10">
          We're here to help with any questions about our courses, programs, or
          events. Reach out and let us know how we can assist you in your
          musical journey.
        </p>

        <form
    
          className="flex flex-col gap-5 w-full bg-transparent"
        >
          <input
            type="email"
            name="email"
            placeholder="Your email address"
           
            className="w-full bg-[#10141F] border border-gray-700 text-gray-300 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-400"
          />

          <textarea
            name="message"
            placeholder="Your message"
        
            rows={5}
            className="w-full bg-[#10141F] border border-gray-700 text-gray-300 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-400"
          ></textarea>

          <button
            type="submit"
            className="bg-teal-400 text-black font-semibold py-3 rounded-xl hover:bg-teal-300 transition-all duration-200"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  )
}

export default page
