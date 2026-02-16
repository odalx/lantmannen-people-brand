'use client'

import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'

const copyBlocks = [
  {
    headline: 'From field to fork',
    body: "Your work matters. At Lantmännen, you're part of something that makes a real difference - sustainable food from seed to table.",
    context: 'Hero messaging',
  },
  {
    headline: 'Grow with purpose',
    body: 'Join a company where your career growth is connected to something bigger. We invest in your development because we believe in growing together.',
    context: 'Career pages',
  },
  {
    headline: 'Innovation rooted in tradition',
    body: "With 100+ years of agricultural expertise and a constant drive to innovate, we're shaping the future of sustainable farming.",
    context: 'About us',
  },
  {
    headline: 'Stronger together',
    body: 'As a farmer-owned cooperative, we think differently. Long-term over short-term. Collaboration over competition. Shared success over individual gain.',
    context: 'Values messaging',
  },
]

export default function CopyExamples() {
  return (
    <section className="section-padding bg-white">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif mb-6">
            Key Messages
          </h2>
          <p className="text-lg text-lm-grey max-w-3xl mx-auto">
            Core messaging that brings our People Brand to life across all communications.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {copyBlocks.map((block, index) => (
            <motion.div
              key={block.headline}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-lm-beige rounded-2xl p-8 relative overflow-hidden"
            >
              <Quote className="absolute top-4 right-4 w-12 h-12 text-lm-green/10" />
              <p className="text-xs uppercase tracking-widest text-lm-green mb-3">
                {block.context}
              </p>
              <h3 className="text-2xl font-serif text-lm-green-dark mb-4">
                {block.headline}
              </h3>
              <p className="text-lm-grey leading-relaxed">{block.body}</p>
            </motion.div>
          ))}
        </div>

        {/* Tagline Feature */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 gradient-green rounded-2xl p-12 text-center"
        >
          <p className="text-white/70 text-sm uppercase tracking-widest mb-4">
            Our Tagline
          </p>
          <h3 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white ">
            "Make it matter"
          </h3>
          <p className="text-white/80 mt-6 max-w-2xl mx-auto">
            A call to action and a promise. Because at Lantmännen, what you do matters.
            Your ideas matter. Your growth matters. Your contribution matters.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
