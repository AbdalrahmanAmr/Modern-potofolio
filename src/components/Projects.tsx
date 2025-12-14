import { useState, useRef } from "react";
import type React from "react";
import { useProjectsData } from "../hooks/usePortfolioData";
import LoadingSpinner from "./LoadingSpinner";
import ErrorDisplay from "./ErrorDisplay";
import { motion, useInView } from "framer-motion";
import TechIcon from "./TechIcon";
import MaintenanceModal from "./MaintenanceModal";
import OptimizedImage from "./OptimizedImage";

const Projects = () => {
  const { data, isLoading, error } = useProjectsData();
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
    const maintenanceProjects = [
      "Task Management App",
      "Social Media Dashboard",
    ];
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
      <section
        className="py-20 px-4 sm:px-6 lg:px-8 relative"
        style={{ background: "transparent" }}
      >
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
        className="py-20 px-4 sm:px-6 lg:px-8 relative"
        style={{ background: "transparent" }}
      >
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
            Featured{" "}
            <span className="bg-gradient-to-r from-purple-500 via-cyan-300 to-purple-500 bg-clip-text text-transparent">
              Projects
            </span>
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
              whileHover={{ scale: 1.02, y: -5 }}
              className="glass-card-xl glass-card-hover rounded-2xl overflow-hidden flex flex-col h-full relative cursor-pointer"
            >
              <div className="h-56 relative overflow-hidden bg-theme-primary group/image">
                {imageErrors.has(index) ? (
                  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-accent-primary/20 to-accent-hover/20 z-30">
                    <div className="text-center p-6 relative z-30">
                      <div className="text-6xl mb-2">📷</div>
                      <p className="text-theme-secondary text-sm">
                        {project.title}
                      </p>
                    </div>
                  </div>
                ) : (
                  <OptimizedImage
                    src={project.image}
                    alt={project.title}
                    className="absolute inset-0 w-full h-full object-cover object-top z-20 transition-transform duration-300 group-hover/image:scale-110"
                    onError={() => handleImageError(index)}
                  />
                )}
              </div>

              <div className="p-6 flex flex-col flex-1 relative z-20">
                <h3 className="text-2xl font-bold mb-3 relative">
                  <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                    {project.title}
                  </span>
                </h3>

                <p className="text-theme-secondary mb-4 flex-1 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-3">
                  {project.tech.map((tech, techIndex) => (
                    <div key={techIndex} className="relative">
                      <TechIcon tech={tech} />
                    </div>
                  ))}
                </div>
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
