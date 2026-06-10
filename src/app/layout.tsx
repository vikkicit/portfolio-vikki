import type { Metadata } from 'next'
import './globals.css'
import { Navbar } from '@/src/components/Navbar'
import { ParticleBackground } from '@/src/components/ParticleBackground'
import { ScrollProgress } from '@/src/components/ScrollProgress'
import { Footer } from '@/src/components/Footer'

export const metadata: Metadata = {
  title: 'Vigneshwaran N L | ML Engineer & AI Developer',
  description: 'Premium portfolio of Vigneshwaran N L - Machine Learning Engineer, Generative AI Developer, and Computer Vision Researcher. Explore my projects, skills, and achievements.',
  keywords: 'Machine Learning, AI, Computer Vision, Deep Learning, Generative AI, RAG, LLMs',
  authors: [{ name: 'Vigneshwaran N L' }],
  openGraph: {
    type: 'website',
    url: 'https://vigneshwaran.dev',
    title: 'Vigneshwaran N L | ML Engineer & AI Developer',
    description: 'Premium portfolio showcasing AI and ML projects',
    siteName: 'Vigneshwaran Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@vigneshwaran',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='75' font-size='75' fill='%23a855f7'>V</text></svg>" />
      </head>
      <body className="bg-dark-bg text-gray-100">
        <ParticleBackground />
        <ScrollProgress />
        <Navbar />
        <main className="relative z-10">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
