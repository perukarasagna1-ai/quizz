import express from 'express';
import User from '../models/User.js';
import Quiz from '../models/Quiz.js';
import Question from '../models/Question.js';
import Category from '../models/Category.js';
import Attempt from '../models/Attempt.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = express.Router();

// @route   GET /api/admin/stats
router.get('/stats', protect, adminOnly, async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ role: 'user' });
    const totalQuizzes = await Quiz.countDocuments({ isActive: true });
    const totalQuestions = await Question.countDocuments();
    const totalAttempts = await Attempt.countDocuments();
    const totalCategories = await Category.countDocuments({ isActive: true });

    // Recent attempts
    const recentAttempts = await Attempt.find()
      .populate('user', 'name email')
      .populate({
        path: 'quiz',
        select: 'title',
        populate: { path: 'category', select: 'name' },
      })
      .sort({ createdAt: -1 })
      .limit(10);

    // Top quizzes
    const topQuizzes = await Quiz.find({ isActive: true })
      .populate('category', 'name')
      .sort({ totalAttempts: -1 })
      .limit(5);

    res.json({
      success: true,
      stats: {
        totalUsers,
        totalQuizzes,
        totalQuestions,
        totalAttempts,
        totalCategories,
        recentAttempts,
        topQuizzes,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   GET /api/admin/users
router.get('/users', protect, adminOnly, async (req, res) => {
  try {
    const users = await User.find()
      .select('-password')
      .sort({ createdAt: -1 });
    res.json({ success: true, users });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   DELETE /api/admin/users/:id
router.delete('/users/:id', protect, adminOnly, async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   PUT /api/admin/questions/:id
router.put('/questions/:id', protect, adminOnly, async (req, res) => {
  try {
    const question = await Question.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!question) {
      return res.status(404).json({ success: false, message: 'Question not found' });
    }
    res.json({ success: true, question });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   DELETE /api/admin/questions/:id
router.delete('/questions/:id', protect, adminOnly, async (req, res) => {
  try {
    const question = await Question.findById(req.params.id);
    if (!question) {
      return res.status(404).json({ success: false, message: 'Question not found' });
    }
    await Quiz.findByIdAndUpdate(question.quiz, { $inc: { questionCount: -1 } });
    await Question.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Question deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   POST /api/admin/questions
router.post('/questions', protect, adminOnly, async (req, res) => {
  try {
    const { quizId, questionText, options, correctAnswer, explanation } = req.body;
    const questionCount = await Question.countDocuments({ quiz: quizId });
    const question = await Question.create({
      quiz: quizId,
      questionText,
      options,
      correctAnswer,
      explanation,
      order: questionCount,
    });
    await Quiz.findByIdAndUpdate(quizId, { $inc: { questionCount: 1 } });
    res.status(201).json({ success: true, question });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   GET /api/admin/quizzes/:id/questions
router.get('/quizzes/:id/questions', protect, adminOnly, async (req, res) => {
  try {
    const questions = await Question.find({ quiz: req.params.id }).sort({ order: 1 });
    res.json({ success: true, questions });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
