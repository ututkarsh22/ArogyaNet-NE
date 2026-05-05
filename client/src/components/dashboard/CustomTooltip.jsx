import { Trash2 } from 'lucide-react';

const CustomTooltip = ({ active, payload, label, isNationalAdmin }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        backgroundColor: 'var(--bg-card)',
        border: '1px solid var(--border-color)',
        borderRadius: '12px',
        padding: '12px',
        boxShadow: '0 8px 24px rgba(0,0,0,0.2)'
      }}>
        <p style={{ fontWeight: 700, marginBottom: '0.5rem' }}>{label}</p>
        <p style={{ color: '#10b981', fontSize: '0.9rem' }}>
          Total Cases: <span style={{ fontWeight: 600 }}>{payload[0].value}</span>
        </p>
        <p style={{ color: '#0ea5e9', fontSize: '0.9rem' }}>
          Registered: <span style={{ fontWeight: 600 }}>{payload[1].value}</span>
        </p>
        {isNationalAdmin && (
          <div style={{
            marginTop: '0.8rem',
            paddingTop: '0.5rem',
            borderTop: '1px solid var(--border-color)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            color: '#ef4444',
            fontSize: '0.8rem'
          }}>
            <Trash2 size={12} />
            <span>Click bar to delete location</span>
          </div>
        )}
      </div>
    );
  }
  return null;
};

export default CustomTooltip;
