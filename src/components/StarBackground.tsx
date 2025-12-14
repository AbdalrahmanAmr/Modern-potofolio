import { useEffect, useState, useMemo } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { ISourceOptions } from "@tsparticles/engine";

interface StarBackgroundProps {
  darkMode: boolean;
}

const StarBackground = ({ darkMode }: StarBackgroundProps) => {
  const [isMobile, setIsMobile] = useState(false);
  const [engineReady, setEngineReady] = useState(false);

  // Initialize the particles engine once
  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setEngineReady(true);
    });
  }, []);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Theme-aware colors
  const themeColors = useMemo(
    () => ({
      // Dark Mode: White/Cyan glowing stars
      dark: {
        staticStars: ["#ffffff", "#22d3ee"],
        staticOpacity: { min: 0.7, max: 0.9 },
        constellationNodes: ["#a855f7", "#7c3aed", "#00bcd4"],
        constellationOpacity: { min: 0.6, max: 1 },
        linkColor: "rgba(168, 85, 247, 0.3)",
        linkOpacity: 0.15,
      },
      // Light Mode: Slate network diagram look
      light: {
        staticStars: ["#64748b", "#475569"],
        staticOpacity: { min: 0.3, max: 0.5 },
        constellationNodes: ["#7c3aed", "#6366f1", "#8b5cf6"],
        constellationOpacity: { min: 0.4, max: 0.7 },
        linkColor: "rgba(100, 116, 139, 0.25)",
        linkOpacity: 0.12,
      },
    }),
    []
  );

  const colors = darkMode ? themeColors.dark : themeColors.light;

  // Optimized particle counts for better performance
  const staticStarsCount = isMobile ? 50 : 150;
  const constellationCount = isMobile ? 15 : 25;

  const staticStarsOptions: ISourceOptions = useMemo(
    () => ({
      background: {
        color: {
          value: "transparent",
        },
      },
      fpsLimit: 30,
      particles: {
        number: {
          value: staticStarsCount,
          density: {
            enable: true,
            width: 800,
            height: 800,
          },
        },
        color: {
          value: colors.staticStars,
        },
        shape: {
          type: "circle",
        },
        opacity: {
          value: colors.staticOpacity,
        },
        size: {
          value: { min: 1, max: 2 },
        },
        move: {
          enable: false,
        },
        links: {
          enable: false,
        },
      },
      interactivity: {
        events: {
          onHover: {
            enable: false,
          },
          onClick: {
            enable: false,
          },
        },
      },
      detectRetina: true,
    }),
    [colors.staticStars, colors.staticOpacity, staticStarsCount]
  );

  const constellationOptions: ISourceOptions = useMemo(
    () => ({
      background: {
        color: {
          value: "transparent",
        },
      },
      fpsLimit: 30,
      particles: {
        number: {
          value: constellationCount,
          density: {
            enable: true,
            width: 800,
            height: 800,
          },
        },
        color: {
          value: colors.constellationNodes,
        },
        shape: {
          type: "circle",
        },
        opacity: {
          value: colors.constellationOpacity,
        },
        size: {
          value: { min: 3, max: 4 },
        },
        move: {
          enable: true,
          speed: { min: 0.1, max: 0.3 },
          direction: "none",
          random: true,
          straight: false,
          outModes: {
            default: "out",
          },
        },
        links: {
          enable: true,
          distance: 200,
          color: {
            value: colors.linkColor,
          },
          opacity: colors.linkOpacity,
          width: 1,
        },
      },
      interactivity: {
        detectsOn: "canvas",
        events: {
          onHover: {
            enable: false,
          },
          resize: {
            enable: true,
          },
        },
      },
      detectRetina: true,
    }),
    [
      colors.constellationNodes,
      colors.constellationOpacity,
      colors.linkColor,
      colors.linkOpacity,
      constellationCount,
    ]
  );

  if (!engineReady) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 pointer-events-none z-[1] transition-opacity duration-500"
      role="presentation"
      aria-hidden="true"
    >
      {/* Static Stars Layer (Background) - High density starfield */}
      <Particles
        id="static-stars"
        className="absolute inset-0"
        options={staticStarsOptions}
      />

      {/* Constellation Network Layer (Foreground) - Low density with connections */}
      <Particles
        id="constellation-network"
        className="absolute inset-0"
        options={constellationOptions}
      />
    </div>
  );
};

export default StarBackground;
