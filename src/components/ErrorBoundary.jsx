import React from 'react';
import { Terminal, RefreshCw, AlertTriangle } from 'lucide-react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    // In production, errors can be logged to a telemetry service
    if (process.env.NODE_ENV !== 'production') {
      console.error("Uncaught runtime error:", error, errorInfo);
    }
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#14141C] text-[#ECE7DD] flex flex-col items-center justify-center p-6 text-center font-mono">
          <div className="max-w-md w-full p-8 rounded-2xl bg-[#1A1A24] border border-white/15 shadow-2xl space-y-6">
            <div className="w-12 h-12 rounded-xl bg-coral/10 border border-coral/30 flex items-center justify-center mx-auto text-coral">
              <AlertTriangle className="w-6 h-6" />
            </div>

            <div>
              <div className="text-xs font-bold text-coral uppercase tracking-widest mb-1">
                SYSTEM_INTERRUPT // RUNTIME_EXCEPTION
              </div>
              <h1 className="font-display font-black text-2xl text-white">
                Something interrupted the build stream.
              </h1>
            </div>

            <p className="text-xs text-ink-muted leading-relaxed">
              An unexpected runtime state was encountered. The system kernel has safely isolated the view.
            </p>

            <button
              onClick={this.handleReload}
              className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-cobalt hover:bg-cobalt-hover text-white text-xs font-bold transition-all shadow-glow-cobalt active:scale-95"
            >
              <RefreshCw className="w-4 h-4" />
              <span>REBOOT KERNEL</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
