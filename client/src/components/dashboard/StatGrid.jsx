import { Activity, AlertTriangle, Droplets } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import StatCard from '../dashboard/StatCard';

const StatGrid = ({ stats }) => {
  const navigate = useNavigate();

  return (
    <div className="dashboard-grid" style={{ marginBottom: '2.5rem' }}>
      <StatCard
        icon={Activity}
        label="Total Reports"
        value={stats.totalReports}
        bgColor="rgba(16, 185, 129, 0.1)"
        color="#10b981"
        onClick={() => navigate('/village-reports')}
      />
      <StatCard
        icon={AlertTriangle}
        label="Critical Cases"
        value={stats.highSeverity}
        bgColor="rgba(239, 68, 68, 0.1)"
        color="#ef4444"
      />
      <StatCard
        icon={Droplets}
        label="Monitored Villages"
        value={Object.keys(stats.locations || {}).length}
        bgColor="rgba(14, 165, 233, 0.1)"
        color="#0ea5e9"
      />
    </div>
  );
};

export default StatGrid;
