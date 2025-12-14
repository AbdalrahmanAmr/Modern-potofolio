import { useState, useRef } from "react";
import type React from "react";
import { useProjectsData } from "../hooks/usePortfolioData";
import LoadingSpinner from "./LoadingSpinner";
import ErrorDisplay from "./ErrorDisplay";
import { motion, useInView } from "framer-motion";
import TechIcon from "./TechIcon";
import MaintenanceModal from "./MaintenanceModal";
import GeometricBackground from "./GeometricBackground";

const Projects = () => {
  const { data, isLoading, error } = useProjectsData();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [imageErrors, setImageErrors] = useState<Set<number>>(new Set());
  const [isMaintenanceModalOpen, setIsMaintenanceModalOpen] = useState(false);
  const ref = useRef<HTMLElement | null>(null);
  const isInView = useInView(ref as React.RefObject<Element>, {
    once: true,
    amount: 0.2,
  });

  const handleImageError = (index: number) => {
    setImageErrors((prev) => new Set(prev).add(index));
  };

  // Check if project is under maintenance
  const isUnderMaintenance = (projectTitle: string) => {
    const maintenanceProjects = ["Task Management App", "Social Media Dashboard"];
    return maintenanceProjects.includes(projectTitle);
  };

  // Handle project click
  const handleProjectClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    projectTitle: string
  ) => {
    if (isUnderMaintenance(projectTitle)) {
      e.preventDefault();
      setIsMaintenanceModalOpen(true);
    }
  };

  if (isLoading) {
    return (
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-theme-secondary relative">
        <GeometricBackground variant="waves" intensity="low" color="purple" />
        <LoadingSpinner />
      </section>
    );
  }
  if (error) {
    console.error("Projects error:", error);
    return (
      <ErrorDisplay error={error as Error} message="Failed to load projects" />
    );
  }
  if (!data || !data.projects || data.projects.length === 0) {
    return (
      <section
        id="projects"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-theme-secondary relative"
      >
        <GeometricBackground variant="waves" intensity="low" color="purple" />
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-theme-primary">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-theme-secondary">
            No projects available at the moment.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      id="projects"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-theme-secondary relative overflow-hidden"
      ref={ref}
    >
      {/* Geometric Background */}
      <GeometricBackground variant="waves" intensity="medium" color="mixed" />
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-theme-primary neon-text">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent-primary to-accent-hover mx-auto mb-4 shadow-lg shadow-accent-primary/50"></div>
          <p className="text-theme-secondary text-lg max-w-2xl mx-auto">
            Explore captivating projects showcasing innovation and excellence
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {data.projects.map((project, index) => (
            <motion.a
              key={index}
              href={project.projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => handleProjectClick(e, project.title)}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              whileHover={{ scale: 1.03, y: -8, rotateY: 2 }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              className="group bg-theme-tertiary rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer border border-theme-primary flex flex-col h-full relative card-3d"
            >
              {/* Geometric corner decorations */}
              <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-accent-primary/30 rounded-tl-2xl z-10" />
              <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-cyan-500/30 rounded-br-2xl z-10" />
              
              {/* Animated gradient overlay */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-accent-primary/0 via-transparent to-cyan-500/0 group-hover:from-accent-primary/10 group-hover:to-cyan-500/10 transition-all duration-500 z-10 pointer-events-none"
                animate={{
                  backgroundPosition: ['0% 0%', '100% 100%'],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  repeatType: 'reverse',
                }}
              />
              <motion.div
                className="h-56 relative overflow-hidden bg-theme-primary"
                whileHover={{ scale: 1.08 }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 20,
                }}
              >
                {/* Geometric grid overlay */}
                <div className="absolute inset-0 z-10 pointer-events-none">
                  <svg className="w-full h-full opacity-20">
                    <defs>
                      <pattern id={`grid-${index}`} x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-accent-primary"/>
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill={`url(#grid-${index})`} />
                  </svg>
                </div>

                {imageErrors.has(index) ? (
                  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-accent-primary/20 to-accent-hover/20">
                    <div className="text-center p-6 relative z-20">
                      <motion.div
                        className="text-6xl mb-2"
                        animate={{
                          scale: [1, 1.1, 1],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                        }}
                      >
                        📷
                      </motion.div>
                      <p className="text-theme-secondary text-sm">
                        {project.title}
                      </p>
                    </div>
                  </div>
                ) : (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="absolute inset-0 w-full h-full object-cover object-top"
                    onError={() => handleImageError(index)}
                    loading="lazy"
                  />
                )}
                
                <div className="absolute inset-0 bg-gradient-to-br from-accent-primary/20 to-accent-hover/20 group-hover:from-accent-primary/10 group-hover:to-accent-hover/10 transition-colors duration-300"></div>
                
                {hoveredIndex === index && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 bg-gradient-to-br from-accent-hover/50 to-accent-dark/50 flex items-center justify-center z-20"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="text-white text-lg font-bold bg-accent-primary/80 backdrop-blur-sm px-6 py-3 rounded-full border-2 border-white/30"
                    >
                      View Project →
                    </motion.div>
                  </motion.div>
                )}

                {/* Floating geometric shapes on hover */}
                {hoveredIndex === index && (
                  <>
                    {[...Array(4)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-4 h-4 border-2 border-white/50"
                        style={{
                          top: `${20 + i * 20}%`,
                          left: `${10 + i * 20}%`,
                        }}
                        initial={{ opacity: 0, rotate: 0 }}
                        animate={{
                          opacity: [0, 1, 0],
                          rotate: [0, 180, 360],
                          y: [0, -30, -60],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: i * 0.2,
                        }}
                      />
                    ))}
                  </>
                )}
              </motion.div>

              <div className="p-6 flex flex-col flex-1 relative z-10">
                {/* Decorative line */}
                <motion.div
                  className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-accent-primary to-transparent"
                  initial={{ scaleX: 0 }}
                  animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
                  transition={{ delay: index * 0.2 + 0.5, duration: 0.8 }}
                />

                <h3 className="text-2xl font-bold mb-3 relative">
                  <span className="bg-gradient-to-r from-accent-primary to-cyan-500 bg-clip-text text-transparent">
                    {project.title}
                  </span>
                  
                  {/* Animated underline */}
                  <motion.div
                    className="absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-accent-primary to-cyan-500"
                    initial={{ width: 0 }}
                    whileHover={{ width: '100%' }}
                    transition={{ duration: 0.3 }}
                  />
                </h3>
                
                <p className="text-theme-secondary mb-4 flex-1 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-3">
                  {project.tech.map((tech, techIndex) => (
                    <motion.div
                      key={techIndex}
                      initial={{ opacity: 0, scale: 0.8, y: 20 }}
                      animate={
                        isInView
                          ? { opacity: 1, scale: 1, y: 0 }
                          : { opacity: 1, scale: 1, y: 0 }
                      }
                      transition={{ delay: index * 0.2 + techIndex * 0.1 }}
                      whileHover={{
                        scale: 1.15,
                        rotate: 5,
                        transition: { duration: 0.2 },
                      }}
                      className="relative"
                    >
                      <TechIcon tech={tech} />
                    </motion.div>
                  ))}
                </div>

                {/* Pulsing corner dots */}
                <motion.div
                  className="absolute bottom-4 left-4 w-2 h-2 bg-accent-primary rounded-full"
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
                  className="absolute bottom-4 right-4 w-2 h-2 bg-cyan-500 rounded-full"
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
            </motion.a>
          ))}
        </div>
      </div>

      {/* Maintenance Modal */}
      <MaintenanceModal
        isOpen={isMaintenanceModalOpen}
        onClose={() => setIsMaintenanceModalOpen(false)}
      />
    </section>
  );
};

export default Projects;
