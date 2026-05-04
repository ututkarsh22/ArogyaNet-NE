const Alert = require('../models/Alert');
const ContactGroup = require('../models/ContactGroup');
const { ROLES } = require('../auth');
const { mockBroadcast } = require('../services/broadcastService');

exports.getAlerts = async (req, res) => {
  try {
    const query = { isActive: true };
    let isPrivileged = false;

    if (req.user && [ROLES.HEALTH_WORKER, ROLES.ADMIN, ROLES.NATIONAL_ADMIN].includes(req.user.role)) {
      isPrivileged = true;
    }

    if (!isPrivileged) {
      query.status = 'approved';
    }

    const dbAlerts = await Alert.find(query)
      .sort({ createdAt: -1 })
      .populate('createdBy', 'name email')
      .populate('approvedBy', 'name');

    res.json(dbAlerts);
  } catch (error) {
    console.error('Get alerts error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.createAlert = async (req, res) => {
  try {
    const {
      location,
      level,
      message,
      channels,
      targetAudience,
      manualPhoneNumbers,
      manualEmails,
      targetGroups,
    } = req.body;

    if (!location || !level || !message) {
      return res.status(400).json({ error: 'Location, level, and message are required' });
    }

    const isAdmin = req.user.role === ROLES.ADMIN || req.user.role === ROLES.NATIONAL_ADMIN;
    const status = isAdmin ? 'approved' : 'pending';
    const approvalData = isAdmin
      ? { approvedBy: req.user.userId, approvedAt: new Date() }
      : {};

    const newAlert = await Alert.create({
      location,
      level,
      message,
      createdBy: req.user.userId,
      status,
      channels: isAdmin ? channels : [],
      targetAudience: targetAudience || 'affected_area',
      manualPhoneNumbers: manualPhoneNumbers || [],
      manualEmails: manualEmails || [],
      targetGroups: targetGroups || [],
      ...approvalData,
    });

    let populatedAlert = await Alert.findById(newAlert._id)
      .populate('createdBy', 'name email')
      .populate('approvedBy', 'name');

    if (isAdmin && channels && channels.length > 0) {
      const summary = await mockBroadcast(populatedAlert, channels, targetAudience);
      await Alert.findByIdAndUpdate(populatedAlert._id, { broadcastSummary: summary });
      populatedAlert = await Alert.findById(populatedAlert._id)
        .populate('createdBy', 'name email')
        .populate('approvedBy', 'name');
    }

    res.status(201).json(populatedAlert);
  } catch (error) {
    console.error('Create alert error:', error);
    res.status(500).json({ error: 'Server error creating alert' });
  }
};

exports.approveAlert = async (req, res) => {
  try {
    const {
      channels,
      targetAudience,
      manualPhoneNumbers,
      manualEmails,
      targetGroups,
    } = req.body;

    let alert = await Alert.findByIdAndUpdate(
      req.params.id,
      {
        status: 'approved',
        approvedBy: req.user.userId,
        approvedAt: new Date(),
        channels: channels || [],
        targetAudience: targetAudience || 'affected_area',
        manualPhoneNumbers: manualPhoneNumbers || [],
        manualEmails: manualEmails || [],
        targetGroups: targetGroups || [],
      },
      { new: true }
    );

    if (!alert) {
      return res.status(404).json({ error: 'Alert not found' });
    }

    alert = await Alert.findById(req.params.id)
      .populate('createdBy', 'name email')
      .populate('approvedBy', 'name');

    if (channels && channels.length > 0) {
      const summary = await mockBroadcast(alert, channels, targetAudience);
      await Alert.findByIdAndUpdate(alert._id, { broadcastSummary: summary });
      alert = await Alert.findById(alert._id)
        .populate('createdBy', 'name email')
        .populate('approvedBy', 'name');
    }

    res.json(alert);
  } catch (error) {
    console.error('Approve alert error:', error);
    if (error.name === 'CastError') {
      return res.status(400).json({ error: 'Invalid Alert ID format' });
    }
    res.status(500).json({ error: 'Server error approving alert' });
  }
};

exports.updateAlert = async (req, res) => {
  try {
    const { isActive } = req.body;
    let alert = await Alert.findByIdAndUpdate(
      req.params.id,
      {
        isActive,
        resolvedAt: isActive ? null : new Date(),
      },
      { new: true }
    );

    if (!alert) {
      return res.status(404).json({ error: 'Alert not found' });
    }

    alert = await Alert.findById(alert._id).populate('createdBy', 'name email');
    res.json(alert);
  } catch (error) {
    console.error('Update alert error:', error);
    res.status(500).json({ error: 'Server error updating alert' });
  }
};

exports.deleteAlert = async (req, res) => {
  try {
    const alert = await Alert.findById(req.params.id);
    if (!alert) {
      return res.status(404).json({ error: 'Alert not found' });
    }

    const isAdmin = req.user.role === ROLES.ADMIN || req.user.role === ROLES.NATIONAL_ADMIN;
    const isCreator = alert.createdBy && alert.createdBy.toString() === req.user.userId;

    if (!isAdmin) {
      if (!isCreator) {
        return res.status(403).json({ error: 'Not authorized to delete this alert' });
      }
      if (alert.status !== 'pending') {
        return res.status(403).json({ error: 'Cannot cancel an alert that is already approved or active' });
      }
    }

    await Alert.findByIdAndDelete(req.params.id);
    res.json({ message: 'Alert deleted successfully' });
  } catch (error) {
    console.error('Delete alert error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};
