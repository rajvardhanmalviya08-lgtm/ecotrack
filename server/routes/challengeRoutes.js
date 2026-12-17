const express = require('express');
const {
  getChallenges,
  startChallenge,
  updateChallengeProgress,
} = require('../controllers/challengeController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.get('/', getChallenges);
router.post('/:id/start', startChallenge);
router.post('/:id/progress', updateChallengeProgress);

module.exports = router;
