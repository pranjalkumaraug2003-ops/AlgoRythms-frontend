import React from 'react';

// Top-level safety net. React unmounts the whole tree if any component throws
// during render — without a boundary that means a blank white page. This
// catches those errors and shows a recoverable screen instead.
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    // Keep a breadcrumb in the console; a real error tracker (e.g. Sentry)
    // would report here.
    console.error('Uncaught UI error:', error, info);
  }

  handleReset = () => {
    this.setState({ hasError: false });
    window.location.assign('/main');
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#050505] flex items-center justify-center text-white p-6 text-center">
          <div className="max-w-md">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center">
              <svg className="w-10 h-10 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
              </svg>
            </div>
            <h1 className="text-2xl font-black mb-2 tracking-tight">Something went wrong</h1>
            <p className="text-white/50 mb-8 text-sm leading-relaxed">
              The page hit an unexpected error. You can reload and keep going.
            </p>
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() => window.location.reload()}
                className="px-6 py-3 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-all font-bold text-sm"
              >
                Reload
              </button>
              <button
                onClick={this.handleReset}
                className="px-6 py-3 bg-[#1db954] text-black rounded-full hover:bg-[#1ed760] transition-all font-black text-sm"
              >
                Back to Home
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
