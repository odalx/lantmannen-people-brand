'use client'

import { motion } from 'framer-motion'
import { Mail, MapPin, Phone, ExternalLink } from 'lucide-react'

export default function Contact() {
  return (
    <section id="contact" className="section-padding bg-lm-grey text-white">
      <div className="container-max">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif mb-6">
              Get in Touch
            </h2>
            <p className="text-white/80 leading-relaxed mb-8">
              Want to learn more about career opportunities at Lantmännen?
              We'd love to hear from you.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-lm-green rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-white/60 text-sm">Email</p>
                  <a
                    href="mailto:careers@lantmannen.com"
                    className="text-white hover:text-lm-green-light transition-colors"
                  >
                    careers@lantmannen.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-lm-green rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-white/60 text-sm">Address</p>
                  <p className="text-white">
                    Lantmännen
                    <br />
                    S:t Göransgatan 160A
                    <br />
                    Box 30192, SE-104 25 Stockholm
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-lm-green rounded-full flex items-center justify-center flex-shrink-0">
                  <ExternalLink className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-white/60 text-sm">Career Portal</p>
                  <a
                    href="https://lantmannen.com/careers"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-lm-green-light transition-colors"
                  >
                    lantmannen.com/careers
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10"
          >
            <h3 className="text-2xl font-serif mb-6">Send us a message</h3>
            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white/60 text-sm mb-2">
                    First Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-lm-green transition-colors"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label className="block text-white/60 text-sm mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-lm-green transition-colors"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div>
                <label className="block text-white/60 text-sm mb-2">Email</label>
                <input
                  type="email"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-lm-green transition-colors"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="block text-white/60 text-sm mb-2">Message</label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-lm-green transition-colors resize-none"
                  placeholder="Tell us about yourself..."
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-lm-green hover:bg-lm-green-dark text-white font-medium rounded-lg transition-colors"
              >
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
