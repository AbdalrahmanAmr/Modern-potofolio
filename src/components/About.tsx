import { useRef } from "react";
import type React from "react";
import { useAboutData } from "../hooks/usePortfolioData";
import LoadingSpinner from "./LoadingSpinner";
import ErrorDisplay from "./ErrorDisplay";
import { motion, useInView } from "framer-motion";

const About = () => {
  const { data, isLoading, error } = useAboutData();
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref as React.RefObject<Element>, {
    once: true,
    amount: 0.3,
  });

  if (isLoading) {
    return (
      <section
        className="py-20 px-4 sm:px-6 lg:px-8 relative"
        style={{ background: "transparent" }}
      >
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
      <section
        className="py-20 px-4 sm:px-6 lg:px-8 relative"
        style={{ background: "transparent" }}
      >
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
      className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
      style={{ background: "transparent" }}
      ref={ref}
    >
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-theme-primary tracking-wider">
            <span className="bg-gradient-to-r from-purple-500 via-cyan-300 to-purple-500 bg-clip-text text-transparent">
              About
            </span>{" "}
            <span className="text-theme-primary">Me</span>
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
          className="max-w-3xl mx-auto"
        >
          <motion.div variants={itemVariants} className="relative">
            <div className="relative glass-card-xl rounded-2xl p-8 shadow-2xl">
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
                    transition={{ delay: index * 0.1 + 0.5 }}
                    className="text-center p-6 rounded-xl glass-card relative overflow-hidden"
                  >
                    <div
                      className={`text-4xl font-bold relative z-20 ${
                        index % 2 === 0
                          ? "text-accent-primary"
                          : "text-cyan-500"
                      }`}
                    >
                      {stat.value}
                    </div>
                    <div className="text-theme-secondary mt-2 font-medium relative z-20">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
