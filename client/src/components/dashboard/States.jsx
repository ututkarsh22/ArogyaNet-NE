import { AlertTriangle } from 'lucide-react';

export const LoadingState = () => (
  <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
    <div style={{
      display: 'inline-block',
      width: '50px',
      height: '50px',
      border: '4px solid var(--bg-glass)',
      borderTop: '4px solid var(--primary)',
      borderRadius: '50%',
      animation: 'spin 1s linear infinite'
    }}>
    </div>
    <p style={{ marginTop: '1rem', color: 'var(--text-muted)' }}>Loading dashboard...</p>
    <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
  </div>
);

export const ErrorState = ({ onRetry }) => (
  <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
    <AlertTriangle size={64} color="var(--primary)" />
    <p style={{ marginTop: '1rem', fontSize: '1.2rem', fontWeight: 600 }}>Error loading data</p>
    <button onClick={onRetry} className="btn btn-primary" style={{ marginTop: '1.5rem' }}>
      Retry
    </button>
  </div>
);
