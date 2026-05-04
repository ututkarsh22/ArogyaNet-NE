const SupportTicket = require('../models/SupportTicket');
const { ROLES } = require('../auth');

exports.createTicket = async (req, res) => {
  try {
    const { message, type } = req.body;
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const ticket = await SupportTicket.create({
      userId: req.user.userId,
      message,
      type: type || 'support',
      messages: [
        {
          senderId: req.user.userId,
          text: message,
        },
      ],
    });

    res.status(201).json(ticket);
  } catch (error) {
    console.error('Create ticket error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.getTickets = async (req, res) => {
  try {
    const query = {};
    if (req.user.role !== ROLES.ADMIN && req.user.role !== ROLES.NATIONAL_ADMIN) {
      query.userId = req.user.userId;
    }

    const tickets = await SupportTicket.find(query)
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });

    res.json(tickets);
  } catch (error) {
    console.error('Get tickets error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.replyTicket = async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) {
      return res.status(400).json({ error: 'Message text is required' });
    }

    const ticket = await SupportTicket.findById(req.params.id);
    if (!ticket) {
      return res.status(404).json({ error: 'Ticket not found' });
    }

    const isAdmin = req.user.role === ROLES.ADMIN || req.user.role === ROLES.NATIONAL_ADMIN;
    if (!isAdmin && ticket.userId.toString() !== req.user.userId) {
      return res.status(403).json({ error: 'Not authorized' });
    }

    ticket.messages.push({
      senderId: req.user.userId,
      text,
      timestamp: new Date(),
    });

    const updatedStatus = isAdmin && ticket.status === 'open' ? 'in_progress' : ticket.status;
    const updatedTicket = await SupportTicket.findByIdAndUpdate(
      req.params.id,
      {
        messages: ticket.messages,
        status: updatedStatus,
      },
      { new: true }
    );

    if (!updatedTicket) {
      return res.status(404).json({ error: 'Ticket not found after update' });
    }

    await updatedTicket.populate('userId', 'name email');
    res.json(updatedTicket);
  } catch (error) {
    console.error('Reply ticket error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};
