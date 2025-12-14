import {
  useState,
  useEffect,
  useRef,
  type ReactNode,
  lazy,
  Suspense,
} from "react";
import Navbar from "../components/Navbar";
import ParticleErrorBoundary from "../components/ParticleErrorBoundary";

// Lazy load StarBackground for better initial load performance
const StarBackground = lazy(() => import("../components/StarBackground"));

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  const hasUserPreference = useRef(false);

  // Initialize theme based on browser preference on first visit, or saved preference
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem("darkMode");
    if (saved !== null) {
      hasUserPreference.current = true;
      return saved === "true";
    }
    // No saved preference - use browser preference
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    return prefersDark;
  });

  // Apply theme immediately on mount and when it changes
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    // Only save to localStorage if user has explicitly changed the theme
    if (hasUserPreference.current) {
      localStorage.setItem("darkMode", darkMode.toString());
    }
  }, [darkMode]);

  // Listen to browser preference changes (only if user hasn't set a preference)
  useEffect(() => {
    if (hasUserPreference.current) return;

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = (e: MediaQueryListEvent) => {
      setDarkMode(e.matches);
    };

    // Modern browsers
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handleChange);
      return () => mediaQuery.removeEventListener("change", handleChange);
    } else {
      // Fallback for older browsers
      mediaQuery.addListener(handleChange);
      return () => mediaQuery.removeListener(handleChange);
    }
  }, []);

  const toggleTheme = () => {
    hasUserPreference.current = true;
    setDarkMode(!darkMode);
  };

  return (
    <div className="min-h-screen bg-theme-primary relative transition-colors duration-300">
      {/* Skip Links for Keyboard Navigation */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-accent-primary focus:text-white focus:font-medium focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-white"
      >
        Skip to main content
      </a>
      <a
        href="#contact"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-48 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-accent-primary focus:text-white focus:font-medium focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-white"
      >
        Skip to contact
      </a>

      <ParticleErrorBoundary>
        <Suspense fallback={null}>
          <StarBackground darkMode={darkMode} />
        </Suspense>
      </ParticleErrorBoundary>
      <Navbar darkMode={darkMode} toggleTheme={toggleTheme} />
      <main id="main-content" className="relative z-10" role="main">
        {children}
      </main>
    </div>
  );
}
