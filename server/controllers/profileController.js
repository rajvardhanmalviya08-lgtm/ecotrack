const User = require('../models/User');
const Activity = require('../models/Activity');
const { formatUserResponse } = require('./authController');

const getProfile = async (req, res) => {
  try {
    const totalActivities = await Activity.countDocuments({ userId: req.user._id });
    res.json({
      user: formatUserResponse(req.user),
      totalActivities,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to load profile.' });
  }
};

const updateProfile = async (req, res) => {
  try {
    const { name, leaderboardVisibility } = req.body;
    const user = await User.findById(req.user._id);

    if (name !== undefined) {
      if (!name.trim() || name.trim().length < 2) {
        return res.status(400).json({ message: 'Name must be at least 2 characters.' });
      }
      user.name = name.trim();
    }

    if (leaderboardVisibility !== undefined) {
      user.leaderboardVisibility = Boolean(leaderboardVisibility);
    }

    await user.save();
    res.json({ user: formatUserResponse(user) });
  } catch (error) {
    res.status(400).json({ message: error.message || 'Failed to update profile.' });
  }
};

const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword, confirmNewPassword } = req.body;
    if (!currentPassword || !newPassword || !confirmNewPassword) {
      return res.status(400).json({ message: 'All password fields are required.' });
    }
    if (newPassword.length < 6) {
      return res.status(400).json({ message: 'New password must be at least 6 characters.' });
    }
    if (newPassword !== confirmNewPassword) {
      return res.status(400).json({ message: 'New passwords do not match.' });
    }

    const user = await User.findById(req.user._id).select('+password');
    const isMatch = await user.comparePassword(currentPassword);
    if (!isMatch) {
      return res.status(401).json({ message: 'Current password is incorrect.' });
    }

    user.password = newPassword;
    await user.save();

    res.json({ message: 'Password updated successfully.' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to change password.' });
  }
};

module.exports = { getProfile, updateProfile, changePassword };
