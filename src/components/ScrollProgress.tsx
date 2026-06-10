'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight
      const scrolled = window.scrollY
      const percentage = (scrolled / totalHeight) * 100
      setProgress(percentage)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.div
      className="fixed top-0 left-0 h-1 bg-gradient-to-r from-accent-blue via-accent-purple to-accent-cyan z-50"
      style={{ width: `${progress}%` }}
      transition={{ duration: 0.2 }}
    />
  )
}
