import { useRef } from "react";
import type React from "react";
import { useAboutData } from "../hooks/usePortfolioData";
import LoadingSpinner from "./LoadingSpinner";
import ErrorDisplay from "./ErrorDisplay";
import { motion, useInView } from "framer-motion";
import GeometricBackground from "./GeometricBackground";

const About = () => {
  const { data, isLoading, error } = useAboutData();
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref as React.RefObject<Element>, {
    once: true,
    amount: 0.3,
  });

  if (isLoading) {
    return (
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-theme-secondary relative">
        <GeometricBackground variant="minimal" intensity="low" color="purple" />
        <LoadingSpinner />
      </section>
    );
  }
  if (error) {
    console.error("About error:", error);
    return (
      <ErrorDisplay
        error={error as Error}
        message="Failed to load about data"
      />
    );
  }
  if (!data) {
    return (
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-theme-secondary relative">
        <GeometricBackground variant="minimal" intensity="low" color="purple" />
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-theme-secondary">No data available.</p>
        </div>
      </section>
    );
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section
      id="about"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-theme-secondary relative overflow-hidden"
      ref={ref}
    >
      {/* Geometric Background */}
      <GeometricBackground variant="grid" intensity="medium" color="purple" />
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-theme-primary neon-text">
            <span className="text-gradient">About</span> Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent-primary to-accent-hover mx-auto mb-4 shadow-lg shadow-accent-primary/50"></div>
          <p className="text-theme-secondary text-lg max-w-2xl mx-auto">
            Discover the journey, passion, and expertise that drive innovation
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "visible"}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <motion.div
            variants={itemVariants}
            className="space-y-6 text-lg text-theme-primary relative"
          >
            {/* Decorative geometric element */}
            <motion.div
              className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-accent-primary via-cyan-500 to-accent-hover"
              initial={{ height: 0 }}
              animate={isInView ? { height: '100%' } : { height: 0 }}
              transition={{ duration: 1.5, ease: 'easeInOut' }}
            />
            
            {data.paragraphs.map((paragraph, index) => (
              <motion.div
                key={index}
                className="relative"
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
              >
                <motion.div
                  className="absolute -left-8 top-1/2 w-3 h-3 bg-accent-primary rounded-full"
                  animate={{
                    scale: [1, 1.3, 1],
                    boxShadow: [
                      '0 0 0 rgba(167, 139, 250, 0.7)',
                      '0 0 15px rgba(167, 139, 250, 0.7)',
                      '0 0 0 rgba(167, 139, 250, 0.7)',
                    ],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.3,
                  }}
                />
                <motion.p
                  whileHover={{ x: 5, textShadow: '0 0 8px rgba(167, 139, 250, 0.3)' }}
                  className="cursor-default leading-relaxed pl-2 border-l-2 border-transparent hover:border-accent-primary/30 transition-all"
                >
                  {paragraph}
                </motion.p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div variants={itemVariants} className="relative">
            {/* Multiple layered geometric backgrounds */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-accent-primary to-accent-hover rounded-2xl transform rotate-3 opacity-20 blur-sm"
              animate={{
                rotate: [3, 5, 3],
                scale: [1, 1.02, 1],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            <motion.div
              className="absolute inset-0 bg-gradient-to-tl from-cyan-500 to-accent-primary rounded-2xl transform -rotate-3 opacity-15 blur-sm"
              animate={{
                rotate: [-3, -5, -3],
                scale: [1, 1.02, 1],
              }}
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            
            <motion.div
              whileHover={{ 
                scale: 1.02, 
                rotate: 0.5,
                transition: {
                  type: "spring",
                  stiffness: 300,
                  damping: 20,
                  duration: 0.3
                }
              }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 20
              }}
              className="relative bg-theme-tertiary rounded-2xl p-8 shadow-2xl border border-theme-primary card-3d holographic"
            >
              <div className="grid grid-cols-2 gap-6">
                {data.stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={
                      isInView
                        ? { opacity: 1, scale: 1 }
                        : { opacity: 1, scale: 1 }
                    }
                    whileHover={{ 
                      scale: 1.08,
                      rotate: 2,
                      transition: {
                        type: "spring",
                        stiffness: 400,
                        damping: 25,
                        duration: 0.2
                      }
                    }}
                    transition={{ delay: index * 0.1 + 0.5 }}
                    className="text-center p-6 rounded-xl bg-theme-secondary border border-theme-primary cursor-pointer transition-transform duration-200 ease-out relative overflow-hidden group animated-border"
                  >
                    {/* Geometric background pattern */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute top-0 right-0 w-20 h-20 border-t-2 border-r-2 border-accent-primary/30" />
                      <div className="absolute bottom-0 left-0 w-20 h-20 border-b-2 border-l-2 border-cyan-500/30" />
                    </div>

                    {/* Glowing orb effect */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-accent-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                      animate={{
                        backgroundPosition: ['0% 0%', '100% 100%'],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        repeatType: 'reverse',
                      }}
                    />

                    <motion.div
                      className={`text-4xl font-bold relative z-10 ${
                        index % 2 === 0
                          ? "text-accent-primary"
                          : "text-cyan-500"
                      }`}
                      initial={{ opacity: 0 }}
                      animate={isInView ? { opacity: 1 } : { opacity: 1 }}
                      transition={{ delay: index * 0.1 + 0.7 }}
                    >
                      <motion.span
                        className="inline-block"
                        animate={{
                          textShadow: [
                            '0 0 8px rgba(167, 139, 250, 0.5)',
                            '0 0 15px rgba(167, 139, 250, 0.8)',
                            '0 0 8px rgba(167, 139, 250, 0.5)',
                          ],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: index * 0.4,
                        }}
                      >
                        {stat.value}
                      </motion.span>
                    </motion.div>
                    <div className="text-theme-secondary mt-2 font-medium relative z-10">
                      {stat.label}
                    </div>

                    {/* Corner decorations */}
                    <motion.div
                      className="absolute top-2 left-2 w-2 h-2 bg-accent-primary rounded-full"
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
                      className="absolute bottom-2 right-2 w-2 h-2 bg-cyan-500 rounded-full"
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
                ))}
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
