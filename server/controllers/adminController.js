const User = require('../models/User');
const Activity = require('../models/Activity');
const Challenge = require('../models/Challenge');
const Article = require('../models/Article');

const getAdminOverview = async (_req, res) => {
  try {
    const [totalUsers, totalActivities, pointsAgg, recentActivities, categoryAgg] =
      await Promise.all([
        User.countDocuments({ role: 'user' }),
        Activity.countDocuments(),
        User.aggregate([
          { $match: { role: 'user' } },
          { $group: { _id: null, total: { $sum: '$totalPoints' } } },
        ]),
        Activity.find()
          .populate('userId', 'name')
          .sort({ createdAt: -1 })
          .limit(10),
        Activity.aggregate([
          { $group: { _id: '$category', count: { $sum: 1 }, points: { $sum: '$points' } } },
        ]),
      ]);

    res.json({
      totalUsers,
      totalActivities,
      totalGreenPoints: pointsAgg[0]?.total || 0,
      recentActivities,
      categoryAnalytics: categoryAgg.map((c) => ({
        category: c._id,
        count: c.count,
        points: c.points,
      })),
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to load admin overview.' });
  }
};

const getAdminUsers = async (_req, res) => {
  try {
    const users = await User.find({ role: 'user' })
      .select('name email totalPoints leaderboardVisibility createdAt')
      .sort({ createdAt: -1 });
    res.json({ users });
  } catch (error) {
    res.status(500).json({ message: 'Failed to load users.' });
  }
};

const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found.' });
    if (user.role === 'admin') {
      return res.status(403).json({ message: 'Cannot delete admin accounts.' });
    }
    await Activity.deleteMany({ userId: user._id });
    await user.deleteOne();
    res.json({ message: 'User and their activities deleted.' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete user.' });
  }
};

const createChallenge = async (req, res) => {
  try {
    const { title, description, points, duration } = req.body;
    const challenge = await Challenge.create({ title, description, points, duration });
    res.status(201).json({ challenge });
  } catch (error) {
    res.status(400).json({ message: error.message || 'Failed to create challenge.' });
  }
};

const deleteChallenge = async (req, res) => {
  try {
    await Challenge.findByIdAndDelete(req.params.id);
    res.json({ message: 'Challenge deleted.' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete challenge.' });
  }
};

const createArticle = async (req, res) => {
  try {
    const { title, category, description, content, tips } = req.body;
    const article = await Article.create({ title, category, description, content, tips });
    res.status(201).json({ article });
  } catch (error) {
    res.status(400).json({ message: error.message || 'Failed to create article.' });
  }
};

const deleteArticle = async (req, res) => {
  try {
    await Article.findByIdAndDelete(req.params.id);
    res.json({ message: 'Article deleted.' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete article.' });
  }
};

module.exports = {
  getAdminOverview,
  getAdminUsers,
  deleteUser,
  createChallenge,
  deleteChallenge,
  createArticle,
  deleteArticle,
};
