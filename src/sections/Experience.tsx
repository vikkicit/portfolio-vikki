'use client'

import { motion } from 'framer-motion'

export function Experience() {
  const experiences = [
    {
      title: 'Artificial Intelligence Intern',
      company: 'Centre of Excellence for Artificial Intelligence',
      location: 'Chennai Institute of Technology',
      period: 'June 2025 – August 2025',
      description: [
        'Completed intensive training in Python, Machine Learning, Deep Learning, and Generative AI.',
        'Built and evaluated ML/DL models on real-world datasets.',
        'Applied feature engineering and preprocessing techniques.',
        'Improved model performance using evaluation metrics.',
      ],
    },
    {
      title: 'Research Project Intern',
      company: 'Taiwan University',
      location: 'Taipei, Taiwan',
      period: '2025',
      description: [
        'Built a hyperspectral image-based deep learning model for GI disease detection.',
        'Leveraged multi-band spectral data for lesion classification.',
        'Trained DenseNet and EfficientNet models using PyTorch.',
        'Applied preprocessing, augmentation, and evaluation techniques.',
      ],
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
      id="experience"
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
              Experience
            </h2>
            <motion.div
              className="w-24 h-1 mx-auto bg-gradient-to-r from-accent-blue to-accent-purple rounded-full"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            />
          </motion.div>

          {/* Experience Timeline */}
          <div className="space-y-8">
            {experiences.map((experience, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="glass-dark p-8 rounded-xl hover:border-accent-purple/50 transition-all duration-300 relative"
              >
                <div className="absolute -left-6 top-8 w-4 h-4 rounded-full bg-gradient-to-r from-accent-blue to-accent-purple" />

                {index < experiences.length - 1 && (
                  <div className="absolute -left-3 top-16 w-0.5 h-32 bg-gradient-to-b from-accent-purple to-transparent" />
                )}

                <div className="flex flex-col md:flex-row md:items-start md:justify-between md:gap-8 mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {experience.title}
                    </h3>
                    <p className="text-accent-purple font-semibold mb-1">
                      {experience.company}
                    </p>
                    <p className="text-gray-400 text-sm">
                      {experience.location}
                    </p>
                  </div>
                  <p className="text-accent-blue font-semibold whitespace-nowrap">
                    {experience.period}
                  </p>
                </div>

                <ul className="space-y-2">
                  {experience.description.map((item, itemIndex) => (
                    <motion.li
                      key={itemIndex}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: itemIndex * 0.1 }}
                      className="flex items-start gap-3 text-gray-300"
                    >
                      <span className="text-accent-purple mt-1">▸</span>
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
