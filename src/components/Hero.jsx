import React from 'react'

const Hero = () => {
  return (
    <section className="w-full pt-16 md:pt-20 bg-zinc-950 overflow-hidden mb-0 pb-0">
      <div className="w-full leading-none">
        <div className="hidden md:block w-full">
          <img src="Pc2.jpg" alt="Banner" className="w-full h-auto block" />
        </div>
        <div className="md:hidden block w-full">
          <img src="Mb.jpg" alt="Banner Mobile" className="w-full h-auto block" />
        </div>
      </div>
    </section>
  )
}

export default Hero