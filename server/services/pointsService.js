const Activity = require('../models/Activity');
const ChallengeProgress = require('../models/ChallengeProgress');
const User = require('../models/User');
const { ACTIVITY_CATEGORIES, DAILY_POINT_LIMIT, BADGES } = require('../utils/constants');

const calculateActivityPoints = (category, quantity) => {
  const config = ACTIVITY_CATEGORIES[category];
  if (!config) {
    throw new Error('Invalid activity category');
  }

  const numQty = Number(quantity);
  if (Number.isNaN(numQty) || numQty <= 0) {
    throw new Error('Quantity must be a positive number');
  }
  if (numQty > config.maxQuantity) {
    throw new Error(`Quantity for ${category} cannot exceed ${config.maxQuantity} ${config.defaultUnit}`);
  }

  // Base points per activity, with a modest bonus for larger quantities, capped at 50 per entry
  const bonus = Math.floor(numQty / 5);
  return Math.min(config.basePoints + bonus, 50);
};

const getDayBounds = (dateInput) => {
  const d = new Date(dateInput);
  const start = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 0, 0, 0, 0);
  const end = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 23, 59, 59, 999);
  return { start, end };
};

const checkDailyPointLimit = async (userId, dateInput, candidatePoints, excludeActivityId = null) => {
  const { start, end } = getDayBounds(dateInput);
  const query = {
    userId,
    date: { $gte: start, $lte: end },
  };
  if (excludeActivityId) {
    query._id = { $ne: excludeActivityId };
  }

  const existing = await Activity.find(query).select('points');
  const currentDayPoints = existing.reduce((sum, item) => sum + item.points, 0);

  if (currentDayPoints + candidatePoints > DAILY_POINT_LIMIT) {
    return {
      allowed: false,
      remaining: Math.max(0, DAILY_POINT_LIMIT - currentDayPoints),
    };
  }

  return {
    allowed: true,
    remaining: DAILY_POINT_LIMIT - (currentDayPoints + candidatePoints),
  };
};

const recalculateUserPointsAndBadges = async (userId) => {
  const [activities, completedChallenges, user] = await Promise.all([
    Activity.find({ userId }).select('category points'),
    ChallengeProgress.find({ userId, status: 'completed', rewardClaimed: true }).populate('challengeId', 'points'),
    User.findById(userId),
  ]);

  if (!user) return { totalPoints: 0, newBadges: [] };

  const activityPoints = activities.reduce((sum, a) => sum + a.points, 0);
  const challengePoints = completedChallenges.reduce(
    (sum, cp) => sum + (cp.challengeId?.points || 0),
    0
  );
  const totalPoints = activityPoints + challengePoints;

  const categoryCounts = {};
  for (const act of activities) {
    categoryCounts[act.category] = (categoryCounts[act.category] || 0) + 1;
  }

  const stats = {
    totalActivities: activities.length,
    totalPoints,
    categoryCounts,
  };

  const existingBadgeIds = new Set(user.badges.map((b) => b.id));
  const newBadges = [];

  for (const badge of BADGES) {
    if (!existingBadgeIds.has(badge.id) && badge.condition(stats)) {
      const earned = {
        id: badge.id,
        name: badge.name,
        description: badge.description,
        earnedAt: new Date(),
      };
      user.badges.push(earned);
      newBadges.push(earned);
    }
  }

  user.totalPoints = totalPoints;
  await user.save();

  return { totalPoints, newBadges };
};

const calculateStreak = async (userId) => {
  const activities = await Activity.find({ userId }).select('date').sort({ date: -1 });
  if (activities.length === 0) return 0;

  const uniqueDays = new Set(
    activities.map((a) => {
      const d = new Date(a.date);
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    })
  );

  const today = new Date();
  const todayKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayKey = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;

  let current = uniqueDays.has(todayKey) ? today : uniqueDays.has(yesterdayKey) ? yesterday : null;
  if (!current) return 0;

  let streak = 0;
  const cursor = new Date(current);

  while (true) {
    const key = `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, '0')}-${String(cursor.getDate()).padStart(2, '0')}`;
    if (uniqueDays.has(key)) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }

  return streak;
};

module.exports = {
  calculateActivityPoints,
  checkDailyPointLimit,
  recalculateUserPointsAndBadges,
  calculateStreak,
};
