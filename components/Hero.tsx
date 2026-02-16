'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative h-screen flex items-end overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/DSC01326.jpg"
          alt="Lantmännen fields"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent" />
      </div>

      {/* Left-aligned Content */}
      <div className="relative z-10 text-white px-6 md:px-12 lg:px-24 pb-12 md:pb-16 lg:pb-20">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-serif font-bold text-white text-balance leading-[0.95] text-[clamp(4rem,12vw,10rem)]"
        >
          Make it<br />matter
        </motion.h1>
      </div>

    </section>
  )
}
