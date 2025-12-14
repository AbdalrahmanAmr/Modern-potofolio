import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const GeometricVisualization = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationFrameRef = useRef<number | undefined>(undefined)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Set canvas size
    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1
      const rect = canvas.getBoundingClientRect()
      canvas.width = rect.width * dpr
      canvas.height = rect.height * dpr
      ctx.scale(dpr, dpr)
      canvas.style.width = `${rect.width}px`
      canvas.style.height = `${rect.height}px`
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    const width = canvas.width / (window.devicePixelRatio || 1)
    const height = canvas.height / (window.devicePixelRatio || 1)
    let time = 0

    // Animation loop
    const animate = () => {
      time += 0.005
      ctx.clearRect(0, 0, width, height)

      const centerX = width / 2
      const centerY = height / 2

      // Draw elegant connecting lines
      ctx.strokeStyle = 'rgba(167, 139, 250, 0.15)'
      ctx.lineWidth = 1

      for (let i = 0; i < 8; i++) {
        const angle = (i * Math.PI * 2) / 8 + time
        const x = centerX + Math.cos(angle) * 120
        const y = centerY + Math.sin(angle) * 120

        ctx.beginPath()
        ctx.moveTo(centerX, centerY)
        ctx.lineTo(x, y)
        ctx.stroke()
      }

      // Draw glowing particles
      for (let i = 0; i < 24; i++) {
        const angle = (i * Math.PI * 2) / 24 + time * 0.5
        const radius = 100 + Math.sin(time * 2 + i * 0.5) * 30
        const x = centerX + Math.cos(angle) * radius
        const y = centerY + Math.sin(angle) * radius
        const size = 3 + Math.sin(time * 3 + i) * 1.5

        // Glow
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, size * 4)
        const color = i % 3 === 0 ? '6, 182, 212' : '167, 139, 250'
        gradient.addColorStop(0, `rgba(${color}, 0.6)`)
        gradient.addColorStop(1, `rgba(${color}, 0)`)

        ctx.beginPath()
        ctx.arc(x, y, size * 4, 0, Math.PI * 2)
        ctx.fillStyle = gradient
        ctx.fill()

        // Core
        ctx.beginPath()
        ctx.arc(x, y, size, 0, Math.PI * 2)
        ctx.fillStyle = i % 3 === 0 ? '#06b6d4' : '#a78bfa'
        ctx.shadowBlur = 10
        ctx.shadowColor = i % 3 === 0 ? '#06b6d4' : '#a78bfa'
        ctx.fill()
        ctx.shadowBlur = 0
      }

      animationFrameRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [])

  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Canvas for particles */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ width: '100%', height: '100%' }}
      />

      {/* Simple floating shapes */}
      <div className="absolute inset-0 w-full h-full pointer-events-none">
        
        {/* Central glowing orb */}
        <motion.div
          className="absolute left-1/2 top-1/2"
          style={{
            width: '200px',
            height: '200px',
            marginLeft: '-100px',
            marginTop: '-100px',
          }}
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <div
            className="absolute inset-0 rounded-full blur-3xl"
            style={{
              background: 'radial-gradient(circle, rgba(124, 58, 237, 0.4), rgba(167, 139, 250, 0.2), transparent)',
            }}
          />
        </motion.div>

        {/* Rotating ring */}
        <motion.div
          className="absolute left-1/2 top-1/2"
          style={{
            width: '300px',
            height: '300px',
            marginLeft: '-150px',
            marginTop: '-150px',
          }}
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <div
            className="absolute inset-0 rounded-full"
            style={{
              border: '1px solid rgba(167, 139, 250, 0.2)',
              boxShadow: '0 0 30px rgba(167, 139, 250, 0.2), inset 0 0 30px rgba(167, 139, 250, 0.1)',
            }}
          />
        </motion.div>

        {/* Floating geometric shapes */}
        {[
          { x: '25%', y: '20%', size: 60, delay: 0, duration: 8 },
          { x: '75%', y: '30%', size: 50, delay: 1, duration: 10 },
          { x: '20%', y: '70%', size: 55, delay: 2, duration: 9 },
          { x: '80%', y: '75%', size: 45, delay: 1.5, duration: 11 },
        ].map((shape, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: shape.x,
              top: shape.y,
              width: `${shape.size}px`,
              height: `${shape.size}px`,
            }}
            animate={{
              y: [0, -20, 0],
              rotate: [0, 180, 360],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: shape.duration,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: shape.delay,
            }}
          >
            <div
              className="w-full h-full rounded-lg backdrop-blur-sm"
              style={{
                background: 'linear-gradient(135deg, rgba(167, 139, 250, 0.1), rgba(124, 58, 237, 0.05))',
                border: '1px solid rgba(167, 139, 250, 0.3)',
                boxShadow: '0 4px 20px rgba(167, 139, 250, 0.2)',
              }}
            />
          </motion.div>
        ))}

        {/* Subtle accent dots */}
        {[1, 2, 3, 4, 5].map((i) => (
          <motion.div
            key={`dot-${i}`}
            className="absolute rounded-full"
            style={{
              width: '8px',
              height: '8px',
              left: `${15 + i * 15}%`,
              top: `${30 + i * 10}%`,
              background: i % 2 === 0 ? '#a78bfa' : '#06b6d4',
              boxShadow: i % 2 === 0 
                ? '0 0 15px rgba(167, 139, 250, 0.6)'
                : '0 0 15px rgba(6, 182, 212, 0.6)',
            }}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.6, 1, 0.6],
            }}
            transition={{
              duration: 2 + i * 0.3,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.4,
            }}
          />
        ))}

      </div>
    </div>
  )
}

export default GeometricVisualization
