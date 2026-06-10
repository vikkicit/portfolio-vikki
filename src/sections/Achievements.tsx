'use client'

import { motion } from 'framer-motion'
import { AnimatedCounter } from '@/src/components/AnimatedCounter'

export function Achievements() {
  const achievements = [
    {
      icon: '🏆',
      title: '550+ LeetCode Problems Solved',
      subtitle: 'Practice and Competitive Coding',
      detail: 'Consistent problem-solving across data structures and algorithms.',
      color: 'from-yellow-500',
    },
    {
      icon: '📈',
      title: 'LeetCode Rating: 1900',
      subtitle: 'Strong Competitive Profile',
      detail: 'High rating across algorithmic challenge categories.',
      color: 'from-indigo-500',
    },
    {
      icon: '🌍',
      title: 'Top 6% Globally',
      subtitle: 'Global Performance',
      detail: 'Competitor ranking among active LeetCode users worldwide.',
      color: 'from-cyan-500',
    },
    {
      icon: '🏅',
      title: 'DevForge Hackathon Finalist',
      subtitle: 'AI Innovation',
      detail: 'Recognized for practical AI and systems design.',
      color: 'from-red-500',
    },
    {
      icon: '🚀',
      title: 'Bharatiya Antariksh Hackathon Round 2',
      subtitle: 'Space & AI',
      detail: 'Advanced to the second round with AI-driven solutions.',
      color: 'from-blue-500',
    },
    {
      icon: '🎖️',
      title: '4x State-Level Athlete',
      subtitle: 'Athletic Achievement',
      detail: 'Proven discipline and team leadership in state competitions.',
      color: 'from-purple-500',
    },
    {
      icon: '🏃',
      title: '2x National-Level Athlete',
      subtitle: 'National Representation',
      detail: 'Competitive performance at national events.',
      color: 'from-green-500',
    },
    {
      icon: '🤝',
      title: 'Team Leadership Experience',
      subtitle: 'Collaboration & Execution',
      detail: 'Led teams to deliver AI projects under tight deadlines.',
      color: 'from-pink-500',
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
      id="achievements"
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
              Achievements
            </h2>
            <motion.div
              className="w-24 h-1 mx-auto bg-gradient-to-r from-accent-blue to-accent-purple rounded-full"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            />
          </motion.div>

          {/* Achievements Grid */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={containerVariants}
          >
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -10 }}
                transition={{ duration: 0.3 }}
                className={`glass-dark p-8 rounded-xl text-center hover:border-accent-purple/50 transition-all duration-300 group`}
              >
                {/* Icon */}
                <motion.div
                  className="text-5xl mb-4"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                >
                  {achievement.icon}
                </motion.div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-2">
                  {achievement.title}
                </h3>

                {/* Subtitle */}
                <p className="text-accent-purple font-semibold mb-2">
                  {achievement.subtitle}
                </p>

                {/* Detail */}
                <p className="text-gray-400 text-sm">{achievement.detail}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Additional Stats */}
          <motion.div
            variants={itemVariants}
            className="mt-16 glass-dark p-8 rounded-xl"
          >
            <h3 className="text-2xl font-bold text-white mb-8 text-center">
              Key Metrics
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { label: 'LeetCode Rank', value: 1900 },
                { label: 'Problems Solved', value: 550 },
                { label: 'Global Percentile', value: 6 },
                { label: 'State Medals', value: 4 },
              ].map((metric, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <p className="text-4xl font-bold gradient-text mb-2">
                    {metric.value === 6 ? <><AnimatedCounter target={6} />%</> : <AnimatedCounter target={metric.value} />}
                  </p>
                  <p className="text-gray-400 text-sm">{metric.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
