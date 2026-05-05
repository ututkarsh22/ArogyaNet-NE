import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Plus, AlertTriangle, Download } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const introSteps = [
  {
    title: 'Understand the dashboard',
    description: 'See the latest reports, alerts, and region status at a glance.',
    icon: MapPin
  },
  {
    title: 'Submit a report',
    description: 'Add a quick health case report for any village in your region.',
    icon: Plus
  },
  {
    title: 'Track alerts',
    description: 'Monitor active health alerts and response activity.',
    icon: AlertTriangle
  },
  {
    title: 'Download insights',
    description: 'Export current data for review or offline sharing.',
    icon: Download
  }
];

const DashboardIntro = ({ onAddReport, onViewMap, onExport }) => {
  const { user, isAuthenticated } = useAuth();
  const userName = user?.name || 'User';

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel card"
      style={{ padding: '2rem', marginBottom: '2rem' }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
          <div style={{ maxWidth: '640px' }}>
            <p style={{ margin: 0, color: 'var(--text-muted)', fontWeight: 600 }}>Welcome back{isAuthenticated() ? `, ${userName}` : ''}.</p>
            <h2 style={{ margin: '0.5rem 0', fontSize: '2rem', lineHeight: 1.15 }}>Start with the most important health insights first.</h2>
            <p style={{ margin: 0, color: 'var(--text-main)', fontSize: '1rem', maxWidth: '600px' }}>
              This dashboard helps you spot disease trends, report new cases, and act quickly. Follow the guided steps to begin your workflow.
            </p>
          </div>
          <div style={{ display: 'grid', gap: '0.75rem', minWidth: '220px' }}>
            <button onClick={onAddReport} className="btn btn-primary" style={{ width: '100%' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                <Plus size={16} /> Submit a report
              </span>
            </button>
            <button onClick={onViewMap} className="btn" style={{ width: '100%', border: '1px solid var(--border-color)' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                <MapPin size={16} /> View Health Map
              </span>
            </button>
            <button onClick={onExport} className="btn" style={{ width: '100%', border: '1px solid var(--border-color)' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                <Download size={16} /> Export data
              </span>
            </button>
          </div>
        </div>

        <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))' }}>
          {introSteps.map(({ title, description, icon: Icon }) => (
            <div key={title} className="glass-panel card" style={{ padding: '1rem', border: '1px solid var(--border-color)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <div style={{ width: 36, height: 36, display: 'grid', placeItems: 'center', borderRadius: '12px', background: 'rgba(16, 185, 129, 0.12)' }}>
                  <Icon size={18} color="var(--primary)" />
                </div>
                <h4 style={{ margin: 0, fontSize: '1rem' }}>{title}</h4>
              </div>
              <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.95rem' }}>{description}</p>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', padding: '1rem 1.25rem', borderRadius: '1rem', background: 'rgba(16, 185, 129, 0.06)', border: '1px solid rgba(16, 185, 129, 0.15)' }}>
          <div>
            <p style={{ margin: 0, fontSize: '0.95rem', color: 'var(--text-muted)' }}>First time here?</p>
            <p style={{ margin: '0.25rem 0 0', fontWeight: 700 }}>Follow the quick actions and explore the map to get started.</p>
          </div>
          <Link to="/help" className="btn" style={{ border: '1px solid var(--border-color)', padding: '0.85rem 1rem' }}>
            Learn how it works <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </motion.section>
  );
};

export default DashboardIntro;
