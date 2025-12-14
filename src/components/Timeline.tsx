import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import type React from 'react'
import GeometricBackground from './GeometricBackground'

interface TimelineItem {
  year: string
  title: string
  description: string
}

const defaultTimeline: TimelineItem[] = [
  {
    year: '2024',
    title: 'A Year of Innovation',
    description: 'Continuing to push boundaries in technology, delivering cutting-edge solutions and exploring new frontiers in software development. Focused on creating impactful applications that solve real-world problems.',
  },
  {
    year: '2023',
    title: 'Professional Growth & Expansion',
    description: 'Advanced technical expertise across multiple frameworks and technologies. Led significant projects, mentored junior developers, and contributed to open-source communities.',
  },
  {
    year: '2022',
    title: 'The Journey Begins',
    description: 'Started professional career in software development. Built foundational skills in modern web technologies, collaborated on diverse projects, and established a strong portfolio of work.',
  },
  {
    year: '2021',
    title: 'Education & Foundation',
    description: 'Completed comprehensive education in computer science and software engineering. Participated in hackathons, coding competitions, and built numerous personal projects to hone skills.',
  },
]

const Timeline = () => {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref as React.RefObject<Element>, {
    once: true,
    amount: 0.2,
  })

  return (
    <section
      id="timeline"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-theme-primary relative overflow-hidden"
      ref={ref}
    >
      {/* Geometric Background */}
      <GeometricBackground variant="particles" intensity="medium" color="mixed" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-theme-primary neon-text">
            My <span className="text-gradient">Journey</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent-primary to-accent-hover mx-auto mb-4 shadow-lg shadow-accent-primary/50"></div>
          <p className="text-theme-secondary text-lg max-w-2xl mx-auto">
            A timeline of milestones, achievements, and continuous growth
          </p>
        </motion.div>

        <div className="relative">
          {/* Animated vertical line */}
          <motion.div
            className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 transform md:-translate-x-1/2 overflow-hidden rounded-full"
            style={{
              background: 'linear-gradient(to bottom, rgba(167, 139, 250, 0.3), rgba(6, 182, 212, 0.5), rgba(167, 139, 250, 0.3))',
            }}
          >
            {/* Flowing energy effect */}
            <motion.div
              className="absolute inset-0 w-full"
              style={{
                background: 'linear-gradient(to bottom, transparent, rgba(167, 139, 250, 0.8), transparent)',
                height: '30%',
              }}
              animate={{
                y: ['-100%', '300%'],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
          </motion.div>

          <div className="space-y-16">
            {defaultTimeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={
                  isInView
                    ? { opacity: 1, x: 0 }
                    : { opacity: 0, x: index % 2 === 0 ? -50 : 50 }
                }
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } flex-row`}
              >
                {/* Year badge with geometric design */}
                <motion.div
                  whileHover={{ scale: 1.15, rotate: 10 }}
                  className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 z-20"
                >
                  <div className="relative">
                    {/* Outer rotating ring */}
                    <motion.div
                      className="absolute inset-0 w-20 h-20 -left-2 -top-2"
                      animate={{
                        rotate: 360,
                      }}
                      transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: 'linear',
                      }}
                    >
                      <svg viewBox="0 0 100 100" className="w-full h-full">
                        <polygon
                          points="50 1 95 25 95 75 50 99 5 75 5 25"
                          fill="none"
                          stroke={index % 2 === 0 ? '#a78bfa' : '#06b6d4'}
                          strokeWidth="1"
                          opacity="0.5"
                        />
                      </svg>
                    </motion.div>

                    {/* Pulsing glow */}
                    <motion.div
                      className="absolute inset-0 w-16 h-16 rounded-full blur-xl"
                      style={{
                        background: index % 2 === 0 
                          ? 'rgba(167, 139, 250, 0.4)' 
                          : 'rgba(6, 182, 212, 0.4)',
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

                    {/* Main badge */}
                    <motion.div
                      className="relative w-16 h-16 bg-gradient-to-br from-accent-primary to-accent-hover rounded-full flex items-center justify-center shadow-2xl border-4 border-theme-primary"
                      animate={{
                        boxShadow: [
                          '0 0 20px rgba(167, 139, 250, 0.5)',
                          '0 0 40px rgba(167, 139, 250, 0.8)',
                          '0 0 20px rgba(167, 139, 250, 0.5)',
                        ],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                      }}
                    >
                      <span className="text-white font-bold text-sm relative z-10">
                        {item.year}
                      </span>

                      {/* Inner rotating dots */}
                      {[...Array(4)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="absolute w-1 h-1 bg-white rounded-full"
                          style={{
                            top: '50%',
                            left: '50%',
                          }}
                          animate={{
                            x: Math.cos((i * 90 + index * 45) * Math.PI / 180) * 20,
                            y: Math.sin((i * 90 + index * 45) * Math.PI / 180) * 20,
                            rotate: 360,
                          }}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: 'linear',
                          }}
                        />
                      ))}
                    </motion.div>
                  </div>
                </motion.div>

                {/* Content card with geometric design */}
                <motion.div
                  whileHover={{ scale: 1.03, y: -8, rotateY: 3 }}
                  className={`ml-28 md:ml-0 md:w-5/12 ${
                    index % 2 === 0 ? 'md:mr-auto md:pr-12' : 'md:ml-auto md:pl-12'
                  }`}
                >
                  <div className="bg-theme-secondary border-2 border-theme-primary rounded-2xl p-8 shadow-2xl hover:shadow-[0_0_40px_rgba(167,139,250,0.3)] transition-all duration-300 relative overflow-hidden group card-3d">
                    {/* Geometric corner decorations */}
                    <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-accent-primary/30 rounded-tl-2xl" />
                    <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-cyan-500/30 rounded-br-2xl" />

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
                    {[...Array(3)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-accent-primary rounded-full opacity-50"
                        style={{
                          top: `${20 + i * 30}%`,
                          right: `${10 + i * 10}%`,
                        }}
                        animate={{
                          y: [-10, 10, -10],
                          opacity: [0.3, 0.8, 0.3],
                        }}
                        transition={{
                          duration: 3 + i,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                      />
                    ))}

                    <h3 className="text-2xl font-bold mb-4 relative z-10">
                      <span className={`bg-gradient-to-r ${
                        index % 2 === 0
                          ? 'from-accent-primary to-cyan-500'
                          : 'from-cyan-500 to-accent-primary'
                      } bg-clip-text text-transparent`}>
                        {item.title}
                      </span>
                      
                      {/* Animated underline */}
                      <motion.div
                        className="absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-accent-primary to-cyan-500"
                        initial={{ width: 0 }}
                        animate={isInView ? { width: '100%' } : { width: 0 }}
                        transition={{ delay: index * 0.2 + 0.5, duration: 0.8 }}
                      />
                    </h3>
                    
                    <p className="text-theme-secondary leading-relaxed relative z-10">
                      {item.description}
                    </p>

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

                    {/* Corner accent dots */}
                    <motion.div
                      className="absolute top-4 right-4 w-2 h-2 bg-accent-primary rounded-full"
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.5, 1, 0.5],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: index * 0.3,
                      }}
                    />
                    <motion.div
                      className="absolute bottom-4 left-4 w-2 h-2 bg-cyan-500 rounded-full"
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.5, 1, 0.5],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: index * 0.3 + 0.5,
                      }}
                    />
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Timeline

