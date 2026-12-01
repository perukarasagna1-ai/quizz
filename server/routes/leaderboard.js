import express from 'express';
import Attempt from '../models/Attempt.js';
import User from '../models/User.js';

const router = express.Router();

// @route   GET /api/leaderboard
router.get('/', async (req, res) => {
  try {
    const users = await User.find({ role: 'user', quizzesCompleted: { $gt: 0 } })
      .select('name avatar quizzesCompleted totalScore streak')
      .sort({ totalScore: -1 })
      .limit(50);

    const leaderboard = users.map((user, index) => ({
      rank: index + 1,
      _id: user._id,
      name: user.name,
      avatar: user.avatar,
      quizzesCompleted: user.quizzesCompleted,
      totalScore: user.totalScore,
      avgScore: user.quizzesCompleted > 0 ? Math.round(user.totalScore / user.quizzesCompleted) : 0,
      streak: user.streak,
    }));

    res.json({ success: true, leaderboard });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   GET /api/leaderboard/:quizId
router.get('/:quizId', async (req, res) => {
  try {
    const attempts = await Attempt.find({ quiz: req.params.quizId })
      .populate('user', 'name avatar')
      .sort({ percentage: -1, timeTaken: 1 })
      .limit(20);

    const leaderboard = attempts.map((attempt, index) => ({
      rank: index + 1,
      user: attempt.user,
      score: attempt.score,
      percentage: attempt.percentage,
      timeTaken: attempt.timeTaken,
      completedAt: attempt.createdAt,
    }));

    res.json({ success: true, leaderboard });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
