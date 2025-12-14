import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

interface GeometricBackgroundProps {
  variant?: "particles" | "grid" | "waves" | "hexagons" | "minimal";
  intensity?: "low" | "medium" | "high";
  color?: "purple" | "cyan" | "mixed";
}

const GeometricBackground = ({
  variant = "particles",
  intensity = "medium",
  color = "purple",
}: GeometricBackgroundProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const width = canvas.width / (window.devicePixelRatio || 1);
    const height = canvas.height / (window.devicePixelRatio || 1);
    let time = 0;

    // Color schemes
    const colors = {
      purple: { primary: "167, 139, 250", secondary: "124, 58, 237" },
      cyan: { primary: "6, 182, 212", secondary: "34, 211, 238" },
      mixed: { primary: "167, 139, 250", secondary: "6, 182, 212" },
    };

    const selectedColor = colors[color];

    // Particle counts based on intensity
    const particleCounts = {
      low: { nodes: 15, particles: 30 },
      medium: { nodes: 25, particles: 50 },
      high: { nodes: 40, particles: 80 },
    };

    const counts = particleCounts[intensity];

    const animate = () => {
      time += 0.005;
      ctx.clearRect(0, 0, width, height);

      if (variant === "particles" || variant === "minimal") {
        // Draw connecting lines
        ctx.strokeStyle = `rgba(${selectedColor.primary}, 0.1)`;
        ctx.lineWidth = 1;

        const nodes: { x: number; y: number }[] = [];
        for (let i = 0; i < counts.nodes; i++) {
          const angle = (i * Math.PI * 2) / counts.nodes + time * 0.5;
          const radius =
            Math.min(width, height) * 0.3 + Math.sin(time * 2 + i) * 50;
          const x = width / 2 + Math.cos(angle) * radius;
          const y = height / 2 + Math.sin(angle) * radius;
          nodes.push({ x, y });
        }

        // Connect nodes
        nodes.forEach((node, i) => {
          const nextNode = nodes[(i + 1) % nodes.length];
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(nextNode.x, nextNode.y);
          ctx.stroke();
        });

        // Draw particles
        for (let i = 0; i < counts.particles; i++) {
          const angle = (i * Math.PI * 2) / counts.particles + time;
          const radius = 80 + Math.sin(time * 3 + i * 0.3) * 40;
          const x = width / 2 + Math.cos(angle) * radius;
          const y = height / 2 + Math.sin(angle) * radius;
          const size = 2 + Math.sin(time * 4 + i) * 1;

          const particleColor =
            i % 2 === 0 ? selectedColor.primary : selectedColor.secondary;

          // Glow
          const gradient = ctx.createRadialGradient(x, y, 0, x, y, size * 3);
          gradient.addColorStop(0, `rgba(${particleColor}, 0.6)`);
          gradient.addColorStop(1, `rgba(${particleColor}, 0)`);

          ctx.beginPath();
          ctx.arc(x, y, size * 3, 0, Math.PI * 2);
          ctx.fillStyle = gradient;
          ctx.fill();

          // Core
          ctx.beginPath();
          ctx.arc(x, y, size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${particleColor}, 1)`;
          ctx.fill();
        }
      } else if (variant === "grid") {
        // Animated grid
        const gridSize = 50;
        ctx.strokeStyle = `rgba(${selectedColor.primary}, 0.15)`;
        ctx.lineWidth = 1;

        for (let x = 0; x < width; x += gridSize) {
          const offset = Math.sin(time + x * 0.01) * 10;
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x + offset, height);
          ctx.stroke();
        }

        for (let y = 0; y < height; y += gridSize) {
          const offset = Math.sin(time + y * 0.01) * 10;
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(width, y + offset);
          ctx.stroke();
        }

        // Grid intersections with glowing dots
        for (let x = 0; x < width; x += gridSize) {
          for (let y = 0; y < height; y += gridSize) {
            const pulse = Math.sin(time * 2 + x * 0.01 + y * 0.01) * 0.5 + 0.5;
            const gradient = ctx.createRadialGradient(x, y, 0, x, y, 8);
            gradient.addColorStop(
              0,
              `rgba(${selectedColor.primary}, ${pulse * 0.6})`
            );
            gradient.addColorStop(1, `rgba(${selectedColor.primary}, 0)`);

            ctx.beginPath();
            ctx.arc(x, y, 8, 0, Math.PI * 2);
            ctx.fillStyle = gradient;
            ctx.fill();
          }
        }
      } else if (variant === "waves") {
        // Flowing waves
        const waveCount = 5;
        for (let w = 0; w < waveCount; w++) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(${selectedColor.primary}, ${0.2 - w * 0.03})`;
          ctx.lineWidth = 2;

          for (let x = 0; x <= width; x += 10) {
            const y =
              height / 2 +
              Math.sin(x * 0.01 + time * 2 + w * 0.5) * 30 +
              Math.sin(x * 0.005 + time + w) * 50;
            if (x === 0) {
              ctx.moveTo(x, y);
            } else {
              ctx.lineTo(x, y);
            }
          }
          ctx.stroke();
        }
      } else if (variant === "hexagons") {
        // Hexagonal pattern
        const hexSize = 40;
        const hexHeight = hexSize * Math.sqrt(3);

        const drawHexagon = (
          x: number,
          y: number,
          size: number,
          pulse: number
        ) => {
          ctx.beginPath();
          for (let i = 0; i < 6; i++) {
            const angle = (Math.PI / 3) * i + time * 0.5;
            const hx = x + size * Math.cos(angle);
            const hy = y + size * Math.sin(angle);
            if (i === 0) {
              ctx.moveTo(hx, hy);
            } else {
              ctx.lineTo(hx, hy);
            }
          }
          ctx.closePath();
          ctx.strokeStyle = `rgba(${selectedColor.primary}, ${pulse * 0.3})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        };

        for (let row = 0; row < height / hexHeight + 2; row++) {
          for (let col = 0; col < width / (hexSize * 1.5) + 2; col++) {
            const x = col * hexSize * 1.5;
            const y = row * hexHeight + (col % 2) * (hexHeight / 2);
            const pulse =
              Math.sin(time * 2 + col * 0.5 + row * 0.5) * 0.5 + 0.5;
            drawHexagon(x, y, hexSize * 0.8, pulse);
          }
        }
      }

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [variant, intensity, color]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-40">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ width: "100%", height: "100%" }}
      />

      {/* Floating geometric shapes */}
      <div className="absolute inset-0">
        {/* Rotating rings */}
        <motion.div
          className="absolute left-1/4 top-1/4"
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        >
          <div
            className="w-32 h-32 rounded-full border border-accent-primary/20"
            style={{
              boxShadow: "0 0 30px rgba(167, 139, 250, 0.1)",
            }}
          />
        </motion.div>

        <motion.div
          className="absolute right-1/4 bottom-1/4"
          animate={{ rotate: -360 }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
        >
          <div
            className="w-40 h-40 rounded-full border border-cyan-500/20"
            style={{
              boxShadow: "0 0 30px rgba(6, 182, 212, 0.1)",
            }}
          />
        </motion.div>

        {/* Floating squares */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={`square-${i}`}
            className="absolute"
            style={{
              left: `${20 + i * 30}%`,
              top: `${15 + i * 25}%`,
            }}
            animate={{
              y: [0, -30, 0],
              rotate: [0, 180, 360],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 10 + i * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 1.5,
            }}
          >
            <div
              className="w-16 h-16 border border-accent-primary/20"
              style={{
                background:
                  "linear-gradient(135deg, rgba(167, 139, 250, 0.05), transparent)",
                transform: "rotate(45deg)",
                boxShadow: "0 0 20px rgba(167, 139, 250, 0.1)",
              }}
            />
          </motion.div>
        ))}

        {/* Pulsing dots */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={`dot-${i}`}
            className="absolute w-2 h-2 rounded-full"
            style={{
              left: `${10 + i * 12}%`,
              top: `${20 + (i % 3) * 30}%`,
              background:
                i % 2 === 0
                  ? "linear-gradient(135deg, #a78bfa, #7c3aed)"
                  : "linear-gradient(135deg, #06b6d4, #22d3ee)",
              boxShadow:
                i % 2 === 0
                  ? "0 0 15px rgba(167, 139, 250, 0.5)"
                  : "0 0 15px rgba(6, 182, 212, 0.5)",
            }}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 2 + i * 0.3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.4,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default GeometricBackground;
