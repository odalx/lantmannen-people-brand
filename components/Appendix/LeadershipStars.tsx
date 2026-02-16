'use client'

import { motion } from 'framer-motion'
import { Star, Users, TrendingUp, Target, Heart, Sparkles } from 'lucide-react'

const stars = [
  {
    icon: Users,
    title: 'Lead by Example',
    description: 'Walk the talk and demonstrate the behaviors you expect from others.',
  },
  {
    icon: TrendingUp,
    title: 'Develop People',
    description: 'Invest in the growth and development of your team members.',
  },
  {
    icon: Target,
    title: 'Drive Results',
    description: 'Set clear goals and hold yourself and others accountable.',
  },
  {
    icon: Heart,
    title: 'Care for People',
    description: 'Show genuine care and create a safe, inclusive environment.',
  },
  {
    icon: Sparkles,
    title: 'Embrace Change',
    description: 'Lead transformation and help others adapt to change.',
  },
]

export default function LeadershipStars() {
  return (
    <div className="py-16 md:py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <div className="flex items-center justify-center gap-3 mb-4">
          <Star className="w-8 h-8 text-lm-green-light fill-lm-green-light" />
          <h3 className="text-2xl md:text-3xl font-serif">Leadership Guiding Stars</h3>
          <Star className="w-8 h-8 text-lm-green-light fill-lm-green-light" />
        </div>
        <p className="text-lm-grey max-w-2xl mx-auto">
          The principles that guide our leaders in creating an environment where people thrive.
        </p>
      </motion.div>

      {/* Stars Grid */}
      <div className="relative">
        {/* Center Star */}
        <div className="flex justify-center mb-8">
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-24 h-24 gradient-green rounded-full flex items-center justify-center shadow-xl"
          >
            <Star className="w-12 h-12 text-white fill-white" />
          </motion.div>
        </div>

        {/* Stars around */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {stars.map((star, index) => (
            <motion.div
              key={star.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white border border-lm-green/20 rounded-xl p-6 text-center hover:shadow-lg hover:border-lm-green/40 transition-all"
            >
              <div className="w-12 h-12 bg-lm-green/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <star.icon className="w-6 h-6 text-lm-green" />
              </div>
              <h4 className="font-serif text-lm-green-dark mb-2">{star.title}</h4>
              <p className="text-sm text-lm-grey">{star.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
