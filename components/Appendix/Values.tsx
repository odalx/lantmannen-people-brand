'use client'

import { motion } from 'framer-motion'
import { Unlock, Zap, Shield } from 'lucide-react'

const values = [
  {
    icon: Unlock,
    title: 'Openness',
    description:
      'We are open-minded and curious. We listen, share knowledge, and welcome different perspectives. Transparency and honesty guide our interactions.',
    behaviors: [
      'Listen actively and seek to understand',
      'Share information openly',
      'Welcome diverse perspectives',
      'Be honest and transparent',
    ],
  },
  {
    icon: Zap,
    title: 'Drive',
    description:
      'We are proactive and results-oriented. We take initiative, challenge the status quo, and continuously strive for improvement.',
    behaviors: [
      'Take initiative and ownership',
      'Challenge the status quo',
      'Focus on results and impact',
      'Continuously improve',
    ],
  },
  {
    icon: Shield,
    title: 'Responsibility',
    description:
      'We act responsibly towards our owners, colleagues, society, and the environment. We keep our promises and think long-term.',
    behaviors: [
      'Keep commitments',
      'Think long-term',
      'Care for environment and society',
      'Act with integrity',
    ],
  },
]

export default function Values() {
  return (
    <div className="py-16 md:py-24 bg-lm-beige rounded-3xl px-8 md:px-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h3 className="text-2xl md:text-3xl font-serif mb-4">Our Values</h3>
        <p className="text-lm-grey max-w-2xl mx-auto">
          The values that define who we are and how we work together.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8">
        {values.map((value, index) => (
          <motion.div
            key={value.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            className="bg-white rounded-2xl p-8 shadow-lg"
          >
            <div className="w-14 h-14 bg-lm-green rounded-xl flex items-center justify-center mb-6">
              <value.icon className="w-7 h-7 text-white" />
            </div>
            <h4 className="text-xl font-serif text-lm-green-dark mb-4">
              {value.title}
            </h4>
            <p className="text-lm-grey text-sm leading-relaxed mb-6">
              {value.description}
            </p>
            <div className="border-t border-gray-100 pt-6">
              <p className="text-xs uppercase tracking-wider text-lm-grey mb-3">
                Key behaviors
              </p>
              <ul className="space-y-2">
                {value.behaviors.map((behavior, i) => (
                  <li
                    key={i}
                    className="text-sm text-lm-grey flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 bg-lm-green-light rounded-full" />
                    {behavior}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
