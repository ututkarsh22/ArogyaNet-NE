import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Info } from 'lucide-react';

const Help = () => {
  return (
    <div className="container" style={{ padding: '3rem 0' }}>
      <div className="glass-panel card" style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
          <Info size={28} color="var(--primary)" />
          <div>
            <h1 style={{ margin: 0 }}>How this platform works</h1>
            <p style={{ margin: '0.5rem 0 0', color: 'var(--text-muted)' }}>
              A friendly overview of the dashboard and your workflow.
            </p>
          </div>
        </div>

        <section style={{ marginBottom: '1.75rem' }}>
          <h2 style={{ fontSize: '1.1rem', marginBottom: '0.75rem' }}>1. View the dashboard</h2>
          <p style={{ margin: 0, color: 'var(--text-main)' }}>
            The dashboard gives you a summary of total reports, critical cases, and monitored villages. Use the top section to understand the current health situation at a glance.
          </p>
        </section>

        <section style={{ marginBottom: '1.75rem' }}>
          <h2 style={{ fontSize: '1.1rem', marginBottom: '0.75rem' }}>2. Submit quick reports</h2>
          <p style={{ margin: 0, color: 'var(--text-main)' }}>
            Click the "Submit a report" button to add a new case. This helps keep the data fresh and improves response tracking.
          </p>
        </section>

        <section style={{ marginBottom: '1.75rem' }}>
          <h2 style={{ fontSize: '1.1rem', marginBottom: '0.75rem' }}>3. Review alerts and map details</h2>
          <p style={{ margin: 0, color: 'var(--text-main)' }}>
            Use the alerts page to monitor active health issues, and the map section to explore regional trends visually.
          </p>
        </section>

        <section style={{ marginBottom: '1.75rem' }}>
          <h2 style={{ fontSize: '1.1rem', marginBottom: '0.75rem' }}>4. Export data</h2>
          <p style={{ margin: 0, color: 'var(--text-main)' }}>
            The dashboard supports CSV export so you can share the latest numbers with your team or review them offline.
          </p>
        </section>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <Link to="/" className="btn" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
            <ArrowLeft size={16} /> Back to Dashboard
          </Link>
          <Link to="/report" className="btn btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
            Submit a report
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Help;
