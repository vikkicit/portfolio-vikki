'use client'

import { motion } from 'framer-motion'

export function ResearchInterests() {
  const interests = [
    'Computer Vision',
    'Deep Learning',
    'Generative AI',
    'Large Language Models',
    'Medical Image Analysis',
    'Retrieval-Augmented Generation',
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section
      id="research-interests"
      className="min-h-screen flex items-center justify-center py-20 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold gradient-text mb-4">
              Research Interests
            </h2>
            <motion.div
              className="w-24 h-1 mx-auto bg-gradient-to-r from-accent-blue to-accent-purple rounded-full"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            />
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="glass-dark p-8 md:p-12 rounded-3xl"
          >
            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              I focus on building robust AI solutions across research-driven domains,
              with an emphasis on realistic deployment, model evaluation, and
              domain-specific improvements.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {interests.map((interest, index) => (
                <motion.div
                  key={interest}
                  variants={itemVariants}
                  className="glass-darker p-5 rounded-2xl border border-white/10"
                >
                  <p className="text-xl font-semibold text-white">{interest}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
