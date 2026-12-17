const express = require('express');
const {
  createActivity,
  getActivities,
  updateActivity,
  deleteActivity,
  getDashboardStats,
} = require('../controllers/activityController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

const router = express.Router();

router.use(protect);

router.get('/stats', getDashboardStats);
router.get('/', getActivities);
router.post('/', upload.single('photo'), createActivity);
router.put('/:id', upload.single('photo'), updateActivity);
router.delete('/:id', deleteActivity);

module.exports = router;
