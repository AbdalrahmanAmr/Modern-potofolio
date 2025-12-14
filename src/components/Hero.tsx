import { useHomeData } from "../hooks/usePortfolioData";
import LoadingSpinner from "./LoadingSpinner";
import ErrorDisplay from "./ErrorDisplay";
import { motion } from "framer-motion";

const Hero = () => {
  const { data, isLoading, error } = useHomeData();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  if (isLoading) return <LoadingSpinner />;
  if (error) {
    console.error("Hero error:", error);
    return (
      <ErrorDisplay error={error as Error} message="Failed to load home data" />
    );
  }
  if (!data) return null;

  return (
    <section
      id="hero"
      aria-label="Hero section - Introduction"
      className="relative min-h-screen flex items-center px-4 sm:px-6 lg:px-8 pt-16 overflow-hidden"
      style={{ background: "transparent" }}
    >
      {/* Main Container */}
      <div className="relative z-20 w-full max-w-[1600px] mx-auto">
        <div className="flex flex-col justify-center space-y-6 lg:space-y-8">
          {/* Availability Badge - Glass Capsule with Pulsing Green Dot */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            whileHover={{ scale: 1.05 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full w-fit glass-card backdrop-blur-lg"
          >
            <span className="text-sm font-medium text-theme-secondary tracking-wide">
              Available for new projects
            </span>
            <motion.div
              className="w-2 h-2 rounded-full bg-green-500"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.8, 1, 0.8],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{
                boxShadow: "0 0 8px rgba(34, 197, 94, 0.8)",
              }}
            />
          </motion.div>

          {/* Main Headline - Cinematic Typography */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-extrabold leading-tight tracking-wider">
              <span className="block mb-2">
                <span className="bg-gradient-to-r from-purple-500 via-cyan-300 to-purple-500 bg-clip-text text-transparent">
                  Building
                </span>
              </span>
              <span className="block mb-2">
                <span className="bg-gradient-to-r from-purple-500 via-cyan-300 to-purple-500 bg-clip-text text-transparent">
                  Scalable
                </span>
              </span>
              <span className="block mb-2">
                <span className="bg-gradient-to-r from-purple-500 via-cyan-300 to-purple-500 bg-clip-text text-transparent">
                  Digital
                </span>
              </span>
              <span className="block bg-gradient-to-r from-purple-500 via-cyan-300 to-purple-500 bg-clip-text text-transparent">
                Experiences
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
            <span>
              I'm {data.name}, a {data.subtitle.toLowerCase()} crafting robust,
              user-centered solutions
            </span>
            <span className="inline-block ml-1 animate-pulse text-accent-light">
              |
            </span>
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
            {/* Primary Button with Shimmer Effect - Diagonal Sliding Bar */}
            <motion.button
              onClick={() => scrollToSection("contact")}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Navigate to contact section"
              className="group relative px-8 py-4 rounded-xl font-semibold text-white overflow-hidden cursor-pointer shimmer-button focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2"
              style={{
                background: "linear-gradient(135deg, #a855f7, #ec4899)",
                boxShadow:
                  "0 4px 20px rgba(168, 85, 247, 0.5), 0 0 30px rgba(236, 72, 153, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)",
              }}
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                Get In Touch
                <svg
                  className="w-4 h-4 transition-transform group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </span>
              {/* Shimmer effect - diagonal sliding bar every 3 seconds */}
              <span
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full translate-y-full rotate-45 shimmer-slide"
                style={{ width: "200%", height: "200%" }}
                aria-hidden="true"
              />
            </motion.button>

            {/* Secondary Button */}
            <motion.button
              onClick={() => scrollToSection("projects")}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Navigate to projects section"
              className="group relative px-8 py-4 rounded-xl font-semibold overflow-hidden cursor-pointer backdrop-blur-md text-accent-primary dark:text-accent-light bg-purple-500/5 dark:bg-purple-500/10 border-2 border-purple-500/20 dark:border-white/20 shadow-lg shadow-purple-500/10 dark:shadow-purple-500/20 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                View My Work
                <svg
                  className="w-4 h-4 transition-transform group-hover:translate-y-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 14l-7 7m0 0l-7-7m7 7V3"
                  />
                </svg>
              </span>
              <span
                className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                aria-hidden="true"
              />
            </motion.button>
          </motion.div>

          {/* Tech Stack Pills - Floating Animation with Staggered Delays */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.6 }}
            className="flex flex-wrap gap-3 pt-2"
          >
            {["React", "Node.js", "TypeScript", "PostgreSQL"].map(
              (tech, index) => (
                <motion.div
                  key={tech}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                  }}
                  transition={{
                    delay: 1.4 + index * 0.1,
                  }}
                >
                  <motion.div
                    animate={{ y: [0, -15, 0] }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: index * 0.2,
                    }}
                    className="px-4 py-2 rounded-full text-sm font-medium cursor-default text-theme-secondary bg-purple-500/5 dark:bg-white/5 border border-purple-500/15 dark:border-white/10"
                  >
                    {tech}
                  </motion.div>
                </motion.div>
              )
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
