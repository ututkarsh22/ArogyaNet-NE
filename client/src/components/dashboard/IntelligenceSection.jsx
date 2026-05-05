import { motion } from 'framer-motion';
import { Download, Sparkles } from 'lucide-react';
import { getRiskColor, getRiskLevel } from '../../utils/dashboardUtils';

const IntelligenceSection = ({ stats, onExport }) => {
  const riskLevel = getRiskLevel(stats);
  const riskColor = getRiskColor(riskLevel);

  const getRecommendations = () => {
    if (stats.totalReports > 50 || stats.highSeverity > 10) {
      return ['Deploy rapid response teams immediately.', 'Verify water quality logs for current week.'];
    }
    if (stats.totalReports > 20 || stats.highSeverity > 3) {
      return ['Increase surveillance frequency and alert local staff.', 'Verify water quality logs for current week.'];
    }
    return ['Maintain routine surveillance protocols.', 'Verify water quality logs for current week.'];
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem', marginBottom: '2.5rem' }}>
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="glass-panel card"
        style={{
          padding: '2rem',
          position: 'relative',
          overflow: 'hidden',
          background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.05), rgba(14, 165, 233, 0.05))'
        }}
      >
        <div style={{ position: 'absolute', top: 0, right: 0, padding: '1rem' }}>
          <Sparkles size={24} color="#f59e0b" style={{ opacity: 0.5 }} />
        </div>
        <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ fontSize: '1.5rem' }}>🧠</span> System Intelligence
        </h3>
        <div style={{ display: 'flex', gap: '2rem' }}>
          <div>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Predicted Risk Level</p>
            <p style={{ fontSize: '1.5rem', fontWeight: 800, color: riskColor }}>
              {riskLevel}
            </p>
          </div>
          <div style={{ flex: 1, borderLeft: '1px solid var(--border-color)', paddingLeft: '2rem' }}>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Recommended Actions</p>
            <ul style={{ paddingLeft: '1rem', margin: 0, fontSize: '0.95rem', color: 'var(--text-main)', lineHeight: 1.6 }}>
              {getRecommendations().map((rec, idx) => (
                <li key={idx}>{rec}</li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="glass-panel card"
        style={{
          padding: '2rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center'
        }}
      >
        <div style={{ marginBottom: '1rem', padding: '1rem', background: 'var(--bg-main)', borderRadius: '50%' }}>
          <Download size={32} color="var(--primary)" />
        </div>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.5rem' }}>Export Data</h3>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Download comprehensive report CSV.</p>
        <button onClick={onExport} className="btn" style={{ border: '1px solid var(--border-color)', width: '100%' }}>
          Download Now
        </button>
      </motion.div>
    </div>
  );
};

export default IntelligenceSection;
