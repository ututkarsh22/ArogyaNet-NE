const express = require('express');
const {
  createTicket,
  getTickets,
  replyTicket,
} = require('../controllers/supportController');
const { authenticate } = require('../auth');
const router = express.Router();

router.post('/', authenticate, createTicket);
router.get('/', authenticate, getTickets);
router.post('/:id/messages', authenticate, replyTicket);

module.exports = router;
