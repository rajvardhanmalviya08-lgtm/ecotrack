const User = require('../models/User');
const { getLevelFromPoints } = require('../utils/constants');

const getLeaderboard = async (_req, res) => {
  try {
    // Only return users who opted in; never expose email or private fields
    const users = await User.find({ leaderboardVisibility: true, role: 'user' })
      .select('name totalPoints')
      .sort({ totalPoints: -1, createdAt: 1 })
      .limit(50);

    const leaderboard = users.map((u, index) => ({
      rank: index + 1,
      id: u._id,
      name: u.name,
      totalPoints: u.totalPoints,
      level: getLevelFromPoints(u.totalPoints),
    }));

    res.json({ leaderboard });
  } catch (error) {
    res.status(500).json({ message: 'Failed to load leaderboard.' });
  }
};

module.exports = { getLeaderboard };
