import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import ThemeToggle from './ThemeToggle'
import Logo from './Logo'

interface NavbarProps {
  darkMode: boolean
  toggleTheme: () => void
}

const Navbar = ({ darkMode, toggleTheme }: NavbarProps) => {
  const [scrolled, setScrolled] = useState<boolean>(false)
  const [activeSection, setActiveSection] = useState<string>('hero')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
      
      // Update active section based on scroll position
      const sections = ['hero', 'about', 'skills', 'projects', 'contact']
      const scrollPosition = window.scrollY + 150 // Offset for navbar height + padding
      
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i])
        if (section) {
          const sectionTop = section.getBoundingClientRect().top + window.pageYOffset
          if (sectionTop <= scrollPosition) {
            setActiveSection(sections[i])
            break
          }
        }
      }
      
      // If scrolled to top, set hero as active
      if (window.scrollY < 100) {
        setActiveSection('hero')
      }
    }
    window.addEventListener('scroll', handleScroll)
    handleScroll() // Initial check
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      const offset = 80 // Account for fixed navbar
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
  }

  const navItems = [
    { label: 'Home', sectionId: 'hero' },
    { label: 'About', sectionId: 'about' },
    { label: 'Skills', sectionId: 'skills' },
    { label: 'Projects', sectionId: 'projects' },
    { label: 'Contact', sectionId: 'contact' },
  ]

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 relative overflow-hidden ${
        scrolled
          ? 'bg-theme-secondary/90 backdrop-blur-md shadow-lg border-b-2 border-theme-primary'
          : 'bg-transparent'
      }`}
    >
      {/* Geometric decorative elements */}
      {scrolled && (
        <>
          <motion.div
            className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-accent-primary/20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          />
          <motion.div
            className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-cyan-500/20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          />
          
          {/* Animated bottom border accent */}
          <motion.div
            className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-primary to-transparent"
            animate={{
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          />
        </>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex justify-between items-center h-16">
          <motion.button
            onClick={() => scrollToSection('hero')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <Logo className="w-10 h-10 transition-transform group-hover:scale-110" />
            <span className="text-lg md:text-xl font-bold text-gradient hidden sm:inline-block whitespace-nowrap">
              Abdelrahman Elsmeay
            </span>
          </motion.button>
          <div className="hidden md:flex space-x-8">
            {navItems.slice(1).map((item) => (
              <motion.button
                key={item.sectionId}
                onClick={() => scrollToSection(item.sectionId)}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className={`font-medium transition-all cursor-pointer relative group ${
                  activeSection === item.sectionId
                    ? 'text-accent-primary'
                    : 'text-theme-secondary hover:text-accent-primary'
                }`}
              >
                {item.label}
                
                {/* Animated underline */}
                <motion.div
                  className="absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-accent-primary to-cyan-500"
                  initial={{ width: 0 }}
                  animate={{
                    width: activeSection === item.sectionId ? '100%' : 0,
                  }}
                  whileHover={{ width: '100%' }}
                  transition={{ duration: 0.3 }}
                />

                {/* Glowing dot indicator */}
                {activeSection === item.sectionId && (
                  <motion.div
                    className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-accent-primary rounded-full"
                    animate={{
                      scale: [1, 1.5, 1],
                      boxShadow: [
                        '0 0 0 rgba(167, 139, 250, 0.7)',
                        '0 0 8px rgba(167, 139, 250, 0.7)',
                        '0 0 0 rgba(167, 139, 250, 0.7)',
                      ],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                    }}
                  />
                )}

                {/* Hover particles */}
                {[...Array(2)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-accent-primary rounded-full opacity-0 group-hover:opacity-100"
                    style={{
                      top: '50%',
                      left: '50%',
                    }}
                    animate={{
                      x: i === 0 ? [-20, 0] : [20, 0],
                      opacity: [0, 0.5, 0],
                    }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      delay: i * 0.2,
                    }}
                  />
                ))}
              </motion.button>
            ))}
          </div>
          <ThemeToggle darkMode={darkMode} toggleTheme={toggleTheme} />
        </div>
      </div>
    </nav>
  )
}

export default Navbar
