const express = require('express');
const {
  getContacts,
  createContactGroup,
  deleteContactGroup,
} = require('../controllers/contactController');
const { authenticate, authorize, ROLES } = require('../auth');
const router = express.Router();

router.get(
  '/',
  authenticate,
  authorize(ROLES.HEALTH_WORKER, ROLES.ADMIN, ROLES.NATIONAL_ADMIN),
  getContacts
);
router.post(
  '/',
  authenticate,
  authorize(ROLES.HEALTH_WORKER, ROLES.ADMIN, ROLES.NATIONAL_ADMIN),
  createContactGroup
);
router.delete(
  '/:id',
  authenticate,
  authorize(ROLES.HEALTH_WORKER, ROLES.ADMIN, ROLES.NATIONAL_ADMIN),
  deleteContactGroup
);

module.exports = router;
