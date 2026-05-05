import { motion } from 'framer-motion';
import { Clock, AlertTriangle, Droplets } from 'lucide-react';
import { getTimeAgo } from '../../utils/dashboardUtils';

const RecentUpdates = ({ updates }) => {
  return (
    <motion.div 
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="glass-panel card" 
      style={{ padding: '2rem' }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
        <Clock size={24} color="var(--primary)" />
        <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Recent Updates</h3>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {updates && updates.length > 0 ? (
          updates.map((update, index) => {
            const isAlert = update.type === 'alert';
            return (
              <div 
                key={index} 
                style={{
                  display: 'flex',
                  gap: '1rem',
                  alignItems: 'center',
                  padding: '1rem',
                  background: 'var(--bg-glass)',
                  borderRadius: '0.75rem',
                  border: '1px solid var(--border-color)'
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: '50%',
                    background: isAlert ? 'rgba(239, 68, 68, 0.1)' : 'rgba(16, 185, 129, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  {isAlert ? (
                    <AlertTriangle size={20} color="#ef4444" />
                  ) : (
                    <Droplets size={20} color="#10b981" />
                  )}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.95rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                    {update.title}
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    {update.desc}
                  </div>
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', flexShrink: 0 }}>
                  {getTimeAgo(update.time)}
                </div>
              </div>
            );
          })
        ) : (
          <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
            <p>No recent reports or alerts.</p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default RecentUpdates;
