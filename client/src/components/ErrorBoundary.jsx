import React from 'react';
import { AlertTriangle } from 'lucide-react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Component Error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="glass-panel card" style={{ 
          height: '100%', 
          minHeight: '300px', 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center', 
          justifyContent: 'center', 
          color: '#ef4444', 
          gap: '1rem' 
        }}>
          <AlertTriangle size={48} />
          <p>Something went wrong with this component.</p>
          <button 
            onClick={() => this.setState({ hasError: false })} 
            className="btn btn-primary" 
            style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
          >
            Try Again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
