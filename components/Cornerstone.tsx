'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Users, Compass, Lightbulb, Check } from 'lucide-react'

interface CornerstoneProps {
  id: string
  title: string
  tagline: string
  description: string
  proofPoints: string[]
  quote: {
    text: string
    author: string
  }
  image: string
  icon: 'users' | 'compass' | 'lightbulb'
  reverse?: boolean
}

const icons = {
  users: Users,
  compass: Compass,
  lightbulb: Lightbulb,
}

export default function Cornerstone({
  id,
  title,
  tagline,
  description,
  proofPoints,
  quote,
  image,
  icon,
  reverse = false,
}: CornerstoneProps) {
  const Icon = icons[icon]

  return (
    <section id={id} className="section-padding bg-white">
      <div className="container-max">
        <div
          className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
            reverse ? 'lg:flex-row-reverse' : ''
          }`}
        >
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: reverse ? 30 : -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className={reverse ? 'lg:order-2' : ''}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-lm-green rounded-full flex items-center justify-center">
                <Icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-lm-grey uppercase tracking-wider">
                  Cornerstone
                </p>
                <h2 className="text-3xl md:text-4xl font-serif text-lm-green-dark">
                  {title}
                </h2>
              </div>
            </div>

            <p className="text-xl text-lm-green  mb-4">{tagline}</p>

            <p className="text-lm-grey leading-relaxed mb-8">{description}</p>

            {/* Proof Points */}
            <div className="space-y-3 mb-8">
              {proofPoints.map((point, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <div className="w-5 h-5 rounded-full bg-lm-green-light/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-lm-green" />
                  </div>
                  <span className="text-lm-grey">{point}</span>
                </motion.div>
              ))}
            </div>

            {/* Quote */}
            <div className="bg-lm-beige rounded-xl p-6">
              <p className="text-lm-grey  mb-2">"{quote.text}"</p>
              <p className="text-sm text-lm-green-dark">— {quote.author}</p>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: reverse ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className={`relative ${reverse ? 'lg:order-1' : ''}`}
          >
            <div className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <Image src={image} alt={title} fill className="object-cover" />
            </div>
            <div
              className={`absolute -bottom-6 ${
                reverse ? '-right-6' : '-left-6'
              } w-32 h-32 bg-lm-green-light rounded-xl -z-10`}
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
