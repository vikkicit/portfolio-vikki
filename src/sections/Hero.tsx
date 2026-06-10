'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { SocialLinks } from '@/src/components/SocialLinks'

export function Hero() {
  const roles = [
    'Machine Learning Engineer',
    'Generative AI Developer',
    'Computer Vision Researcher',
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden"
    >
      <motion.div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div variants={itemVariants}>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 gradient-text">
              Vigneshwaran N L
            </h1>

            <div className="flex flex-col gap-2 mb-8 text-lg md:text-xl text-gray-300">
              {roles.map((role) => (
                <span key={role} className="font-medium">
                  {role}
                </span>
              ))}
            </div>

            <p className="text-gray-400 text-lg mb-8 max-w-xl leading-relaxed">
              Building intelligent systems through Artificial Intelligence, Deep
              Learning, Computer Vision, and Large Language Models.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
              {[
                '550+ LeetCode Problems Solved',
                'Research Intern',
                'Hackathon Finalist',
                'State & National Athlete',
              ].map((item) => (
                <div
                  key={item}
                  className="glass-dark rounded-3xl p-5 border border-accent-purple/10"
                >
                  <p className="text-sm uppercase tracking-[0.2em] text-accent-purple mb-2">
                    {item.split(' ')[item.split(' ').length - 1]}
                  </p>
                  <p className="text-white font-semibold">{item}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-accent-blue to-accent-purple rounded-lg text-white font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 text-center"
              >
                Get In Touch
              </motion.a>
              <motion.a
                href="https://github.com/vikkicit"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 glass rounded-lg text-white font-semibold hover:bg-dark-secondary/80 transition-all duration-300 text-center"
              >
                View GitHub
              </motion.a>
            </div>

            <motion.div className="mt-10" variants={itemVariants}>
              <SocialLinks />
            </motion.div>
          </motion.div>

          <motion.div variants={itemVariants} className="flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.75 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="relative w-80 h-80 md:w-96 md:h-96"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-accent-blue via-accent-purple to-accent-cyan rounded-full opacity-75 blur-3xl"
                animate={{
                  scale: [1, 1.05, 1],
                  opacity: [0.5, 0.8, 0.5],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />

              <motion.div
                className="relative w-full h-full rounded-full overflow-hidden border-2 border-accent-purple/30 glass-dark p-2"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <div className="relative w-full h-full rounded-full overflow-hidden">
                  <Image
                    src="/profile.jpeg"
                    alt="Vigneshwaran N L"
                    fill
                    className="object-cover"
                    priority
                    quality={100}
                  />
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
