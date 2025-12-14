import { useHomeData } from '../hooks/usePortfolioData'
import LoadingSpinner from './LoadingSpinner'
import ErrorDisplay from './ErrorDisplay'
import GeometricVisualization from './GeometricVisualization'
import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

const Hero = () => {
  const { data, isLoading, error } = useHomeData()
  const [availabilityPulse, setAvailabilityPulse] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setAvailabilityPulse(prev => !prev)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      const offset = 80
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
  }

  if (isLoading) return <LoadingSpinner />
  if (error) {
    console.error('Hero error:', error)
    return <ErrorDisplay error={error as Error} message="Failed to load home data" />
  }
  if (!data) return null

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center px-4 sm:px-6 lg:px-8 pt-16 bg-theme-primary overflow-hidden"
    >
      {/* Background Grid Pattern */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(167, 139, 250, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(167, 139, 250, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
      />

      {/* Gradient Blobs */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full blur-[100px] opacity-15 -top-48 -right-24"
        style={{
          background: 'radial-gradient(circle, #7c3aed, transparent 70%)',
        }}
        animate={{
          x: [0, 30, 0],
          y: [0, -50, 0],
          scale: [1, 1.1, 0.9, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full blur-[100px] opacity-15 -bottom-36 -left-24"
        style={{
          background: 'radial-gradient(circle, #6b21a8, transparent 70%)',
        }}
        animate={{
          x: [0, -20, 0],
          y: [0, 30, 0],
          scale: [1, 0.9, 1.1, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: -10,
        }}
      />

      {/* Main Container - Split Layout */}
      <div className="relative z-10 w-full max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[1.5fr,1fr] gap-8 lg:gap-16 items-center">
          
          {/* LEFT COLUMN - Content */}
          <div className="flex flex-col justify-center space-y-6 lg:space-y-8">
            
            {/* Availability Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full w-fit"
              style={{
                background: 'rgba(167, 139, 250, 0.1)',
                border: '1px solid #a855f7',
                boxShadow: availabilityPulse 
                  ? '0 0 30px rgba(168, 85, 247, 0.5), inset 0 0 30px rgba(168, 85, 247, 0.2)'
                  : '0 0 20px rgba(168, 85, 247, 0.3), inset 0 0 20px rgba(168, 85, 247, 0.1)',
              }}
            >
              <span className="text-sm font-medium text-accent-light tracking-wide">
                Available for new projects
              </span>
              <motion.span
                animate={{ scale: availabilityPulse ? [1, 1.2, 1] : 1 }}
                transition={{ duration: 0.5 }}
                className="text-lg"
              >
                🟢
              </motion.span>
            </motion.div>

            {/* Main Headline */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-extrabold leading-tight tracking-tight">
                <span className="block mb-2">
                  <span className="text-gradient">Building Scalable</span>
                </span>
                <span className="block text-gradient">
                  Digital Experiences
                </span>
              </h1>
            </motion.div>

            {/* Sub-headline with typing effect */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="text-xl sm:text-2xl text-theme-secondary max-w-2xl leading-relaxed"
            >
              <span>I'm {data.name}, a {data.subtitle.toLowerCase()} crafting robust, user-centered solutions</span>
              <span className="inline-block ml-1 animate-pulse text-accent-light">|</span>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6 }}
              className="text-base sm:text-lg text-theme-tertiary max-w-2xl leading-relaxed"
            >
              {data.description}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              {/* Primary Button */}
              <motion.button
                onClick={() => scrollToSection('contact')}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="group relative px-8 py-4 rounded-xl font-semibold text-white overflow-hidden cursor-pointer"
                style={{
                  background: 'linear-gradient(135deg, #7c3aed, #6d28d9)',
                  boxShadow: '0 4px 20px rgba(168, 85, 247, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
                }}
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Get In Touch
                  <svg 
                    className="w-4 h-4 transition-transform group-hover:translate-x-1" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
                <span 
                  className="absolute inset-0 bg-gradient-to-r from-accent-hover to-accent-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
              </motion.button>

              {/* Secondary Button */}
              <motion.button
                onClick={() => scrollToSection('projects')}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="group relative px-8 py-4 rounded-xl font-semibold overflow-hidden cursor-pointer"
                style={{
                  background: 'transparent',
                  border: '2px solid #a855f7',
                  color: '#a78bfa',
                  boxShadow: '0 0 20px rgba(168, 85, 247, 0.2), inset 0 0 20px rgba(168, 85, 247, 0.05)',
                }}
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  View My Work
                  <svg 
                    className="w-4 h-4 transition-transform group-hover:translate-y-1" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </span>
                <span 
                  className="absolute inset-0 bg-gradient-to-r from-accent-primary/20 to-accent-hover/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
              </motion.button>
            </motion.div>

            {/* Tech Stack Pills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3, duration: 0.6 }}
              className="flex flex-wrap gap-3 pt-2"
            >
              {['React', 'Node.js', 'TypeScript', 'PostgreSQL'].map((tech, index) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.4 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="px-4 py-2 rounded-full text-sm font-medium transition-all cursor-default"
                  style={{
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {tech}
                </motion.span>
              ))}
            </motion.div>
          </div>

          {/* RIGHT COLUMN - 3D Visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="relative h-[400px] sm:h-[500px] lg:h-[600px] w-full"
          >
            <div className="absolute inset-0 rounded-3xl overflow-hidden">
              <GeometricVisualization />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}

export default Hero
