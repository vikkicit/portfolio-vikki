'use client'

import { motion } from 'framer-motion'

export function About() {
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  }

  return (
    <section
      id="about"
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
              About Me
            </h2>
            <motion.div
              className="w-24 h-1 mx-auto bg-gradient-to-r from-accent-blue to-accent-purple rounded-full"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            />
          </motion.div>

          {/* Content */}
          <motion.div
            variants={itemVariants}
            className="glass-dark p-8 md:p-12 rounded-2xl"
          >
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              I am a Machine Learning Engineer and Generative AI Developer with
              hands-on experience building deep learning systems for computer
              vision, medical image analysis, and intelligent assistant tools.
            </p>

            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              I have designed and evaluated models using PyTorch, DenseNet,
              EfficientNet, and CNN architectures, and built retrieval-augmented
              generation solutions for resume analysis and career guidance.
            </p>

            <p className="text-lg text-gray-300 leading-relaxed">
              I focus on measurable outcomes: improving model performance with
              preprocessing and feature engineering, validating with metrics,
              and delivering production-ready AI applications.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
            variants={containerVariants}
          >
            {[
              { label: 'LeetCode Problems', value: '550+' },
              { label: 'LeetCode Rating', value: '1900' },
              { label: 'Projects', value: '4+' },
              { label: 'Certifications', value: '4+' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="glass-dark p-6 rounded-xl text-center hover:scale-105 transition-transform duration-300"
              >
                <h3 className="text-3xl font-bold gradient-text mb-2">
                  {stat.value}
                </h3>
                <p className="text-gray-400 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
