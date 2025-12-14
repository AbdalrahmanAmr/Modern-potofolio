import { Component, type ReactNode } from "react";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

/**
 * Error boundary specifically for StarBackground/particle components.
 * Gracefully handles WebGL or particle initialization failures.
 */
class ParticleErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    // Log error for debugging (could send to error tracking service)
    console.warn("StarBackground failed to load:", error.message);
    console.debug("Error details:", errorInfo.componentStack);
  }

  render(): ReactNode {
    if (this.state.hasError) {
      // Return fallback or a subtle gradient background
      if (this.props.fallback) {
        return this.props.fallback;
      }

      // Default fallback: subtle animated gradient
      return (
        <div
          className="fixed inset-0 pointer-events-none z-[1]"
          role="presentation"
          aria-hidden="true"
          style={{
            background: `
              radial-gradient(ellipse at 20% 20%, rgba(124, 58, 237, 0.1) 0%, transparent 50%),
              radial-gradient(ellipse at 80% 80%, rgba(6, 182, 212, 0.1) 0%, transparent 50%)
            `,
          }}
        />
      );
    }

    return this.props.children;
  }
}

export default ParticleErrorBoundary;
