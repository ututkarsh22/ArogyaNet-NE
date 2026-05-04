const ContactGroup = require('../models/ContactGroup');
const { ROLES } = require('../auth');

exports.getContacts = async (req, res) => {
  try {
    const query = {};
    if (req.user.role !== ROLES.ADMIN && req.user.role !== ROLES.NATIONAL_ADMIN) {
      query.createdBy = req.user.userId;
    }
    const groups = await ContactGroup.find(query).sort({ createdAt: -1 });
    res.json(groups);
  } catch (error) {
    console.error('Get contact groups error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.createContactGroup = async (req, res) => {
  try {
    const { name, type, contacts, description } = req.body;
    if (!name || !contacts || !Array.isArray(contacts) || contacts.length === 0) {
      return res.status(400).json({ error: 'Name and a list of contacts are required' });
    }

    const newGroup = await ContactGroup.create({
      name,
      type: type || 'mixed',
      contacts: contacts.map((c) => c.trim()).filter(Boolean),
      description,
      createdBy: req.user.userId,
    });

    res.status(201).json(newGroup);
  } catch (error) {
    console.error('Create contact group error:', error);
    res.status(500).json({ error: 'Server error creating group' });
  }
};

exports.deleteContactGroup = async (req, res) => {
  try {
    const group = await ContactGroup.findById(req.params.id);
    if (!group) {
      return res.status(404).json({ error: 'Group not found' });
    }

    const isAdmin = req.user.role === ROLES.ADMIN || req.user.role === ROLES.NATIONAL_ADMIN;
    if (!isAdmin && group.createdBy.toString() !== req.user.userId) {
      return res.status(403).json({ error: 'Not authorized to delete this group' });
    }

    await ContactGroup.findByIdAndDelete(req.params.id);
    res.json({ message: 'Group deleted successfully' });
  } catch (error) {
    console.error('Delete contact group error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};
