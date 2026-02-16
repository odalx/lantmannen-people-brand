'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Users, Leaf, Globe, Target } from 'lucide-react'

const stats = [
  { icon: Users, value: '10,000+', label: 'Employees' },
  { icon: Globe, value: '20+', label: 'Countries' },
  { icon: Leaf, value: '100+', label: 'Years of History' },
  { icon: Target, value: '#1', label: 'Nordic Agricultural Cooperative' },
]

export default function AboutLantmannen() {
  return (
    <section id="about" className="relative">
      {/* Background Image Section */}
      <div className="relative h-[50vh] min-h-[400px]">
        <Image
          src="/images/Early season_Original.jpg"
          alt="Agricultural landscape"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-black/60" />
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif text-white text-center px-6"
          >
            About Lantmännen
          </motion.h2>
        </div>
      </div>

      {/* Content Section */}
      <div className="section-padding bg-lm-beige">
        <div className="container-max">
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <stat.icon className="w-8 h-8 mx-auto mb-3 text-lm-green" />
                <p className="text-3xl md:text-4xl font-serif text-lm-green-dark mb-1">
                  {stat.value}
                </p>
                <p className="text-sm text-lm-grey">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          {/* Description */}
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-2xl font-serif mb-4 text-lm-green-dark">
                Our Purpose
              </h3>
              <p className="text-lm-grey leading-relaxed">
                Lantmännen is a farmer-owned agricultural cooperative and Northern Europe's
                leader in agriculture, machinery, bioenergy, and food products. We are owned
                by 18,000 Swedish farmers and have operations around the world.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="text-2xl font-serif mb-4 text-lm-green-dark">
                Our Vision
              </h3>
              <p className="text-lm-grey leading-relaxed">
                We lead the transformation towards a sustainable and profitable agriculture
                - from field to fork. Together with our owner-farmers, we take responsibility
                for sustainable food production for generations to come.
              </p>
            </motion.div>
          </div>

          {/* Values Preview */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-16 text-center"
          >
            <h3 className="text-2xl font-serif mb-6 text-lm-green-dark">
              Our Values
            </h3>
            <div className="flex flex-wrap justify-center gap-8">
              {['Openness', 'Drive', 'Responsibility'].map((value, index) => (
                <span
                  key={value}
                  className="text-3xl md:text-4xl lg:text-5xl font-serif"
                >
                  {value}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
