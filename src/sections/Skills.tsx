'use client'

import { motion } from 'framer-motion'

export function Skills() {
  const skillCategories = [
    {
      category: 'Programming Languages',
      skills: ['Python', 'C++', 'SQL', 'JavaScript/TypeScript'],
    },
    {
      category: 'Machine Learning',
      skills: ['Classification', 'Regression', 'Clustering', 'Feature Engineering', 'Model Optimization'],
    },
    {
      category: 'Deep Learning',
      skills: ['CNN', 'ANN', 'RNN', 'Transformers', 'EfficientNet', 'ResNet'],
    },
    {
      category: 'Frameworks & Libraries',
      skills: ['TensorFlow', 'PyTorch', 'Scikit-Learn', 'OpenCV', 'Pandas', 'NumPy'],
    },
    {
      category: 'Generative AI & LLMs',
      skills: ['LLMs', 'RAG', 'LangChain', 'LlamaIndex', 'FAISS', 'ChromaDB', 'Ollama'],
    },
    {
      category: 'Tools & Platforms',
      skills: ['Git/GitHub', 'VS Code', 'Jupyter', 'Docker', 'React', 'Django', 'Firebase'],
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
      id="skills"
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
              Skills & Expertise
            </h2>
            <motion.div
              className="w-24 h-1 mx-auto bg-gradient-to-r from-accent-blue to-accent-purple rounded-full"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            />
          </motion.div>

          {/* Skills Grid */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={containerVariants}
          >
            {skillCategories.map((category, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ duration: 0.3 }}
                className="glass-dark p-8 rounded-xl hover:border-accent-purple/50 transition-all duration-300"
              >
                <h3 className="text-xl font-bold text-accent-purple mb-4">
                  {category.category}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.span
                      key={skillIndex}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: skillIndex * 0.05 }}
                      className="px-4 py-2 bg-gradient-to-r from-accent-blue/20 to-accent-purple/20 border border-accent-purple/30 rounded-lg text-sm text-gray-300 hover:border-accent-purple/60 transition-colors duration-300"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Core Competencies */}
          <motion.div
            variants={itemVariants}
            className="mt-16 glass-dark p-8 rounded-xl"
          >
            <h3 className="text-2xl font-bold text-accent-blue mb-6">
              Core Competencies
            </h3>
            <div className="space-y-4">
              {[
                'End-to-end ML/DL model development and deployment',
                'Computer Vision and image processing applications',
                'Large Language Models and Retrieval-Augmented Generation',
                'Data analysis, visualization, and statistical modeling',
                'Research paper implementation and reproducibility',
                'Full-stack AI solutions with web integration',
              ].map((competency, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <div className="w-3 h-3 rounded-full bg-gradient-to-r from-accent-blue to-accent-purple" />
                  <p className="text-gray-300">{competency}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
