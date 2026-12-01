import express from 'express';
import User from '../models/User.js';
import Attempt from '../models/Attempt.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// @route   GET /api/users/stats
router.get('/stats', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const attempts = await Attempt.find({ user: req.user._id })
      .populate({
        path: 'quiz',
        populate: { path: 'category', select: 'name slug icon color' },
      })
      .sort({ createdAt: -1 });

    const totalAttempts = attempts.length;
    const avgScore = totalAttempts > 0
      ? Math.round(attempts.reduce((sum, a) => sum + a.percentage, 0) / totalAttempts)
      : 0;
    const highestScore = totalAttempts > 0
      ? Math.max(...attempts.map((a) => a.percentage))
      : 0;

    // Category breakdown
    const categoryStats = {};
    attempts.forEach((attempt) => {
      if (attempt.quiz && attempt.quiz.category) {
        const catName = attempt.quiz.category.name;
        if (!categoryStats[catName]) {
          categoryStats[catName] = { attempts: 0, totalScore: 0, name: catName };
        }
        categoryStats[catName].attempts += 1;
        categoryStats[catName].totalScore += attempt.percentage;
      }
    });

    const categoryBreakdown = Object.values(categoryStats).map((cat) => ({
      name: cat.name,
      attempts: cat.attempts,
      avgScore: Math.round(cat.totalScore / cat.attempts),
    }));

    // Recent activity (last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const recentActivity = attempts
      .filter((a) => new Date(a.createdAt) >= sevenDaysAgo)
      .slice(0, 10);

    // Performance over time (last 10 attempts)
    const performanceData = attempts.slice(0, 10).reverse().map((a, i) => ({
      attempt: i + 1,
      score: a.percentage,
      date: a.createdAt,
      quizTitle: a.quiz ? a.quiz.title : 'Unknown',
    }));

    res.json({
      success: true,
      stats: {
        totalAttempts,
        avgScore,
        highestScore,
        streak: user.streak,
        longestStreak: user.longestStreak,
        quizzesCompleted: user.quizzesCompleted,
        totalScore: user.totalScore,
        achievements: user.achievements,
        categoryBreakdown,
        recentActivity,
        performanceData,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   GET /api/users/count
router.get('/count', async (req, res) => {
  try {
    const count = await User.countDocuments();
    res.json({ success: true, count });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
