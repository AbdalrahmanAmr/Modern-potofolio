import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ThemeToggle from "./ThemeToggle";
import Logo from "./Logo";

interface NavbarProps {
  darkMode: boolean;
  toggleTheme: () => void;
}

const Navbar = ({ darkMode, toggleTheme }: NavbarProps) => {
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Update active section based on scroll position
      const sections = ["hero", "about", "skills", "projects", "contact"];
      const scrollPosition = window.scrollY + 150; // Offset for navbar height + padding

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section) {
          const sectionTop =
            section.getBoundingClientRect().top + window.pageYOffset;
          if (sectionTop <= scrollPosition) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }

      // If scrolled to top, set hero as active
      if (window.scrollY < 100) {
        setActiveSection("hero");
      }
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isMobileMenuOpen]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80; // Account for fixed navbar
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
    // Close mobile menu after navigation
    setIsMobileMenuOpen(false);
  };

  const navItems = [
    { label: "Home", sectionId: "hero" },
    { label: "About", sectionId: "about" },
    { label: "Skills", sectionId: "skills" },
    { label: "Projects", sectionId: "projects" },
    { label: "Contact", sectionId: "contact" },
  ];

  // Theme-aware background styles
  const getNavBackground = () => {
    if (darkMode) {
      return scrolled ? "rgba(5, 3, 20, 0.85)" : "rgba(5, 3, 20, 0.6)";
    }
    return scrolled ? "rgba(255, 255, 255, 0.9)" : "rgba(255, 255, 255, 0.7)";
  };

  return (
    <nav
      role="navigation"
      aria-label="Main navigation"
      className={`fixed top-0 w-full z-50 transition-all duration-300 overflow-hidden backdrop-blur-md ${
        scrolled
          ? darkMode
            ? "shadow-lg shadow-purple-500/5 border-b border-white/10"
            : "shadow-lg shadow-slate-200/50 border-b border-slate-200/80"
          : darkMode
          ? "border-b border-white/5"
          : "border-b border-slate-200/50"
      }`}
      style={{
        background: getNavBackground(),
      }}
    >
      {/* Geometric decorative elements */}
      {scrolled && (
        <>
          <motion.div
            className={`absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 ${
              darkMode ? "border-accent-primary/20" : "border-purple-500/15"
            }`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            aria-hidden="true"
          />
          <motion.div
            className={`absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 ${
              darkMode ? "border-cyan-500/20" : "border-cyan-500/15"
            }`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            aria-hidden="true"
          />

          {/* Animated bottom border accent */}
          <motion.div
            className={`absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent ${
              darkMode ? "via-accent-primary" : "via-purple-500/60"
            } to-transparent`}
            animate={{
              opacity: darkMode ? [0.3, 0.8, 0.3] : [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
            aria-hidden="true"
          />
        </>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <motion.button
            onClick={() => scrollToSection("hero")}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-3 cursor-pointer group"
            aria-label="Go to home section"
          >
            <Logo className="w-10 h-10 transition-transform group-hover:scale-110" />
            <span className="text-lg md:text-xl font-bold cosmic-heading hidden sm:inline-block whitespace-nowrap">
              Abdelrahman Elsmeay
            </span>
          </motion.button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8" role="menubar">
            {navItems.slice(1).map((item) => (
              <motion.button
                key={item.sectionId}
                onClick={() => scrollToSection(item.sectionId)}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.9 }}
                role="menuitem"
                aria-current={
                  activeSection === item.sectionId ? "page" : undefined
                }
                className={`font-medium transition-all cursor-pointer relative group ${
                  activeSection === item.sectionId
                    ? "text-accent-light"
                    : "text-theme-secondary hover:text-accent-light"
                }`}
              >
                {item.label}

                {/* Animated underline */}
                <motion.div
                  className="absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500"
                  initial={{ width: 0 }}
                  animate={{
                    width: activeSection === item.sectionId ? "100%" : 0,
                  }}
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.3 }}
                  aria-hidden="true"
                />

                {/* Glowing dot indicator */}
                {activeSection === item.sectionId && (
                  <motion.div
                    className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-accent-primary rounded-full"
                    animate={{
                      scale: [1, 1.5, 1],
                      boxShadow: darkMode
                        ? [
                            "0 0 0 rgba(167, 139, 250, 0.7)",
                            "0 0 8px rgba(167, 139, 250, 0.7)",
                            "0 0 0 rgba(167, 139, 250, 0.7)",
                          ]
                        : [
                            "0 0 0 rgba(124, 58, 237, 0.3)",
                            "0 0 4px rgba(124, 58, 237, 0.5)",
                            "0 0 0 rgba(124, 58, 237, 0.3)",
                          ],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                    }}
                    aria-hidden="true"
                  />
                )}

                {/* Hover particles */}
                {[...Array(2)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-accent-primary rounded-full opacity-0 group-hover:opacity-100"
                    style={{
                      top: "50%",
                      left: "50%",
                    }}
                    animate={{
                      x: i === 0 ? [-20, 0] : [20, 0],
                      opacity: [0, 0.5, 0],
                    }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      delay: i * 0.2,
                    }}
                    aria-hidden="true"
                  />
                ))}
              </motion.button>
            ))}
          </div>

          {/* Right side: Theme toggle + Mobile menu button */}
          <div className="flex items-center gap-2">
            <ThemeToggle darkMode={darkMode} toggleTheme={toggleTheme} />

            {/* Mobile Hamburger Menu Button */}
            <motion.button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              whileTap={{ scale: 0.9 }}
              className="md:hidden p-2 rounded-lg glass-card"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
            >
              <div className="w-6 h-5 relative flex flex-col justify-between">
                <motion.span
                  className={`block h-0.5 w-full rounded-full ${
                    darkMode ? "bg-white" : "bg-slate-700"
                  }`}
                  animate={{
                    rotate: isMobileMenuOpen ? 45 : 0,
                    y: isMobileMenuOpen ? 9 : 0,
                  }}
                  transition={{ duration: 0.2 }}
                />
                <motion.span
                  className={`block h-0.5 w-full rounded-full ${
                    darkMode ? "bg-white" : "bg-slate-700"
                  }`}
                  animate={{
                    opacity: isMobileMenuOpen ? 0 : 1,
                    scaleX: isMobileMenuOpen ? 0 : 1,
                  }}
                  transition={{ duration: 0.2 }}
                />
                <motion.span
                  className={`block h-0.5 w-full rounded-full ${
                    darkMode ? "bg-white" : "bg-slate-700"
                  }`}
                  animate={{
                    rotate: isMobileMenuOpen ? -45 : 0,
                    y: isMobileMenuOpen ? -9 : 0,
                  }}
                  transition={{ duration: 0.2 }}
                />
              </div>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm md:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-hidden="true"
            />

            {/* Mobile Menu Panel */}
            <motion.div
              id="mobile-menu"
              role="menu"
              aria-label="Mobile navigation menu"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
              className={`absolute top-16 left-0 right-0 md:hidden border-b ${
                darkMode
                  ? "bg-[#030014]/95 border-white/10"
                  : "bg-white/95 border-slate-200"
              } backdrop-blur-lg shadow-xl`}
            >
              <div className="py-4 px-4 space-y-1">
                {navItems.map((item, index) => (
                  <motion.button
                    key={item.sectionId}
                    onClick={() => scrollToSection(item.sectionId)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    role="menuitem"
                    aria-current={
                      activeSection === item.sectionId ? "page" : undefined
                    }
                    className={`block w-full text-left px-4 py-3 rounded-lg font-medium transition-colors ${
                      activeSection === item.sectionId
                        ? darkMode
                          ? "bg-accent-primary/20 text-accent-light"
                          : "bg-purple-100 text-purple-700"
                        : darkMode
                        ? "text-white/80 hover:bg-white/5"
                        : "text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      {activeSection === item.sectionId && (
                        <span
                          className="w-2 h-2 rounded-full bg-accent-primary"
                          aria-hidden="true"
                        />
                      )}
                      {item.label}
                    </span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
