import type { Metadata } from 'next'
import { Inter, Orbitron } from 'next/font/google'
import './globals.css'
import SmoothScroll from '@/components/SmoothScroll'
import CustomCursor from '@/components/CustomCursor'
import NoiseTexture from '@/components/NoiseTexture'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const orbitron = Orbitron({ 
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'F1 Cinematic Experience | Formula 1 Inspired Website',
    template: '%s | F1 Cinematic Experience',
  },
  description: 'Experience the future of motorsport. A futuristic, immersive cinematic website inspired by Formula 1, featuring cutting-edge design, smooth animations, and premium user experience.',
  keywords: [
    'Formula 1',
    'F1',
    'Motorsport',
    'Racing',
    'Cinematic Website',
    'Web Design',
    'Interactive Experience',
    'GSAP Animation',
    'Three.js',
    'Premium Design',
  ],
  authors: [{ name: 'F1 Cinema' }],
  creator: 'F1 Cinema',
  publisher: 'F1 Cinema',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://f1cinema.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'F1 Cinematic Experience',
    title: 'F1 Cinematic Experience | Formula 1 Inspired Website',
    description: 'Experience the future of motorsport. A futuristic, immersive cinematic website inspired by Formula 1.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'F1 Cinematic Experience',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'F1 Cinematic Experience | Formula 1 Inspired Website',
    description: 'Experience the future of motorsport. A futuristic, immersive cinematic website.',
    images: ['/og-image.jpg'],
    creator: '@f1cinema',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: process.env.GOOGLE_VERIFICATION,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#0A0A0A" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
      </head>
      <body className={`${inter.variable} ${orbitron.variable} font-sans antialiased`}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-f1-accent focus:text-f1-dark focus:rounded-lg focus:font-bold"
        >
          Skip to main content
        </a>
        <NoiseTexture />
        <CustomCursor />
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  )
}
