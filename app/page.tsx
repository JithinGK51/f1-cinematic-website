'use client'

import { useEffect, useRef, Suspense, lazy } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import dynamic from 'next/dynamic'

// Lazy load components for code splitting
const LoadingScreen = lazy(() => import('@/components/LoadingScreen'))
const Navigation = lazy(() => import('@/components/Navigation'))
const Hero = lazy(() => import('@/components/Hero'))
const AboutSection = lazy(() => import('@/components/AboutSection'))
const TimelineSection = lazy(() => import('@/components/TimelineSection'))
const GallerySection = lazy(() => import('@/components/GallerySection'))
const StatsSection = lazy(() => import('@/components/StatsSection'))
const ContactSection = lazy(() => import('@/components/ContactSection'))
const Footer = lazy(() => import('@/components/Footer'))
const SectionTransition = lazy(() => import('@/components/SectionTransition'))
const ThreeBackground = dynamic(() => import('@/components/ThreeBackground'), {
  ssr: false,
  loading: () => <div className="fixed inset-0 -z-10 bg-f1-dark" />,
})

gsap.registerPlugin(ScrollTrigger)

export default function Home() {
  const mainRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Parallax effect for sections
    const sections = document.querySelectorAll('.section-parallax')
    sections.forEach((section) => {
      gsap.to(section, {
        y: -50,
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      })
    })

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
    }
  }, [])

  return (
    <main ref={mainRef} className="relative min-h-screen" role="main">
      <ThreeBackground />
      <Suspense fallback={null}>
        <LoadingScreen />
      </Suspense>
      <Suspense fallback={null}>
        <Navigation />
      </Suspense>
      {/* Hero Section - Full Screen */}
      <Suspense fallback={<div className="min-h-screen bg-f1-dark" />}>
        <Hero />
      </Suspense>

      {/* About / Story Section */}
      <Suspense fallback={<div className="min-h-screen bg-f1-dark" />}>
        <AboutSection />
      </Suspense>

      {/* Experience / Timeline Section - Horizontal Scroll */}
      <Suspense fallback={<div className="min-h-screen bg-f1-gray" />}>
        <TimelineSection />
      </Suspense>

      {/* Media / Gallery Section - Parallax Images */}
      <Suspense fallback={<div className="min-h-screen bg-f1-dark" />}>
        <GallerySection />
      </Suspense>

      {/* Tech / Stats Section - Animated Counters */}
      <Suspense fallback={<div className="min-h-screen bg-f1-gray" />}>
        <SectionTransition id="stats" className="min-h-screen">
          <StatsSection />
        </SectionTransition>
      </Suspense>

      {/* Contact / CTA Section */}
      <Suspense fallback={<div className="min-h-screen bg-f1-dark" />}>
        <ContactSection />
      </Suspense>

      {/* Footer - Immersive Reveal */}
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </main>
  )
}
