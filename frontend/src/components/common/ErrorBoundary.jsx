import React from 'react';
import { AlertCircle, RefreshCw, Home } from 'lucide-react';

/**
 * Standard React Error Boundary component
 * Catches JavaScript errors anywhere in the child component tree,
 * logs those errors, and displays a user-friendly fallback UI.
 */
export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    // Update state so the next render will show the fallback UI
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    // Log the error to console or an external reporting service (e.g., Sentry)
    console.error('ErrorBoundary caught an unhandled error:', error, errorInfo);
    this.setState({ errorInfo });
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div 
          role="alert" 
          aria-live="assertive"
          className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 py-16 bg-cream-100"
        >
          <div className="w-16 h-16 bg-red-100 text-red-600 rounded-3xl flex items-center justify-center mb-6 shadow-sm">
            <AlertCircle className="w-8 h-8" />
          </div>

          <span className="text-cta-500 font-bold uppercase tracking-widest text-xs mb-2">
            System Notice
          </span>

          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-brown-900 mb-4 max-w-md">
            Something went unexpectedly wrong
          </h1>

          <p className="text-sm text-brown-600 max-w-md mb-8 leading-relaxed">
            We experienced a temporary hitch while preparing your companion dossier. 
            Our team has been notified. Please try refreshing or return to the main showcase.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-3">
            <button
              onClick={this.handleReset}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-cta-500 hover:bg-cta-600 text-white font-bold text-xs px-6 py-3 rounded-full shadow-md hover:shadow-lg transition-all focus-visible:ring-2 focus-visible:ring-cta-500 focus-visible:outline-none"
            >
              <RefreshCw className="w-4 h-4" /> Try Again
            </button>
            <a
              href="/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-brown-300 hover:bg-cream-200 text-brown-800 font-bold text-xs px-6 py-3 rounded-full transition-all focus-visible:ring-2 focus-visible:ring-cta-500 focus-visible:outline-none"
            >
              <Home className="w-4 h-4" /> Return to Home
            </a>
          </div>

          {/* Development error drawer for troubleshooting */}
          {process.env.NODE_ENV !== 'production' && this.state.error && (
            <div className="mt-8 p-4 bg-red-50 border border-red-200 rounded-2xl max-w-2xl text-left overflow-auto text-xs font-mono text-red-900 max-h-48">
              <p className="font-bold mb-1">{this.state.error.toString()}</p>
              <pre className="text-[10px] text-red-700 whitespace-pre-wrap">
                {this.state.errorInfo?.componentStack}
              </pre>
            </div>
          )}
        </div>
      );
    }

    return this.props.children;
  }
}
