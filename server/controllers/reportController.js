const Report = require('../models/Report');
const { ROLES } = require('../auth');

exports.getReports = async (req, res) => {
  try {
    const reports = await Report.find()
      .populate('userId', 'name email')
      .sort({ timestamp: -1 });
    res.json(reports);
  } catch (error) {
    console.error('Get reports error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.createReport = async (req, res) => {
  try {
    const {
      state,
      location,
      symptoms,
      waterSource,
      severity,
      notes,
      count = 1,
      registeredCases = 0,
    } = req.body;

    if (!location || !symptoms || !waterSource) {
      return res.status(400).json({
        error: 'Missing required fields: location, symptoms, and waterSource are required',
      });
    }

    const numCases = parseInt(count) || 1;
    const registeredCasesNum = parseInt(registeredCases) || 0;
    const newReports = [];

    for (let i = 0; i < numCases; i += 1) {
      const newReport = await Report.create({
        userId: req.user.userId,
        state: state || 'Assam',
        location,
        symptoms: Array.isArray(symptoms) ? symptoms : [symptoms],
        waterSource,
        severity: severity || 'Low',
        notes: notes || '',
        registeredCases: registeredCasesNum,
      });
      newReports.push(newReport);
    }

    const populatedReports = await Report.find({
      _id: { $in: newReports.map((r) => r._id) },
    }).populate('userId', 'name email');

    res.status(201).json(
      numCases === 1
        ? populatedReports[0]
        : {
            message: `Added ${numCases} cases successfully`,
            reports: populatedReports,
          }
    );
  } catch (error) {
    console.error('Create report error:', error);
    res.status(500).json({ error: 'Server error creating report' });
  }
};

exports.deleteReportsByLocation = async (req, res) => {
  try {
    const { location } = req.params;
    const result = await Report.deleteMany({
      location: { $regex: new RegExp(`^${location}$`, 'i') },
    });

    if (result.deletedCount === 0) {
      return res.status(404).json({ error: 'No reports found for this location' });
    }

    res.json({
      message: `Successfully removed village and ${result.deletedCount} associated reports`,
    });
  } catch (error) {
    console.error('Delete location error:', error);
    res.status(500).json({ error: 'Server error deleting location' });
  }
};

exports.getMapData = async (req, res) => {
  try {
    const reports = await Report.find()
      .select('location state symptoms waterSource severity timestamp registeredCases -_id')
      .sort({ timestamp: -1 });
    res.json(reports);
  } catch (error) {
    console.error('Get map data error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};
