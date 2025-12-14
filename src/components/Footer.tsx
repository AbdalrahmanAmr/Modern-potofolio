import { motion } from "framer-motion";
import { HeartIcon } from "@heroicons/react/24/solid";

const Footer = () => {
  const currentYear = new Date().getFullYear();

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

  return (
    <footer
      className="border-t-2 border-theme-primary py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
      style={{ background: "transparent" }}
    >
      {/* Geometric decorative elements */}
      <div className="absolute top-0 left-0 w-32 h-32 border-t-2 border-l-2 border-accent-primary/10" />
      <div className="absolute top-0 right-0 w-32 h-32 border-t-2 border-r-2 border-cyan-500/10" />
      <div className="absolute bottom-0 left-0 w-32 h-32 border-b-2 border-l-2 border-cyan-500/10" />
      <div className="absolute bottom-0 right-0 w-32 h-32 border-b-2 border-r-2 border-accent-primary/10" />

      {/* Floating geometric shapes */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-accent-primary rounded-full opacity-20"
          style={{
            top: `${20 + i * 15}%`,
            left: `${10 + i * 15}%`,
          }}
          animate={{
            y: [-10, 10, -10],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 3 + i * 0.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <motion.h3
              whileHover={{ scale: 1.05 }}
              className="text-2xl font-bold text-gradient cursor-default"
            >
              Portfolio
            </motion.h3>
            <p className="text-theme-secondary text-sm leading-relaxed">
              Crafting exceptional digital experiences through innovative
              solutions and cutting-edge technology.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-theme-primary">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {["hero", "about", "skills", "projects", "contact"].map(
                (section) => (
                  <li key={section}>
                    <motion.button
                      onClick={() => scrollToSection(section)}
                      whileHover={{ x: 5 }}
                      className="text-theme-secondary hover:text-accent-primary transition-colors duration-300 capitalize cursor-pointer text-left"
                    >
                      {section === "hero" ? "Home" : section}
                    </motion.button>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Mission Statement */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-theme-primary">
              Mission
            </h4>
            <p className="text-theme-secondary text-sm leading-relaxed">
              Empowering businesses and individuals through innovative software
              solutions that make a lasting impact.
            </p>
          </div>
        </div>

        {/* Divider with geometric accent */}
        <div className="relative mb-8">
          <div className="border-t border-theme-primary"></div>
          <motion.div
            className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-px bg-gradient-to-r from-transparent via-accent-primary to-transparent"
            animate={{
              scaleX: [1, 1.5, 1],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
          />
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-theme-secondary text-sm flex items-center gap-2">
            <span>Copyright © {currentYear}</span>
            <span className="hidden md:inline">•</span>
            <span className="flex items-center gap-1">
              Made with{" "}
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <HeartIcon className="w-4 h-4 text-accent-primary" />
              </motion.div>{" "}
              by Developer
            </span>
          </p>

          <motion.p
            className="text-theme-tertiary text-xs"
            whileHover={{ scale: 1.05, color: "rgba(167, 139, 250, 0.8)" }}
          >
            All rights reserved
          </motion.p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
