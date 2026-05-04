const express = require('express');
const {
  getAlerts,
  createAlert,
  approveAlert,
  updateAlert,
  deleteAlert,
} = require('../controllers/alertController');
const { authenticate, authenticateOptional, authorize, ROLES } = require('../auth');
const router = express.Router();

router.get('/', authenticateOptional, getAlerts);
router.post(
  '/',
  authenticate,
  authorize(ROLES.HEALTH_WORKER, ROLES.ADMIN, ROLES.NATIONAL_ADMIN),
  createAlert
);
router.patch(
  '/:id/approve',
  authenticate,
  authorize(ROLES.ADMIN, ROLES.NATIONAL_ADMIN),
  approveAlert
);
router.delete(
  '/:id',
  authenticate,
  authorize(ROLES.HEALTH_WORKER, ROLES.ADMIN, ROLES.NATIONAL_ADMIN),
  deleteAlert
);
router.patch(
  '/:id',
  authenticate,
  authorize(ROLES.HEALTH_WORKER, ROLES.ADMIN, ROLES.NATIONAL_ADMIN),
  updateAlert
);

module.exports = router;
