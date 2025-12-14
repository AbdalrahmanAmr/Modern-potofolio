import { useRef } from 'react'
import type React from 'react'
import { useSkillsData } from '../hooks/usePortfolioData'
import LoadingSpinner from './LoadingSpinner'
import ErrorDisplay from './ErrorDisplay'
import { motion, useInView } from 'framer-motion'
import GeometricBackground from './GeometricBackground'

const Skills = () => {
  const { data, isLoading, error } = useSkillsData()
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref as React.RefObject<Element>, { once: true, amount: 0.2 })

  if (isLoading) {
    return (
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-theme-tertiary relative">
        <GeometricBackground variant="hexagons" intensity="low" color="cyan" />
        <LoadingSpinner />
      </section>
    )
  }
  if (error) {
    console.error('Skills error:', error)
    return <ErrorDisplay error={error as Error} message="Failed to load skills data" />
  }
  if (!data) {
    return (
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-theme-tertiary relative">
        <GeometricBackground variant="hexagons" intensity="low" color="cyan" />
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-theme-secondary">No data available.</p>
        </div>
      </section>
    )
  }

  return (
    <section
      id="skills"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-theme-tertiary relative overflow-hidden"
      ref={ref}
    >
      {/* Geometric Background */}
      <GeometricBackground variant="hexagons" intensity="medium" color="mixed" />
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-theme-primary neon-text">
            My <span className="text-gradient">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent-primary to-accent-hover mx-auto mb-4 shadow-lg shadow-accent-primary/50"></div>
          <p className="text-theme-secondary text-lg max-w-2xl mx-auto">
            Mastering cutting-edge technologies to build exceptional solutions
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {data.categories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              whileHover={{ scale: 1.05, y: -10, rotateY: 5 }}
              className="bg-theme-secondary rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border border-theme-primary relative overflow-hidden group card-3d"
            >
              {/* Geometric corner decorations */}
              <div className="absolute top-0 right-0 w-24 h-24 border-t-2 border-r-2 border-accent-primary/20 rounded-tr-2xl" />
              <div className="absolute bottom-0 left-0 w-24 h-24 border-b-2 border-l-2 border-cyan-500/20 rounded-bl-2xl" />
              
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

              {/* Hexagon icon background */}
              <motion.div
                className="absolute top-4 right-4 w-16 h-16 opacity-10"
                animate={{
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              >
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <polygon
                    points="50 1 95 25 95 75 50 99 5 75 5 25"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className={index % 2 === 0 ? 'text-accent-primary' : 'text-cyan-500'}
                  />
                </svg>
              </motion.div>

              {/* Floating particles */}
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-accent-primary rounded-full"
                  style={{
                    top: `${20 + i * 30}%`,
                    left: `${10 + i * 20}%`,
                  }}
                  animate={{
                    y: [-10, 10, -10],
                    opacity: [0.3, 1, 0.3],
                  }}
                  transition={{
                    duration: 3 + i,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
              ))}

              <h3 className="text-2xl font-bold mb-6 relative z-10">
                <span className={`bg-gradient-to-r ${
                  index % 3 === 0
                    ? 'from-accent-primary to-accent-hover'
                    : index % 3 === 1
                    ? 'from-cyan-500 to-accent-primary'
                    : 'from-accent-hover to-cyan-500'
                } bg-clip-text text-transparent`}>
                  {category.title}
                </span>
              </h3>
              
              <div className="space-y-4 relative z-10">
                {category.skills.map((skill, skillIndex) => {
                  const width = 85 + Math.random() * 10
                  return (
                    <motion.div
                      key={skillIndex}
                      initial={{ opacity: 0 }}
                      animate={isInView ? { opacity: 1 } : { opacity: 1 }}
                      transition={{ delay: index * 0.2 + skillIndex * 0.1 }}
                      className="group/skill"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-theme-primary font-medium text-sm">
                          {skill}
                        </span>
                        <motion.span
                          className="text-xs text-accent-primary font-bold opacity-0 group-hover/skill:opacity-100 transition-opacity"
                          initial={{ opacity: 0 }}
                          animate={isInView ? { opacity: 0 } : { opacity: 0 }}
                        >
                          {Math.round(width)}%
                        </motion.span>
                      </div>
                      <div className="relative h-2 bg-theme-tertiary rounded-full overflow-hidden border border-theme-primary">
                        <motion.div
                          className={`h-full bg-gradient-to-r ${
                            category.color === 'elite'
                              ? 'from-accent-primary via-accent-hover to-cyan-500'
                              : 'from-cyan-500 via-accent-primary to-accent-hover'
                          } rounded-full relative`}
                          initial={{ width: 0 }}
                          animate={isInView ? { width: `${width}%` } : { width: `${width}%` }}
                          transition={{ delay: index * 0.2 + skillIndex * 0.1 + 0.3, duration: 1, ease: 'easeOut' }}
                        >
                          {/* Animated shimmer effect */}
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                            animate={{
                              x: ['-100%', '200%'],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              repeatDelay: 1,
                              ease: 'linear',
                            }}
                          />
                          
                          {/* Glowing end cap */}
                          <motion.div
                            className="absolute right-0 top-0 w-1 h-full bg-white"
                            animate={{
                              boxShadow: [
                                '0 0 5px rgba(255, 255, 255, 0.5)',
                                '0 0 15px rgba(255, 255, 255, 1)',
                                '0 0 5px rgba(255, 255, 255, 0.5)',
                              ],
                            }}
                            transition={{
                              duration: 1.5,
                              repeat: Infinity,
                              ease: 'easeInOut',
                            }}
                          />
                        </motion.div>
                      </div>
                    </motion.div>
                  )
                })}
              </div>

              {/* Scanline effect */}
              <motion.div
                className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-primary to-transparent opacity-50"
                animate={{
                  y: ['0%', '100%'],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'linear',
                  delay: index * 0.5,
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
