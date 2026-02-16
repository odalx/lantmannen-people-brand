'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const careerPaths = [
  {
    title: 'Cross Division',
    description: 'Move between different business areas and divisions',
    image: '/images/Career paths - Cross division.jpg',
  },
  {
    title: 'Cross Function',
    description: 'Explore different roles and functions within the organization',
    image: '/images/Career paths - cross function.jpg',
  },
  {
    title: 'Markets & Cultures',
    description: 'Work across different markets and experience diverse cultures',
    image: '/images/Career paths - markets and cultures.jpg',
  },
  {
    title: 'Management vs Expert',
    description: 'Choose your path - leadership track or expert track',
    image: '/images/Career paths - mgmt vs expert.jpg',
  },
  {
    title: 'Leave & Return',
    description: 'Alumni who return bring valuable external perspectives',
    image: '/images/Career paths - leave and return.jpg',
  },
]

export default function CareerPaths() {
  return (
    <div className="py-16 md:py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h3 className="text-2xl md:text-3xl font-serif mb-4">Career Development</h3>
        <p className="text-lm-grey max-w-2xl mx-auto">
          At Lantmännen, there's always more to explore. We offer diverse career paths
          that let you grow in the direction that suits you.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {careerPaths.map((path, index) => (
          <motion.div
            key={path.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <div className="relative aspect-[3/2] overflow-hidden">
              <Image
                src={path.image}
                alt={path.title}
                fill
                className="object-cover"
              />
            </div>
            <div className="pt-4">
              <h4 className="text-xl font-serif text-lm-green-dark mb-2">{path.title}</h4>
              <p className="text-lm-grey text-sm">{path.description}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Call to Action */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="mt-12 text-center"
      >
        <p className="text-lg text-lm-grey mb-6">
          Ready to explore what's possible?
        </p>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 px-8 py-4 bg-lm-green hover:bg-lm-green-dark text-white font-medium rounded-full transition-colors"
        >
          Start Your Journey
        </a>
      </motion.div>
    </div>
  )
}
