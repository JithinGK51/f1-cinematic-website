'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import SectionTransition from './SectionTransition'

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current?.querySelectorAll('.contact-item') || [], {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.2,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
  }

  return (
    <SectionTransition id="contact" className="min-h-screen py-12 sm:py-20">
      <section
        ref={sectionRef}
        aria-labelledby="contact-heading"
        className="relative min-h-screen flex items-center justify-center overflow-hidden bg-f1-gray"
      >
        <div className="container mx-auto px-4 sm:px-6 py-12 sm:py-20 relative z-10">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Left Side - CTA Content */}
            <motion.div
              className="contact-item space-y-8"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div>
                <span className="text-f1-accent text-sm font-bold tracking-wider uppercase mb-4 block">
                  Get In Touch
                </span>
                <h2 id="contact-heading" className="text-4xl sm:text-5xl md:text-7xl font-display font-bold mb-4 sm:mb-6">
                  <span className="text-gradient">JOIN</span>{' '}
                  <span className="text-white">THE RACE</span>
                </h2>
                <p className="text-base sm:text-lg text-gray-400 leading-relaxed mb-6 sm:mb-8">
                  Ready to experience the future of motorsport? Connect with us and
                  be part of the revolution.
                </p>
              </div>

              {/* Contact Info */}
              <address className="space-y-4 not-italic" aria-label="Contact information">
                {[
                  { label: 'Email', value: 'contact@f1cinema.com' },
                  { label: 'Phone', value: '+1 (555) 123-4567' },
                  { label: 'Location', value: 'Monaco, MC' },
                ].map((info, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center gap-4 glass p-4 rounded-lg"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="w-10 h-10 rounded-full bg-f1-accent/20 flex items-center justify-center border border-f1-accent" aria-hidden="true">
                      <div className="w-2 h-2 bg-f1-accent rounded-full"></div>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase mb-1">{info.label}</p>
                      {info.label === 'Email' ? (
                        <a href={`mailto:${info.value}`} className="text-white font-medium hover:text-f1-accent transition-colors focus:outline-none focus:ring-2 focus:ring-f1-accent rounded">
                          {info.value}
                        </a>
                      ) : info.label === 'Phone' ? (
                        <a href={`tel:${info.value.replace(/\s/g, '')}`} className="text-white font-medium hover:text-f1-accent transition-colors focus:outline-none focus:ring-2 focus:ring-f1-accent rounded">
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-white font-medium">{info.value}</p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </address>
            </motion.div>

            {/* Right Side - Contact Form */}
            <motion.form
              className="contact-item glass p-6 sm:p-8 rounded-lg border border-f1-light-gray"
              onSubmit={handleSubmit}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              aria-label="Contact form"
              noValidate
            >
              <div className="space-y-4 sm:space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm text-gray-400 mb-2">
                    Name <span className="text-f1-accent" aria-label="required">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-f1-dark border border-f1-light-gray rounded-lg text-white focus:border-f1-accent focus:outline-none focus:ring-2 focus:ring-f1-accent transition-colors"
                    required
                    aria-required="true"
                    aria-invalid={formData.name === '' ? 'false' : undefined}
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm text-gray-400 mb-2">
                    Email <span className="text-f1-accent" aria-label="required">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-f1-dark border border-f1-light-gray rounded-lg text-white focus:border-f1-accent focus:outline-none focus:ring-2 focus:ring-f1-accent transition-colors"
                    required
                    aria-required="true"
                    aria-invalid={formData.email === '' ? 'false' : undefined}
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm text-gray-400 mb-2">
                    Message <span className="text-f1-accent" aria-label="required">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={5}
                    className="w-full px-4 py-3 bg-f1-dark border border-f1-light-gray rounded-lg text-white focus:border-f1-accent focus:outline-none focus:ring-2 focus:ring-f1-accent transition-colors resize-none"
                    required
                    aria-required="true"
                    aria-invalid={formData.message === '' ? 'false' : undefined}
                  />
                </div>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button type="submit" size="lg" className="w-full glow-accent" aria-label="Submit contact form">
                    SEND MESSAGE
                  </Button>
                </motion.div>
              </div>
            </motion.form>
          </div>
        </div>
      </section>
    </SectionTransition>
  )
}
