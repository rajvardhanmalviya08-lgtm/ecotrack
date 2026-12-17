const Challenge = require('../models/Challenge');
const ChallengeProgress = require('../models/ChallengeProgress');
const { recalculateUserPointsAndBadges } = require('../services/pointsService');

const getChallenges = async (req, res) => {
  try {
    const [challenges, userProgress] = await Promise.all([
      Challenge.find({ isActive: true }).sort({ createdAt: -1 }),
      ChallengeProgress.find({ userId: req.user._id }),
    ]);

    const progressMap = {};
    for (const p of userProgress) {
      progressMap[p.challengeId.toString()] = p;
    }

    const result = challenges.map((c) => {
      const prog = progressMap[c._id.toString()];
      return {
        ...c.toObject(),
        userProgress: prog || null,
      };
    });

    res.json({ challenges: result });
  } catch (error) {
    res.status(500).json({ message: 'Failed to load challenges.' });
  }
};

const startChallenge = async (req, res) => {
  try {
    const challenge = await Challenge.findById(req.params.id);
    if (!challenge || !challenge.isActive) {
      return res.status(404).json({ message: 'Challenge not found.' });
    }

    const existing = await ChallengeProgress.findOne({
      userId: req.user._id,
      challengeId: challenge._id,
    });

    if (existing) {
      return res.status(400).json({ message: 'You have already joined this challenge.' });
    }

    const progress = await ChallengeProgress.create({
      userId: req.user._id,
      challengeId: challenge._id,
      progress: 0,
      status: 'in_progress',
      rewardClaimed: false,
    });

    res.status(201).json({ progress });
  } catch (error) {
    res.status(500).json({ message: 'Failed to start challenge.' });
  }
};

const updateChallengeProgress = async (req, res) => {
  try {
    const challenge = await Challenge.findById(req.params.id);
    if (!challenge) {
      return res.status(404).json({ message: 'Challenge not found.' });
    }

    const progressDoc = await ChallengeProgress.findOne({
      userId: req.user._id,
      challengeId: challenge._id,
    });

    if (!progressDoc) {
      return res.status(404).json({ message: 'You have not started this challenge yet.' });
    }

    if (progressDoc.status === 'completed' && progressDoc.rewardClaimed) {
      return res.status(400).json({ message: 'Challenge already completed and reward claimed.' });
    }

    const nextProgress = Math.min(challenge.duration, progressDoc.progress + 1);
    progressDoc.progress = nextProgress;

    let newBadges = [];
    let totalPoints = req.user.totalPoints;

    if (nextProgress >= challenge.duration) {
      progressDoc.status = 'completed';
      progressDoc.completedAt = new Date();
      if (!progressDoc.rewardClaimed) {
        progressDoc.rewardClaimed = true;
        await progressDoc.save();
        const recalc = await recalculateUserPointsAndBadges(req.user._id);
        totalPoints = recalc.totalPoints;
        newBadges = recalc.newBadges;
        return res.json({ progress: progressDoc, totalPoints, newBadges });
      }
    }

    await progressDoc.save();
    res.json({ progress: progressDoc, totalPoints, newBadges });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update challenge progress.' });
  }
};

module.exports = { getChallenges, startChallenge, updateChallengeProgress };
