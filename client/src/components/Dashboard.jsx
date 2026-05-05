import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { API_URL } from '../config';
import { useAuth } from '../context/AuthContext';
import ErrorBoundary from './ErrorBoundary';

// Hooks
import { useDashboardStats } from '../hooks/useDashboardStats';

// Utils
import { prepareChartData, prepareSeverityData } from '../utils/dashboardUtils';

// Dashboard Components
import HeroSection from './dashboard/HeroSection';
import StatGrid from './dashboard/StatGrid';
import IntelligenceSection from './dashboard/IntelligenceSection';
import BarChartCard from './dashboard/BarChartCard';
import PieChartCard from './dashboard/PieChartCard';
import HealthMap from './HealthMap';
import QuickReportModal from './dashboard/QuickReportModal';
import QuickActions from './dashboard/QuickActions';
import RecentUpdates from './dashboard/RecentUpdates';
import { LoadingState, ErrorState } from './dashboard/States';


const Dashboard = () => {
  const { stats, loading, refetch } = useDashboardStats();
  const { isAuthenticated, token, user } = useAuth();

  // Local states
  const [showMap, setShowMap] = useState(false);
  const [showQuickReport, setShowQuickReport] = useState(false);

  // Memoized data transformations
  const chartData = useMemo(() => prepareChartData(stats), [stats]);
  const severityData = useMemo(() => prepareSeverityData(stats), [stats]);

  // Handle quick report modal success
  const handleQuickReportSuccess = () => {
    refetch();
  };

  // Export data as CSV
  const handleExport = () => {
    if (!stats) return;
    const csvContent = "data:text/csv;charset=utf-8,"
      + "Location,Total Cases,Registered Cases\n"
      + Object.entries(stats.locations).map(([loc, data]) => 
        `${loc},${data.totalCases || data},${data.registeredCases || 0}`
      ).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "health_data_export.csv");
    document.body.appendChild(link);
    link.click();
  };

  // Delete location (admin only)
  const handleDeleteLocation = async (locationName) => {
    if (!isAuthenticated() || user?.role !== 'national_admin') {
      alert('Only National Administrators can delete location data.');
      return;
    }

    if (!window.confirm(`Are you sure you want to delete ALL reports for "${locationName}"? This action cannot be undone.`)) {
      return;
    }

    try {
      const res = await fetch(`${API_URL}/api/reports/location/${encodeURIComponent(locationName)}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (res.ok) {
        alert(`Successfully deleted reports for ${locationName}`);
        refetch();
      } else {
        const data = await res.json();
        alert(`Failed to delete: ${data.error}`);
      }
    } catch (err) {
      console.error('Error deleting location:', err);
      alert('Error connecting to server');
    }
  };

  // Render states
  if (loading) return <LoadingState />;
  if (!stats) return <ErrorState onRetry={refetch} />;

  const isNationalAdmin = user?.role === 'national_admin';
  const isHealthWorker = ['health_worker', 'admin', 'national_admin'].includes(user?.role);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <ErrorBoundary>
      <div className="container">
        <motion.div variants={containerVariants} initial="hidden" animate="visible">
          {/* Hero Section */}
          <motion.div variants={itemVariants}>
            <HeroSection />
          </motion.div>

          {/* Stats Grid */}
          <motion.div variants={itemVariants}>
            <StatGrid stats={stats} />
          </motion.div>

          {/* Intelligence & Export */}
          <motion.div variants={itemVariants}>
            <IntelligenceSection stats={stats} onExport={handleExport} />
          </motion.div>

          {/* Charts */}
          <motion.div variants={itemVariants} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
            <BarChartCard
              data={chartData}
              isNationalAdmin={isNationalAdmin}
              isHealthWorker={isHealthWorker}
              onAddClick={() => setShowQuickReport(true)}
              onDeleteLocation={handleDeleteLocation}
            />
            <PieChartCard data={severityData} />
          </motion.div>

          {/* Map Section */}
          <motion.div variants={itemVariants} style={{ marginBottom: '2.5rem' }}>
            <ErrorBoundary>
              {!showMap ? (
                <div className="glass-panel card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flex: 1 }}>
                    <div style={{
                      width: 56,
                      height: 56,
                      borderRadius: 12,
                      background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(14, 165, 233, 0.1))',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <span style={{ fontSize: '1.5rem' }}>📍</span>
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.25rem' }}>Interactive Health Map</div>
                      <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>View real-time disease distribution across regions</div>
                    </div>
                  </div>
                  <button className="btn btn-primary" onClick={() => setShowMap(true)}>Load Map</button>
                </div>
              ) : (
                <HealthMap />
              )}
            </ErrorBoundary>
          </motion.div>

          {/* Quick Actions & Recent Updates */}
          <motion.div variants={itemVariants} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
            <QuickActions />
            <RecentUpdates updates={stats.recentUpdates || []} />
          </motion.div>
        </motion.div>
      </div>

      {/* Quick Report Modal */}
      <QuickReportModal
        isOpen={showQuickReport}
        onClose={() => setShowQuickReport(false)}
        onSuccess={handleQuickReportSuccess}
      />
    </ErrorBoundary>
  );
};

export default Dashboard;
