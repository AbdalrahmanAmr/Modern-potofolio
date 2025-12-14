interface LogoProps {
  className?: string;
}

/**
 * AE Developer Monogram Logo
 * Stylized "A" and "E" letters with stroke design
 * Uses purple gradient to match website theme
 */
const Logo = ({ className }: LogoProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 64 64"
    width="64"
    height="64"
    fill="none"
    strokeWidth="4"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <defs>
      <linearGradient id="logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#7c3aed" stopOpacity="1" />
        <stop offset="50%" stopColor="#8b5cf6" stopOpacity="1" />
        <stop offset="100%" stopColor="#a78bfa" stopOpacity="1" />
      </linearGradient>
    </defs>

    <title>AE Developer Monogram</title>

    <path d="M12 44 L32 8 L52 44" stroke="url(#logo-gradient)" />

    <line x1="22" y1="28" x2="42" y2="28" stroke="url(#logo-gradient)" />

    <polyline points="52 44 32 44 32 28 48 28" stroke="url(#logo-gradient)" />

    <line
      x1="20"
      y1="56"
      x2="44"
      y2="56"
      strokeWidth="5"
      stroke="url(#logo-gradient)"
    />
  </svg>
);

export default Logo;
