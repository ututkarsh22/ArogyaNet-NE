import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Users, FilePlus, ArrowRight, Activity } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const QuickActions = ({ onAddCase }) => {
  const { isAuthenticated, user } = useAuth();
  const isHealthWorker = isAuthenticated() && ['health_worker', 'admin', 'national_admin'].includes(user?.role);
  const isAdmin = isAuthenticated() && ['admin', 'national_admin'].includes(user?.role);

  return (
    <motion.div 
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="glass-panel card" 
      style={{ padding: '2rem' }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
        <Users size={24} color="var(--primary)" />
        <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Quick Actions</h3>
      </div>

      <div style={{ display: 'grid', gap: '1rem' }}>
        {isHealthWorker && (
          <Link to="/report">
            <motion.button
              className="btn btn-primary"
              style={{ width: '100%', justifyContent: 'space-between', padding: '1rem 1.5rem' }}
              whileHover={{ scale: 1.02, boxShadow: '0 12px 24px rgba(16, 185, 129, 0.3)' }}
              whileTap={{ scale: 0.98 }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <FilePlus size={20} />
                Report Health Issue
              </span>
              <ArrowRight size={18} />
            </motion.button>
          </Link>
        )}

        <Link to="/alerts">
          <motion.button
            className="btn"
            style={{
              width: '100%',
              background: 'var(--bg-glass)',
              border: '1px solid var(--border-color)',
              justifyContent: 'space-between',
              padding: '1rem 1.5rem'
            }}
            whileHover={{ scale: 1.02, borderColor: 'var(--primary)' }}
            whileTap={{ scale: 0.98 }}
          >
            <span>View Active Alerts</span>
            <ArrowRight size={18} />
          </motion.button>
        </Link>

        {isAdmin && (
          <Link to="/alerts">
            <motion.button
              className="btn"
              style={{
                width: '100%',
                background: 'rgba(239, 68, 68, 0.1)',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                color: '#ef4444',
                justifyContent: 'space-between',
                padding: '1rem 1.5rem',
                marginTop: '0.5rem'
              }}
              whileHover={{ scale: 1.02, background: 'rgba(239, 68, 68, 0.2)' }}
              whileTap={{ scale: 0.98 }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Activity size={20} />
                Pending Approvals
              </span>
              <ArrowRight size={18} />
            </motion.button>
          </Link>
        )}
      </div>
    </motion.div>
  );
};

export default QuickActions;
