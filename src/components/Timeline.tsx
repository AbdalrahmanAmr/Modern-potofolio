import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type React from "react";

interface TimelineItem {
  year: string;
  title: string;
  description: string;
}

const defaultTimeline: TimelineItem[] = [
  {
    year: "2024",
    title: "A Year of Innovation",
    description:
      "Continuing to push boundaries in technology, delivering cutting-edge solutions and exploring new frontiers in software development. Focused on creating impactful applications that solve real-world problems.",
  },
  {
    year: "2023",
    title: "Professional Growth & Expansion",
    description:
      "Advanced technical expertise across multiple frameworks and technologies. Led significant projects, mentored junior developers, and contributed to open-source communities.",
  },
  {
    year: "2022",
    title: "The Journey Begins",
    description:
      "Started professional career in software development. Built foundational skills in modern web technologies, collaborated on diverse projects, and established a strong portfolio of work.",
  },
  {
    year: "2021",
    title: "Education & Foundation",
    description:
      "Completed comprehensive education in computer science and software engineering. Participated in hackathons, coding competitions, and built numerous personal projects to hone skills.",
  },
];

const Timeline = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref as React.RefObject<Element>, {
    once: true,
    amount: 0.2,
  });

  return (
    <section
      id="timeline"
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
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-theme-primary tracking-wider">
            My{" "}
            <span className="bg-gradient-to-r from-purple-500 via-cyan-300 to-purple-500 bg-clip-text text-transparent">
              Journey
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent-primary to-accent-hover mx-auto mb-4 shadow-lg shadow-accent-primary/50"></div>
          <p className="text-theme-secondary text-lg max-w-2xl mx-auto">
            A timeline of milestones, achievements, and continuous growth
          </p>
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 transform md:-translate-x-1/2 rounded-full"
            style={{
              background:
                "linear-gradient(to bottom, transparent, rgba(168, 85, 247, 0.8), rgba(6, 182, 212, 0.8), rgba(168, 85, 247, 0.8), transparent)",
            }}
          />

          <div className="space-y-16">
            {defaultTimeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={
                  isInView
                    ? { opacity: 1, x: 0 }
                    : { opacity: 0, x: index % 2 === 0 ? -50 : 50 }
                }
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className={`relative flex items-center ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } flex-row`}
              >
                {/* Year badge */}
                <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 z-30">
                  <div className="relative w-16 h-16 bg-gradient-to-br from-purple-500 via-blue-500 to-purple-500 rounded-full flex items-center justify-center shadow-2xl border-4 border-white/20">
                    <span className="text-white font-bold text-sm relative z-30">
                      {item.year}
                    </span>
                  </div>
                </div>

                {/* Content card */}
                <div
                  className={`ml-28 md:ml-0 md:w-5/12 ${
                    index % 2 === 0
                      ? "md:mr-auto md:pr-12"
                      : "md:ml-auto md:pl-12"
                  }`}
                >
                  <div className="glass-card-xl rounded-2xl p-8 shadow-2xl relative overflow-hidden">
                    <h3 className="text-2xl font-bold mb-4 relative z-20">
                      <span
                        className={`bg-gradient-to-r ${
                          index % 2 === 0
                            ? "from-cyan-400 via-purple-500 to-pink-500"
                            : "from-pink-500 via-purple-500 to-cyan-400"
                        } bg-clip-text text-transparent`}
                      >
                        {item.title}
                      </span>
                    </h3>

                    <p className="text-theme-secondary leading-relaxed relative z-20">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
