'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Heart, Briefcase } from 'lucide-react'

export default function CulturePromise() {
  return (
    <section id="culture" className="relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/DSC02963.jpg"
          alt="Team collaboration"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent" />
      </div>

      <div className="relative section-padding">
        <div className="container-max">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-sm uppercase tracking-widest mb-4 text-lm-green-light">
                Culture Promise
              </p>

              <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white mb-8">
                Business in mind
                <span className="block text-lm-green-light">&</span>
                People at heart
              </h2>

              <p className="text-xl text-white/90 leading-relaxed mb-8">
                Our culture balances ambition with empathy. We drive for results while
                caring deeply about the people who make them possible. This is not
                either/or - it's both, always.
              </p>

              <div className="grid sm:grid-cols-2 gap-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20"
                >
                  <Briefcase className="w-8 h-8 text-lm-green-light mb-4" />
                  <h3 className="text-xl font-serif text-white mb-2">
                    Business in Mind
                  </h3>
                  <p className="text-white/70">
                    We are commercially minded, results-oriented, and always looking
                    to create value for our owners and stakeholders.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20"
                >
                  <Heart className="w-8 h-8 text-lm-green-light mb-4" />
                  <h3 className="text-xl font-serif text-white mb-2">
                    People at Heart
                  </h3>
                  <p className="text-white/70">
                    We genuinely care about each other. We support, develop, and
                    celebrate our colleagues as whole people.
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
