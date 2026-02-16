'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

const examples = [
  {
    src: '/images/LM-PBP-Instagram.png',
    title: 'Instagram Campaign',
    category: 'Social Media',
  },
  {
    src: '/images/LM-PBP-SoMe.jpg',
    title: 'Social Media Ads',
    category: 'Social Media',
  },
  {
    src: '/images/LM-PBP-OOH.jpg',
    title: 'Out of Home',
    category: 'Outdoor',
  },
  {
    src: '/images/LM-PBP-LaptopMockup.png',
    title: 'Website Mockup',
    category: 'Digital',
  },
  {
    src: '/images/LM-PBP-T-Shirt.jpg',
    title: 'Branded T-Shirt',
    category: 'Merchandise',
  },
  {
    src: '/images/LM-PBP-ToteBag2.jpg',
    title: 'Branded Tote Bag',
    category: 'Merchandise',
  },
  {
    src: '/images/LM-PBP-Coffe.jpg',
    title: 'Branded Coffee Cup',
    category: 'Merchandise',
  },
]

export default function CommunicationExamples() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  const handlePrev = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? examples.length - 1 : selectedImage - 1)
    }
  }

  const handleNext = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === examples.length - 1 ? 0 : selectedImage + 1)
    }
  }

  return (
    <section id="examples" className="section-padding bg-lm-beige">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif mb-6">
            Communication Examples
          </h2>
          <p className="text-lg text-lm-grey max-w-3xl mx-auto">
            See how our People Brand comes to life across different channels and touchpoints.
          </p>
        </motion.div>

        {/* Gallery */}
        <div className="flex flex-col gap-8">
          {examples.map((example, index) => (
            <motion.div
              key={example.src}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="cursor-pointer"
              onClick={() => setSelectedImage(index)}
            >
              <Image
                src={example.src}
                alt={example.title}
                width={1200}
                height={800}
                className="w-full h-auto"
              />
            </motion.div>
          ))}
        </div>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedImage !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
              onClick={() => setSelectedImage(null)}
            >
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  setSelectedImage(null)
                }}
                className="absolute top-6 right-6 text-white hover:text-lm-green-light transition-colors"
              >
                <X size={32} />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation()
                  handlePrev()
                }}
                className="absolute left-6 text-white hover:text-lm-green-light transition-colors"
              >
                <ChevronLeft size={48} />
              </button>

              <motion.div
                key={selectedImage}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="relative max-w-4xl max-h-[80vh] w-full h-full"
                onClick={(e) => e.stopPropagation()}
              >
                <Image
                  src={examples[selectedImage].src}
                  alt={examples[selectedImage].title}
                  fill
                  className="object-contain"
                />
              </motion.div>

              <button
                onClick={(e) => {
                  e.stopPropagation()
                  handleNext()
                }}
                className="absolute right-6 text-white hover:text-lm-green-light transition-colors"
              >
                <ChevronRight size={48} />
              </button>

              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center">
                <p className="text-white text-lg font-medium">
                  {examples[selectedImage].title}
                </p>
                <p className="text-white/60 text-sm">
                  {selectedImage + 1} / {examples.length}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
