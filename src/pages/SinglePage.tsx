import { lazy, Suspense } from "react";
import Hero from "../components/Hero";

// Lazy load sections below the fold for better initial load performance
const About = lazy(() => import("../components/About"));
const Achievements = lazy(() => import("../components/Achievements"));
const Skills = lazy(() => import("../components/Skills"));
const Projects = lazy(() => import("../components/Projects"));
const Timeline = lazy(() => import("../components/Timeline"));
const Contact = lazy(() => import("../components/Contact"));
const Footer = lazy(() => import("../components/Footer"));

// Minimal loading placeholder for sections
const SectionPlaceholder = () => (
  <div className="py-20 flex items-center justify-center">
    <div className="w-8 h-8 border-2 border-accent-primary border-t-transparent rounded-full animate-spin" />
  </div>
);

export default function SinglePage() {
  return (
    <>
      {/* Hero loads immediately - above the fold */}
      <Hero />

      {/* Lazy loaded sections - below the fold */}
      <Suspense fallback={<SectionPlaceholder />}>
        <About />
      </Suspense>
      <Suspense fallback={<SectionPlaceholder />}>
        <Achievements />
      </Suspense>
      <Suspense fallback={<SectionPlaceholder />}>
        <Skills />
      </Suspense>
      <Suspense fallback={<SectionPlaceholder />}>
        <Projects />
      </Suspense>
      <Suspense fallback={<SectionPlaceholder />}>
        <Timeline />
      </Suspense>
      <Suspense fallback={<SectionPlaceholder />}>
        <Contact />
      </Suspense>
      <Suspense fallback={<SectionPlaceholder />}>
        <Footer />
      </Suspense>
    </>
  );
}
