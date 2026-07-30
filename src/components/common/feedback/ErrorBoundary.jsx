import React, { Component } from 'react';
import { AlertOctagon, RefreshCw } from 'lucide-react';
import Button from '../ui/Button';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ errorInfo });
    console.error('Uncaught Application Error:', error, errorInfo);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-slate-900 text-white">
          <div className="max-w-md w-full p-8 rounded-2xl bg-slate-800 border border-slate-700 shadow-2xl text-center">
            <div className="w-14 h-14 rounded-2xl bg-rose-500/20 text-rose-500 flex items-center justify-center mx-auto mb-4">
              <AlertOctagon className="w-8 h-8" />
            </div>
            <h1 className="text-xl font-bold">Something went wrong</h1>
            <p className="text-xs text-slate-400 mt-2 mb-6">
              An unexpected runtime error occurred. Please refresh the page or contact system administration if the issue persists.
            </p>
            {this.state.error && (
              <pre className="text-[10px] text-rose-400 bg-slate-950 p-3 rounded-lg text-left overflow-x-auto mb-6 max-h-32">
                {this.state.error.toString()}
              </pre>
            )}
            <Button icon={RefreshCw} onClick={this.handleReload} className="w-full">
              Reload Application
            </Button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
