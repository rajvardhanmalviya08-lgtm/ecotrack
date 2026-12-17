const express = require('express');
const {
  getAdminOverview,
  getAdminUsers,
  deleteUser,
  createChallenge,
  deleteChallenge,
  createArticle,
  deleteArticle,
} = require('../controllers/adminController');
const { protect, requireAdmin } = require('../middleware/auth');

const router = express.Router();

router.use(protect, requireAdmin);

router.get('/overview', getAdminOverview);
router.get('/users', getAdminUsers);
router.delete('/users/:id', deleteUser);
router.post('/challenges', createChallenge);
router.delete('/challenges/:id', deleteChallenge);
router.post('/articles', createArticle);
router.delete('/articles/:id', deleteArticle);

module.exports = router;
