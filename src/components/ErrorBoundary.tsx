import { Component, type ErrorInfo, type ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export default class ErrorBoundary extends Component<Props, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Uncaught error:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center px-5 text-center">
          <h1 className="mb-4 text-4xl font-bold text-accent">Something went wrong</h1>
          <p className="mb-8 max-w-md text-soft">An unexpected error occurred. Try reloading the page.</p>
          <button onClick={() => (window.location.href = "/")} className="btn-primary">
            Back to home
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
