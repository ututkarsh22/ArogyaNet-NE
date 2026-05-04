const express = require('express');
const {
  getReports,
  createReport,
  deleteReportsByLocation,
  getMapData,
} = require('../controllers/reportController');
const { authenticate, authorize, ROLES } = require('../auth');
const router = express.Router();

router.get(
  '/',
  authenticate,
  authorize(ROLES.HEALTH_WORKER, ROLES.ADMIN, ROLES.NATIONAL_ADMIN),
  getReports
);
router.post(
  '/',
  authenticate,
  authorize(ROLES.HEALTH_WORKER, ROLES.ADMIN, ROLES.NATIONAL_ADMIN),
  createReport
);
router.delete(
  '/location/:location',
  authenticate,
  authorize(ROLES.NATIONAL_ADMIN),
  deleteReportsByLocation
);
router.get('/map-data', getMapData);

module.exports = router;
