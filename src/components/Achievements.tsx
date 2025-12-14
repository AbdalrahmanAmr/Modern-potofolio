import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type React from "react";
import type { ComponentType, SVGProps } from "react";
import {
  TrophyIcon,
  CodeBracketIcon,
  DocumentTextIcon,
  AcademicCapIcon,
} from "@heroicons/react/24/outline";

type HeroIconType = ComponentType<
  SVGProps<SVGSVGElement> & { title?: string; titleId?: string }
>;

interface Achievement {
  icon: HeroIconType;
  title: string;
  description: string;
  count?: string;
}

const achievements: Achievement[] = [
  {
    icon: TrophyIcon,
    title: "Achievements",
    description:
      "Multiple awards and recognitions in technology and software development excellence",
    count: "10+",
  },
  {
    icon: CodeBracketIcon,
    title: "Projects Delivered",
    description:
      "Successfully completed and deployed production-ready applications across various domains",
    count: "25+",
  },
  {
    icon: DocumentTextIcon,
    title: "Certifications",
    description:
      "Professional certifications in cutting-edge technologies and development practices",
    count: "8+",
  },
  {
    icon: AcademicCapIcon,
    title: "Years Experience",
    description:
      "Continuous learning and professional growth in software engineering and development",
    count: "3+",
  },
];

const Achievements = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref as React.RefObject<Element>, {
    once: true,
    amount: 0.2,
  });

  return (
    <section
      id="achievements"
      className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
      style={{ background: "transparent" }}
      ref={ref}
    >
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-theme-primary">
            Key <span className="cosmic-heading">Highlights</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent-primary to-accent-hover mx-auto mb-4 shadow-lg shadow-accent-primary/50"></div>
          <p className="text-theme-secondary text-lg max-w-2xl mx-auto">
            A showcase of milestones and accomplishments throughout my journey
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {achievements.map((achievement, index) => {
            const IconComponent = achievement.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }
                }
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="glass-card-xl rounded-2xl p-6 text-center relative overflow-hidden"
              >
                <div className="relative z-10">
                  <div className="inline-flex items-center justify-center w-20 h-20 mb-4 rounded-full bg-gradient-to-br from-cyan-300 via-purple-500 to-cyan-300 relative">
                    <IconComponent className="w-10 h-10 text-white relative z-10 drop-shadow-[0_0_10px_rgba(34,211,238,0.9)] drop-shadow-[0_0_15px_rgba(168,85,247,0.7)]" />
                  </div>

                  {achievement.count && (
                    <motion.div
                      className="text-5xl font-bold mb-3 relative"
                      initial={{ scale: 0 }}
                      animate={isInView ? { scale: 1 } : { scale: 0 }}
                      transition={{ delay: index * 0.1 + 0.3, type: "spring" }}
                    >
                      <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                        {achievement.count}
                      </span>
                    </motion.div>
                  )}

                  <h3 className="text-xl font-bold mb-3 text-theme-primary">
                    {achievement.title}
                  </h3>
                  <p className="text-theme-secondary text-sm leading-relaxed">
                    {achievement.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
