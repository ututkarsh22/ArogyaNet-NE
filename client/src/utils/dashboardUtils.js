// Transform stats data into chart-friendly format
export const prepareChartData = (stats) => {
  if (!stats || !stats.locations || typeof stats.locations !== 'object') {
    return [];
  }

  try {
    return Object.entries(stats.locations)
      .map(([name, data]) => {
        const totalCases = typeof data === 'number' ? data : (data.totalCases || data.cases || 0);
        const registeredCases = typeof data === 'object' ? (data.registeredCases || 0) : 0;

        return {
          name: String(name || 'Unknown').trim(),
          cases: Math.max(0, Number(totalCases) || 0),
          registered: Math.max(0, Number(registeredCases) || 0)
        };
      })
      .filter(item => item.cases > 0)
      .sort((a, b) => b.cases - a.cases)
      .slice(0, 10);
  } catch (error) {
    console.error('Error preparing chart data:', error);
    return [];
  }
};

// Transform severity data for pie chart
export const prepareSeverityData = (stats) => {
  if (!stats) return [];

  try {
    const high = Math.max(0, Number(stats.highSeverity) || 0);
    const total = Math.max(0, Number(stats.totalReports) || 0);
    const remaining = Math.max(0, total - high);
    const medium = Math.floor(remaining / 2);
    const low = Math.ceil(remaining / 2);

    return [
      { name: 'High', value: high, color: '#ef4444' },
      { name: 'Medium', value: medium, color: '#f59e0b' },
      { name: 'Low', value: low, color: '#10b981' },
    ].filter(item => item.value > 0);
  } catch (error) {
    console.error('Error preparing severity data:', error);
    return [];
  }
};

// Determine risk level based on stats
export const getRiskLevel = (stats) => {
  if (!stats) return 'STABLE';
  if (stats.totalReports > 50 || stats.highSeverity > 10) return 'CRITICAL';
  if (stats.totalReports > 20 || stats.highSeverity > 3) return 'ELEVATED';
  return 'STABLE';
};

// Get risk color based on level
export const getRiskColor = (riskLevel) => {
  const colors = {
    CRITICAL: '#ef4444',
    ELEVATED: '#f59e0b',
    STABLE: '#10b981'
  };
  return colors[riskLevel] || colors.STABLE;
};

// Format time difference
export const getTimeAgo = (dateString) => {
  const seconds = Math.floor((new Date() - new Date(dateString)) / 1000);
  let interval = seconds / 3600;
  if (interval > 1) return Math.floor(interval) + 'h ago';
  interval = seconds / 60;
  if (interval > 1) return Math.floor(interval) + 'm ago';
  return Math.floor(seconds) + 's ago';
};
