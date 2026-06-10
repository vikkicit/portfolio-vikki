'use client'

import { motion } from 'framer-motion'

export function Certifications() {
  const certifications = [
    {
      title: 'Deep Learning',
      issuer: 'Great Learning',
      date: '2025',
      description: 'Foundations and practical applications of deep neural networks.',
      icon: '🧠',
    },
    {
      title: 'LangChain & LLM Applications',
      issuer: 'LangChain',
      date: '2026',
      description: 'Building LLM-powered applications using LangChain workflows.',
      icon: '⛓️',
    },
    {
      title: 'Generative AI',
      issuer: 'GeeksforGeeks',
      date: '2026',
      description: 'Generative AI concepts, models, and practical implementations.',
      icon: '🤖',
    },
    {
      title: 'Retrieval-Augmented Generation (RAG)',
      issuer: 'GeeksforGeeks',
      date: '2026',
      description: 'RAG pipelines, semantic search, and knowledge-grounded generation.',
      icon: '🔍',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section
      id="certifications"
      className="min-h-screen flex items-center justify-center py-20 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {/* Section Title */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold gradient-text mb-4">
              Certifications
            </h2>
            <motion.div
              className="w-24 h-1 mx-auto bg-gradient-to-r from-accent-blue to-accent-purple rounded-full"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            />
          </motion.div>

          {/* Certifications List */}
          <div className="space-y-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{
                  scale: 1.02,
                  boxShadow: '0 0 30px rgba(168, 85, 247, 0.3)',
                }}
                transition={{ duration: 0.3 }}
                className="glass-dark p-8 rounded-xl hover:border-accent-purple/50 transition-all duration-300"
              >
                <div className="flex items-start gap-6">
                  {/* Icon */}
                  <motion.div
                    className="text-5xl"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                  >
                    {cert.icon}
                  </motion.div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {cert.title}
                    </h3>
                    <p className="text-accent-purple font-semibold mb-2">
                      {cert.issuer}
                    </p>
                    <p className="text-gray-300 mb-2">{cert.description}</p>
                    <motion.p
                      className="text-gray-400 text-sm inline-block px-4 py-1 bg-accent-blue/10 rounded-lg border border-accent-blue/30"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 }}
                    >
                      {cert.date}
                    </motion.p>
                  </div>

                  {/* Checkmark */}
                  <motion.div
                    className="text-3xl text-accent-purple"
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                  >
                    ✓
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Certification Badge */}
          <motion.div
            variants={itemVariants}
            className="mt-16 glass-dark p-8 rounded-xl text-center"
          >
            <h3 className="text-2xl font-bold text-white mb-4">
              Verified Credentials
            </h3>
            <p className="text-gray-300 mb-6">
              All certifications are verified and up-to-date. Continuous learning
              is core to my professional development.
            </p>
            <motion.div
              className="flex justify-center gap-4 flex-wrap"
              variants={containerVariants}
            >
              {['Advanced', 'Verified', 'Current', 'Industry Recognized'].map(
                (badge, index) => (
                  <motion.span
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="px-4 py-2 bg-gradient-to-r from-accent-blue to-accent-purple rounded-lg text-white text-sm font-semibold"
                  >
                    {badge}
                  </motion.span>
                )
              )}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
