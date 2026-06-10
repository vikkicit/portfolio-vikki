'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

export function Projects() {
  const [activeProject, setActiveProject] = useState(0)

  const projects = [
    {
      title: 'Emotion Detection System',
      description:
        'Real-time emotion detection using OpenCV, MediaPipe, and CNN.',
      technologies: ['OpenCV', 'MediaPipe', 'CNN', 'TensorFlow'],
      highlights: [
        'Real-time emotion detection using webcam input.',
        'Achieved approximately 95% accuracy.',
        'Live webcam inference support.',
        'Optimized preprocessing and model pipeline.',
      ],
      color: 'from-blue-500',
    },
    {
      title: 'Hyperspectral GI Disease Detection',
      description:
        'Medical image classification using DenseNet and EfficientNet.',
      technologies: ['PyTorch', 'DenseNet', 'EfficientNet', 'Image Processing'],
      highlights: [
        'Spectral-spatial feature extraction.',
        'Deep learning-based disease detection.',
        'Hyperspectral image model training and evaluation.',
        'High precision classification workflow.',
      ],
      color: 'from-purple-500',
    },
    {
      title: 'AI Academic & Career Assistant',
      description:
        'Built using RAG, Ollama, FAISS, Streamlit, and LLMs.',
      technologies: ['RAG', 'Ollama', 'FAISS', 'Streamlit', 'LLMs'],
      highlights: [
        'Resume Analyzer and ATS Score Evaluation.',
        'Job Match Analysis and AI Career Roadmap Generation.',
        'Retrieval-Augmented Generation architecture.',
        'Interactive assistant for academic and career guidance.',
      ],
      color: 'from-cyan-500',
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section
      id="projects"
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
              Featured Projects
            </h2>
            <motion.div
              className="w-24 h-1 mx-auto bg-gradient-to-r from-accent-blue to-accent-purple rounded-full"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            />
          </motion.div>

          {/* Projects Carousel */}
          <div className="space-y-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                onClick={() => setActiveProject(index)}
                className={`glass-dark p-8 rounded-xl cursor-pointer transition-all duration-300 ${
                  activeProject === index
                    ? 'border-accent-purple/50 ring-2 ring-accent-purple/30'
                    : 'border-transparent'
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
                  {/* Project Info */}
                  <div className="flex-1">
                    <motion.h3
                      className="text-2xl md:text-3xl font-bold text-white mb-3"
                      layoutId={`title-${index}`}
                    >
                      {project.title}
                    </motion.h3>
                    <p className="text-gray-300 text-lg mb-6">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-3 mb-6">
                      {project.technologies.map((tech, techIndex) => (
                        <motion.span
                          key={techIndex}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: techIndex * 0.05 }}
                          className={`px-4 py-2 bg-gradient-to-r ${project.color}/20 border border-${project.color}/30 rounded-lg text-sm text-gray-300`}
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>

                    {/* Highlights */}
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={
                        activeProject === index
                          ? { opacity: 1, height: 'auto' }
                          : { opacity: 0, height: 0 }
                      }
                      transition={{ duration: 0.3 }}
                      className="space-y-2"
                    >
                      {project.highlights.map((highlight, highlightIndex) => (
                        <motion.div
                          key={highlightIndex}
                          initial={{ opacity: 0, x: -20 }}
                          animate={
                            activeProject === index
                              ? { opacity: 1, x: 0 }
                              : { opacity: 0, x: -20 }
                          }
                          transition={{ delay: highlightIndex * 0.1 }}
                          className="flex items-center gap-3 text-gray-300"
                        >
                          <span className="text-accent-purple">✓</span>
                          <span>{highlight}</span>
                        </motion.div>
                      ))}
                    </motion.div>
                  </div>

                  {/* Visual Indicator */}
                  <motion.div
                    className={`w-full md:w-32 h-32 rounded-lg bg-gradient-to-br ${project.color} to-transparent opacity-20 hidden md:block`}
                    animate={{
                      scale: activeProject === index ? 1.1 : 1,
                    }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Project Counter */}
          <motion.div
            className="flex justify-center gap-4 mt-12"
            variants={itemVariants}
          >
            {projects.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => setActiveProject(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  activeProject === index
                    ? 'bg-gradient-to-r from-accent-blue to-accent-purple w-8'
                    : 'bg-gray-600 hover:bg-gray-500'
                }`}
                whileHover={{ scale: 1.2 }}
              />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
