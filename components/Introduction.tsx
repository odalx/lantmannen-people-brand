'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const bulletPoints = [
  'Strengthens our position as an attractive employer',
  'Creates consistency in how we communicate as an employer',
  'Differentiates us in competitive talent markets',
  'Builds pride and engagement among current employees',
  'Attracts talent who share our values and purpose',
]

export default function Introduction() {
  return (
    <section id="intro" className="section-padding bg-white">
      <div className="container-max">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif mb-6">
              Why a People Brand?
            </h2>
            <p className="text-lg text-lm-grey mb-8 leading-relaxed">
              Our People Brand is the promise we make to current and future employees.
              It captures what makes Lantmännen unique as an employer and why talented
              people should choose to join and stay with us.
            </p>
            <ul className="space-y-4">
              {bulletPoints.map((point, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-start"
                >
                  <span className="w-2 h-2 rounded-full bg-lm-green mt-2 mr-4 flex-shrink-0" />
                  <span className="text-lm-grey">{point}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/DSC01506.jpg"
                alt="Lantmännen employee"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-lm-green rounded-xl -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
