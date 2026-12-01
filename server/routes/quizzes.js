import express from 'express';
import Quiz from '../models/Quiz.js';
import Question from '../models/Question.js';
import Category from '../models/Category.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = express.Router();

// @route   GET /api/quizzes
router.get('/', async (req, res) => {
  try {
    const { category, difficulty, search, limit = 20, page = 1 } = req.query;
    const filter = { isActive: true };

    if (category) {
      const cat = await Category.findOne({ slug: category });
      if (cat) filter.category = cat._id;
    }
    if (difficulty) filter.difficulty = difficulty;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } },
      ];
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const total = await Quiz.countDocuments(filter);
    const quizzes = await Quiz.find(filter)
      .populate('category', 'name slug icon color')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    res.json({
      success: true,
      quizzes,
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / parseInt(limit)),
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   GET /api/quizzes/featured
router.get('/featured', async (req, res) => {
  try {
    const quizzes = await Quiz.find({ isActive: true })
      .populate('category', 'name slug icon color')
      .sort({ totalAttempts: -1 })
      .limit(6);
    res.json({ success: true, quizzes });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   GET /api/quizzes/daily-challenge
router.get('/daily-challenge', async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let quiz = await Quiz.findOne({
      isDailyChallenge: true,
      dailyChallengeDate: { $gte: today },
    }).populate('category', 'name slug icon color');

    if (!quiz) {
      // Pick a random quiz and mark it as today's challenge
      const count = await Quiz.countDocuments({ isActive: true });
      const random = Math.floor(Math.random() * count);
      quiz = await Quiz.findOne({ isActive: true })
        .skip(random)
        .populate('category', 'name slug icon color');

      if (quiz) {
        quiz.isDailyChallenge = true;
        quiz.dailyChallengeDate = today;
        await quiz.save();
      }
    }

    if (!quiz) {
      return res.status(404).json({ success: false, message: 'No quizzes available' });
    }

    const questions = await Question.find({ quiz: quiz._id }).sort({ order: 1 });
    res.json({ success: true, quiz, questions });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   GET /api/quizzes/random
router.get('/random', async (req, res) => {
  try {
    const { difficulty } = req.query;
    const filter = { isActive: true };
    if (difficulty) filter.difficulty = difficulty;

    const count = await Quiz.countDocuments(filter);
    if (count === 0) {
      return res.status(404).json({ success: false, message: 'No quizzes available' });
    }

    const random = Math.floor(Math.random() * count);
    const quiz = await Quiz.findOne(filter)
      .skip(random)
      .populate('category', 'name slug icon color');

    const questions = await Question.find({ quiz: quiz._id }).sort({ order: 1 });
    res.json({ success: true, quiz, questions });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   GET /api/quizzes/:id
router.get('/:id', async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id).populate('category', 'name slug icon color');
    if (!quiz) {
      return res.status(404).json({ success: false, message: 'Quiz not found' });
    }

    const questions = await Question.find({ quiz: quiz._id }).sort({ order: 1 });
    res.json({ success: true, quiz, questions });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   POST /api/quizzes (Admin)
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const { title, description, category, difficulty, duration, questions, tags } = req.body;

    const quiz = await Quiz.create({
      title,
      description,
      category,
      difficulty,
      duration,
      questionCount: questions ? questions.length : 0,
      createdBy: req.user._id,
      tags,
    });

    if (questions && questions.length > 0) {
      const questionDocs = questions.map((q, index) => ({
        quiz: quiz._id,
        questionText: q.questionText,
        options: q.options,
        correctAnswer: q.correctAnswer,
        explanation: q.explanation || '',
        order: index,
      }));
      await Question.insertMany(questionDocs);
    }

    // Update category quiz count
    await Category.findByIdAndUpdate(category, { $inc: { quizCount: 1 } });

    res.status(201).json({ success: true, quiz });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   PUT /api/quizzes/:id (Admin)
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const quiz = await Quiz.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!quiz) {
      return res.status(404).json({ success: false, message: 'Quiz not found' });
    }
    res.json({ success: true, quiz });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   DELETE /api/quizzes/:id (Admin)
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) {
      return res.status(404).json({ success: false, message: 'Quiz not found' });
    }
    quiz.isActive = false;
    await quiz.save();
    await Category.findByIdAndUpdate(quiz.category, { $inc: { quizCount: -1 } });
    res.json({ success: true, message: 'Quiz deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   GET /api/quizzes/stats/overview
router.get('/stats/overview', async (req, res) => {
  try {
    const totalQuizzes = await Quiz.countDocuments({ isActive: true });
    const totalQuestions = await Question.countDocuments();
    const totalCategories = await Category.countDocuments({ isActive: true });

    res.json({
      success: true,
      stats: { totalQuizzes, totalQuestions, totalCategories },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
