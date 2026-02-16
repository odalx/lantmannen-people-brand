'use client'

import { motion } from 'framer-motion'
import { Heart, Users, Compass, Lightbulb } from 'lucide-react'

const cornerstones = [
  {
    icon: Users,
    title: 'Stronger Together',
    description: 'Collaborative spirit and cooperative DNA',
    color: 'bg-lm-green',
  },
  {
    icon: Compass,
    title: 'More to Explore',
    description: 'Career development and growth opportunities',
    color: 'bg-lm-green-dark',
  },
  {
    icon: Lightbulb,
    title: 'Break New Ground',
    description: 'Innovation and sustainability leadership',
    color: 'bg-lm-green-light',
  },
]

export default function Overview() {
  return (
    <section id="overview" className="section-padding bg-white">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif mb-6">
            People Brand Framework
          </h2>
          <p className="text-lg text-lm-grey max-w-3xl mx-auto">
            Our People Brand is built on a clear promise supported by three cornerstones,
            our culture promise, and our core values.
          </p>
        </motion.div>

        {/* Framework Diagram */}
        <div className="max-w-4xl mx-auto">
          {/* People Brand Promise */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative mb-8"
          >
            <div className="gradient-green text-white rounded-2xl p-8 text-center shadow-xl">
              <p className="text-sm uppercase tracking-wider mb-2 opacity-80">
                People Brand Promise
              </p>
              <h3 className="text-3xl md:text-4xl font-serif ">
                "Make it matter"
              </h3>
            </div>
          </motion.div>

          {/* Connecting Lines */}
          <div className="flex justify-center mb-4">
            <div className="w-px h-8 bg-lm-green" />
          </div>

          {/* Cornerstones */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {cornerstones.map((cornerstone, index) => (
              <motion.div
                key={cornerstone.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white border-2 border-lm-green rounded-xl p-6 text-center hover:shadow-lg transition-shadow"
              >
                <div
                  className={`w-14 h-14 ${cornerstone.color} rounded-full flex items-center justify-center mx-auto mb-4`}
                >
                  <cornerstone.icon className="w-7 h-7 text-white" />
                </div>
                <h4 className="text-lg font-serif text-lm-green-dark mb-2">
                  {cornerstone.title}
                </h4>
                <p className="text-sm text-lm-grey">{cornerstone.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Connecting Lines */}
          <div className="flex justify-center mb-4">
            <div className="w-px h-8 bg-lm-green" />
          </div>

          {/* Culture Promise */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-8"
          >
            <div className="bg-lm-beige rounded-2xl p-8 text-center border border-lm-green/20">
              <p className="text-sm uppercase tracking-wider mb-2 text-lm-grey">
                Culture Promise
              </p>
              <h3 className="text-2xl md:text-3xl font-serif text-lm-green-dark">
                Business in mind & People at heart
              </h3>
            </div>
          </motion.div>

          {/* Connecting Lines */}
          <div className="flex justify-center mb-4">
            <div className="w-px h-8 bg-lm-green" />
          </div>

          {/* Values */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex justify-center gap-4 flex-wrap"
          >
            <p className="text-sm uppercase tracking-wider text-lm-grey w-full text-center mb-2">
              Our Values
            </p>
            {['Openness', 'Drive', 'Responsibility'].map((value) => (
              <span
                key={value}
                className="px-6 py-2 bg-lm-green/10 text-lm-green-dark rounded-full font-medium"
              >
                {value}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
