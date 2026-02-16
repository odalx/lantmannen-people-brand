'use client'

import { motion } from 'framer-motion'

export default function TitleSection() {
  return (
    <section className="py-6 md:py-8 bg-white">
      <div className="container-max px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif mb-3 text-[#1e6e37]">
            People Brand Promise
            <span className="text-[#1e6e37]"> 2026</span>
          </h1>

          <p className="text-base md:text-lg text-lm-grey">
            Our employer brand and promise to current and future employees.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
