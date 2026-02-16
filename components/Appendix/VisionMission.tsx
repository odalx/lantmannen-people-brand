'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Target, Eye, Heart } from 'lucide-react'

const items = [
  {
    icon: Eye,
    title: 'Vision',
    content:
      'We lead the transformation towards a sustainable and profitable agriculture.',
    color: 'bg-lm-green',
  },
  {
    icon: Target,
    title: 'Mission',
    content:
      'We contribute to the profitability of our owners farms while contributing to a sustainable agriculture.',
    color: 'bg-lm-green-dark',
  },
  {
    icon: Heart,
    title: 'Purpose',
    content:
      'Responsible from Field to Fork - taking responsibility for sustainable food production from seed to table, for generations to come.',
    color: 'bg-lm-green-light',
  },
]

export default function VisionMission() {
  return (
    <div className="py-16 md:py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h3 className="text-2xl md:text-3xl font-serif mb-4">
          Vision, Mission & Purpose
        </h3>
        <p className="text-lm-grey max-w-2xl mx-auto">
          The foundation that guides everything we do at Lantmännen.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8">
        {items.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            className="text-center"
          >
            <div
              className={`w-16 h-16 ${item.color} rounded-full flex items-center justify-center mx-auto mb-6`}
            >
              <item.icon className="w-8 h-8 text-white" />
            </div>
            <h4 className="text-xl font-serif text-lm-green-dark mb-4">
              {item.title}
            </h4>
            <p className="text-lm-grey leading-relaxed">{item.content}</p>
          </motion.div>
        ))}
      </div>

      {/* Image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mt-16 relative h-[300px] md:h-[400px] rounded-2xl overflow-hidden"
      >
        <Image
          src="/images/Field to Fork 2.jpeg_Original.jpeg"
          alt="Field to Fork"
          fill
          className="object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12 text-white">
          <p className="text-4xl md:text-6xl lg:text-7xl font-serif">
            Responsible<br />from Field to Fork
          </p>
        </div>
      </motion.div>
    </div>
  )
}
