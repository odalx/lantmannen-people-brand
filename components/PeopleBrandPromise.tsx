'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const quotes = [
  {
    text: "I see the direct impact of my work every day - from the farmers I support to the food on people's tables.",
    author: 'Agricultural Advisor',
  },
  {
    text: "At Lantmännen, we don't just talk about sustainability - we live it in everything we do.",
    author: 'Sustainability Manager',
  },
  {
    text: 'Being part of a cooperative means we think long-term, not just about the next quarter.',
    author: 'Business Developer',
  },
]

export default function PeopleBrandPromise() {
  return (
    <section id="promise" className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 gradient-green opacity-95" />
      <div className="absolute inset-0">
        <Image
          src="/images/Vallskörd (9)_Original.jpg"
          alt="Harvest"
          fill
          className="object-cover opacity-20"
        />
      </div>

      <div className="relative section-padding">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Main Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-white"
            >
              <p className="text-sm uppercase tracking-widest mb-4 text-white/70">
                Our Promise
              </p>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif mb-6 ">
                "Make it matter"
              </h2>
              <p className="text-xl leading-relaxed mb-8 text-white/90">
                At Lantmännen, your work matters. You contribute to something bigger
                than yourself - sustainable food production from field to fork. Every
                role, every decision, every day makes a real difference.
              </p>
              <p className="text-lg leading-relaxed text-white/80">
                We believe that meaningful work creates engaged employees. That's why
                we ensure everyone understands how their contribution connects to our
                greater purpose. Here, you don't just do a job - you make an impact.
              </p>
            </motion.div>

            {/* Quotes */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              {quotes.map((quote, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20"
                >
                  <p className="text-white/90  mb-3">"{quote.text}"</p>
                  <p className="text-white/60 text-sm">— {quote.author}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
