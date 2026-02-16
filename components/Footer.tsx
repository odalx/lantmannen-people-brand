'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Linkedin, Instagram, Youtube, Facebook } from 'lucide-react'

const socialLinks = [
  { icon: Linkedin, href: 'https://linkedin.com/company/lantmannen', label: 'LinkedIn' },
  { icon: Instagram, href: 'https://instagram.com/lantmannen', label: 'Instagram' },
  { icon: Facebook, href: 'https://facebook.com/lantmannen', label: 'Facebook' },
  { icon: Youtube, href: 'https://youtube.com/lantmannen', label: 'YouTube' },
]

const footerLinks = [
  { label: 'About Us', href: '#about' },
  { label: 'Careers', href: '#contact' },
  { label: 'Values', href: '#appendix' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  return (
    <footer className="bg-lm-black text-white">
      <div className="container-max section-padding">
        <div className="grid md:grid-cols-4 gap-12 md:gap-8 mb-12">
          {/* Logo & Description */}
          <div className="md:col-span-2">
            <Image
              src="/images/LM_KONCERN_RGB_NEG.svg"
              alt="Lantmännen"
              width={180}
              height={50}
              className="h-12 w-auto mb-6"
            />
            <p className="text-white/60 leading-relaxed max-w-md">
              Lantmännen is a farmer-owned agricultural cooperative and Northern Europe's
              leader in agriculture, machinery, bioenergy, and food products.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-lm-green-light transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-serif text-lg mb-4">Follow Us</h4>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-lm-green transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/40 text-sm">
              © {new Date().getFullYear()} Lantmännen. All rights reserved.
            </p>
            <p className="text-white/40 text-sm ">
              "Make it matter"
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
