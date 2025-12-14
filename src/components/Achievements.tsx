import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import type React from 'react'
import {
  TrophyIcon,
  CodeBracketIcon,
  DocumentTextIcon,
  AcademicCapIcon,
} from '@heroicons/react/24/outline'
import GeometricBackground from './GeometricBackground'

interface Achievement {
  icon: React.ElementType
  title: string
  description: string
  count?: string
}

const achievements: Achievement[] = [
  {
    icon: TrophyIcon,
    title: 'Achievements',
    description:
      'Multiple awards and recognitions in technology and software development excellence',
    count: '10+',
  },
  {
    icon: CodeBracketIcon,
    title: 'Projects Delivered',
    description:
      'Successfully completed and deployed production-ready applications across various domains',
    count: '25+',
  },
  {
    icon: DocumentTextIcon,
    title: 'Certifications',
    description:
      'Professional certifications in cutting-edge technologies and development practices',
    count: '8+',
  },
  {
    icon: AcademicCapIcon,
    title: 'Years Experience',
    description:
      'Continuous learning and professional growth in software engineering and development',
    count: '3+',
  },
]

const Achievements = () => {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref as React.RefObject<Element>, {
    once: true,
    amount: 0.2,
  })

  return (
    <section
      id="achievements"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-theme-secondary relative overflow-hidden"
      ref={ref}
    >
      {/* Geometric Background */}
      <GeometricBackground variant="minimal" intensity="low" color="purple" />
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-theme-primary neon-text">
            Key <span className="text-gradient">Highlights</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent-primary to-accent-hover mx-auto mb-4 shadow-lg shadow-accent-primary/50"></div>
          <p className="text-theme-secondary text-lg max-w-2xl mx-auto">
            A showcase of milestones and accomplishments throughout my journey
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {achievements.map((achievement, index) => {
            const IconComponent = achievement.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }
                }
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{
                  scale: 1.08,
                  y: -15,
                  rotateY: 5,
                  transition: { type: 'spring', stiffness: 300, damping: 20 },
                }}
                className="bg-theme-tertiary border-2 border-theme-primary rounded-2xl p-6 text-center hover:shadow-2xl hover:shadow-accent-primary/20 transition-all duration-300 cursor-pointer group relative overflow-hidden card-3d"
              >
                {/* Geometric corner decorations */}
                <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-accent-primary/20 rounded-tr-2xl" />
                <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-cyan-500/20 rounded-bl-2xl" />

                {/* Animated background gradient */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-accent-primary/5 via-transparent to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  animate={{
                    backgroundPosition: ['0% 0%', '100% 100%'],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    repeatType: 'reverse',
                  }}
                />

                {/* Floating particles */}
                {[...Array(2)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-accent-primary rounded-full"
                    style={{
                      top: `${30 + i * 40}%`,
                      left: `${20 + i * 60}%`,
                    }}
                    animate={{
                      y: [-5, 5, -5],
                      opacity: [0.3, 0.8, 0.3],
                    }}
                    transition={{
                      duration: 2 + i,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                ))}

                <div className="relative z-10">
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.2 }}
                    transition={{ duration: 0.6 }}
                    className="inline-flex items-center justify-center w-20 h-20 mb-4 rounded-full bg-gradient-to-br from-accent-primary to-cyan-500 relative"
                  >
                    {/* Pulsing glow */}
                    <motion.div
                      className="absolute inset-0 rounded-full blur-xl"
                      style={{
                        background: 'rgba(167, 139, 250, 0.4)',
                      }}
                      animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.5, 0.8, 0.5],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    />
                    
                    <IconComponent className="w-10 h-10 text-white relative z-10" />

                    {/* Rotating ring */}
                    <motion.div
                      className="absolute inset-0 rounded-full border border-white/30"
                      animate={{
                        rotate: 360,
                        scale: [1, 1.1, 1],
                      }}
                      transition={{
                        rotate: {
                          duration: 3,
                          repeat: Infinity,
                          ease: 'linear',
                        },
                        scale: {
                          duration: 2,
                          repeat: Infinity,
                        },
                      }}
                    />
                  </motion.div>

                  {achievement.count && (
                    <motion.div
                      className="text-5xl font-bold mb-3 relative"
                      initial={{ scale: 0 }}
                      animate={isInView ? { scale: 1 } : { scale: 0 }}
                      transition={{ delay: index * 0.1 + 0.3, type: 'spring' }}
                    >
                      <span className="bg-gradient-to-r from-accent-primary to-cyan-500 bg-clip-text text-transparent">
                        {achievement.count}
                      </span>
                      
                      {/* Animated underline */}
                      <motion.div
                        className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 h-0.5 bg-gradient-to-r from-accent-primary to-cyan-500"
                        initial={{ width: 0 }}
                        animate={isInView ? { width: '60%' } : { width: 0 }}
                        transition={{ delay: index * 0.1 + 0.5, duration: 0.8 }}
                      />
                    </motion.div>
                  )}

                  <h3 className="text-xl font-bold mb-3 text-theme-primary group-hover:text-accent-primary transition-colors duration-300">
                    {achievement.title}
                  </h3>
                  <p className="text-theme-secondary text-sm leading-relaxed">
                    {achievement.description}
                  </p>
                </div>

                {/* Corner accent dots */}
                <motion.div
                  className="absolute top-3 left-3 w-2 h-2 bg-accent-primary rounded-full"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.5, 1, 0.5],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.2,
                  }}
                />
                <motion.div
                  className="absolute bottom-3 right-3 w-2 h-2 bg-cyan-500 rounded-full"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.5, 1, 0.5],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.2 + 0.5,
                  }}
                />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Achievements

