const Report = require('../models/Report');
const Alert = require('../models/Alert');

exports.getStats = async (req, res) => {
  try {
    const totalReports = await Report.countDocuments();
    const highSeverity = await Report.countDocuments({ severity: 'High' });

    const locationStats = await Report.aggregate([
      {
        $group: {
          _id: '$location',
          totalCases: { $sum: 1 },
          registeredCases: { $sum: '$registeredCases' },
        },
      },
    ]);

    const locations = {};
    locationStats.forEach((stat) => {
      locations[stat._id] = {
        totalCases: stat.totalCases,
        registeredCases: stat.registeredCases,
      };
    });

    const recentReports = await Report.find().sort({ timestamp: -1 }).limit(2);
    const recentAlerts = await Alert.find().sort({ createdAt: -1 }).limit(2);

    const updates = [
      ...recentReports.map((r) => ({
        type: 'report',
        title: `New Report in ${r.location}`,
        desc: `${r.severity} severity case reported with ${r.symptoms?.[0] || 'symptoms'}`,
        time: r.timestamp,
        severity: r.severity,
      })),
      ...recentAlerts.map((a) => ({
        type: 'alert',
        title: `${a.level} Alert: ${a.location}`,
        desc: a.message,
        time: a.createdAt,
        severity: a.level,
      })),
    ]
      .sort((a, b) => new Date(b.time) - new Date(a.time))
      .slice(0, 2);

    res.json({
      totalReports,
      highSeverity,
      locations,
      recentUpdates: updates,
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};
