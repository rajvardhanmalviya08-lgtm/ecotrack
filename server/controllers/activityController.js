const Activity = require('../models/Activity');
const ChallengeProgress = require('../models/ChallengeProgress');
const { ACTIVITY_CATEGORIES, getLevelFromPoints } = require('../utils/constants');
const {
  calculateActivityPoints,
  checkDailyPointLimit,
  recalculateUserPointsAndBadges,
  calculateStreak,
} = require('../services/pointsService');

const createActivity = async (req, res) => {
  try {
    const { category, quantity, unit, description, date } = req.body;
    const activityDate = date ? new Date(date) : new Date();

    if (Number.isNaN(activityDate.getTime())) {
      return res.status(400).json({ message: 'Invalid activity date.' });
    }

    const points = calculateActivityPoints(category, quantity);
    const limitCheck = await checkDailyPointLimit(req.user._id, activityDate, points);

    if (!limitCheck.allowed) {
      return res.status(400).json({
        message: `Daily point limit reached. You have ${limitCheck.remaining} points remaining for this date.`,
      });
    }

    const config = ACTIVITY_CATEGORIES[category];
    const activity = await Activity.create({
      userId: req.user._id,
      category,
      quantity: Number(quantity),
      unit: unit || config.defaultUnit,
      description: description || '',
      date: activityDate,
      points,
      verificationStatus: 'SELF_REPORTED',
      photoPath: req.file ? `/uploads/${req.file.filename}` : null,
    });

    const { totalPoints, newBadges } = await recalculateUserPointsAndBadges(req.user._id);

    res.status(201).json({
      activity,
      totalPoints,
      newBadges,
    });
  } catch (error) {
    res.status(400).json({ message: error.message || 'Could not create activity.' });
  }
};

const getActivities = async (req, res) => {
  try {
    const { category, startDate, endDate, page = 1, limit = 10 } = req.query;
    const query = { userId: req.user._id };

    if (category && category !== 'All') {
      query.category = category;
    }
    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) {
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        query.date.$lte = end;
      }
    }

    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.min(50, Math.max(1, parseInt(limit, 10) || 10));
    const skip = (pageNum - 1) * limitNum;

    const [activities, total] = await Promise.all([
      Activity.find(query).sort({ date: -1, createdAt: -1 }).skip(skip).limit(limitNum),
      Activity.countDocuments(query),
    ]);

    res.json({
      activities,
      pagination: {
        total,
        page: pageNum,
        pages: Math.ceil(total / limitNum),
      },
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch activities.' });
  }
};

const updateActivity = async (req, res) => {
  try {
    const activity = await Activity.findById(req.params.id);
    if (!activity) {
      return res.status(404).json({ message: 'Activity not found.' });
    }
    if (activity.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to edit this activity.' });
    }

    const category = req.body.category || activity.category;
    const quantity = req.body.quantity !== undefined ? req.body.quantity : activity.quantity;
    const activityDate = req.body.date ? new Date(req.body.date) : activity.date;

    const points = calculateActivityPoints(category, quantity);
    const limitCheck = await checkDailyPointLimit(
      req.user._id,
      activityDate,
      points,
      activity._id
    );

    if (!limitCheck.allowed) {
      return res.status(400).json({
        message: `Daily point limit reached. You have ${limitCheck.remaining} points remaining for this date.`,
      });
    }

    activity.category = category;
    activity.quantity = Number(quantity);
    activity.unit = req.body.unit !== undefined ? req.body.unit : activity.unit;
    activity.description =
      req.body.description !== undefined ? req.body.description : activity.description;
    activity.date = activityDate;
    activity.points = points;
    if (req.file) {
      activity.photoPath = `/uploads/${req.file.filename}`;
    }

    await activity.save();
    const { totalPoints, newBadges } = await recalculateUserPointsAndBadges(req.user._id);

    res.json({ activity, totalPoints, newBadges });
  } catch (error) {
    res.status(400).json({ message: error.message || 'Failed to update activity.' });
  }
};

const deleteActivity = async (req, res) => {
  try {
    const activity = await Activity.findById(req.params.id);
    if (!activity) {
      return res.status(404).json({ message: 'Activity not found.' });
    }
    if (activity.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this activity.' });
    }

    await activity.deleteOne();
    const { totalPoints } = await recalculateUserPointsAndBadges(req.user._id);

    res.json({ message: 'Activity deleted.', totalPoints });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete activity.' });
  }
};

const getDashboardStats = async (req, res) => {
  try {
    const userId = req.user._id;
    const [activities, completedChallengesCount, streak] = await Promise.all([
      Activity.find({ userId }).sort({ date: -1 }),
      ChallengeProgress.countDocuments({ userId, status: 'completed' }),
      calculateStreak(userId),
    ]);

    const recentActivities = activities.slice(0, 5);

    // Weekly activity chart (last 7 days)
    const weeklyMap = {};
    const today = new Date();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      weeklyMap[key] = {
        date: key,
        label: d.toLocaleDateString('en-US', { weekday: 'short' }),
        activities: 0,
        points: 0,
      };
    }

    // Monthly activity chart (last 30 days grouped by week or day)
    const monthlyMap = {};
    for (let i = 29; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      monthlyMap[key] = {
        date: key,
        label: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        activities: 0,
        points: 0,
      };
    }

    const categoryMap = {};
    for (const act of activities) {
      const key = new Date(act.date).toISOString().slice(0, 10);
      if (weeklyMap[key]) {
        weeklyMap[key].activities += 1;
        weeklyMap[key].points += act.points;
      }
      if (monthlyMap[key]) {
        monthlyMap[key].activities += 1;
        monthlyMap[key].points += act.points;
      }
      if (!categoryMap[act.category]) {
        categoryMap[act.category] = { category: act.category, count: 0, points: 0 };
      }
      categoryMap[act.category].count += 1;
      categoryMap[act.category].points += act.points;
    }

    res.json({
      totalActivities: activities.length,
      totalPoints: req.user.totalPoints,
      level: getLevelFromPoints(req.user.totalPoints),
      currentStreak: streak,
      completedChallenges: completedChallengesCount,
      badges: req.user.badges,
      recentActivities,
      weeklyChart: Object.values(weeklyMap),
      monthlyChart: Object.values(monthlyMap),
      categoryStats: Object.values(categoryMap),
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to load dashboard statistics.' });
  }
};

module.exports = {
  createActivity,
  getActivities,
  updateActivity,
  deleteActivity,
  getDashboardStats,
};
