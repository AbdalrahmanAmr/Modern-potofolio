import { useState } from "react";

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  onError?: () => void;
  fallback?: React.ReactNode;
}

/**
 * OptimizedImage component that:
 * 1. Uses native lazy loading
 * 2. Provides loading state with smooth fade-in
 * 3. Handles error fallback gracefully
 */
const OptimizedImage = ({
  src,
  alt,
  className = "",
  onError,
  fallback,
}: OptimizedImageProps) => {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const handleError = () => {
    setHasError(true);
    onError?.();
  };

  const handleLoad = () => {
    setIsLoaded(true);
  };

  if (hasError && fallback) {
    return <>{fallback}</>;
  }

  return (
    <img
      src={src}
      alt={alt}
      className={`${className} ${
        !isLoaded ? "opacity-0" : "opacity-100"
      } transition-opacity duration-300`}
      loading="lazy"
      decoding="async"
      onError={handleError}
      onLoad={handleLoad}
    />
  );
};

export default OptimizedImage;
