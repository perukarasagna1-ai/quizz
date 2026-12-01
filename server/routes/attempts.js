import express from 'express';
import Attempt from '../models/Attempt.js';
import Quiz from '../models/Quiz.js';
import Question from '../models/Question.js';
import User from '../models/User.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// @route   POST /api/attempts
router.post('/', protect, async (req, res) => {
  try {
    const { quizId, answers, timeTaken } = req.body;

    const quiz = await Quiz.findById(quizId);
    if (!quiz) {
      return res.status(404).json({ success: false, message: 'Quiz not found' });
    }

    const questions = await Question.find({ quiz: quizId }).sort({ order: 1 });

    let correctAnswers = 0;
    let incorrectAnswers = 0;
    let unanswered = 0;

    const processedAnswers = questions.map((question, index) => {
      const userAnswer = answers[index];
      const selectedAnswer = userAnswer !== undefined && userAnswer !== null && userAnswer !== -1 ? userAnswer : -1;

      if (selectedAnswer === -1) {
        unanswered++;
        return {
          question: question._id,
          selectedAnswer: -1,
          isCorrect: false,
        };
      }

      const isCorrect = selectedAnswer === question.correctAnswer;
      if (isCorrect) {
        correctAnswers++;
      } else {
        incorrectAnswers++;
      }

      return {
        question: question._id,
        selectedAnswer,
        isCorrect,
      };
    });

    const totalQuestions = questions.length;
    const score = correctAnswers;
    const percentage = totalQuestions > 0 ? Math.round((correctAnswers / totalQuestions) * 100) : 0;

    const attempt = await Attempt.create({
      user: req.user._id,
      quiz: quizId,
      answers: processedAnswers,
      score,
      totalQuestions,
      correctAnswers,
      incorrectAnswers,
      unanswered,
      percentage,
      timeTaken: timeTaken || 0,
      totalTime: quiz.duration * 60,
      status: timeTaken >= quiz.duration * 60 ? 'timed_out' : 'completed',
    });

    // Update quiz stats
    const allAttempts = await Attempt.find({ quiz: quizId });
    const avgScore = allAttempts.reduce((sum, a) => sum + a.percentage, 0) / allAttempts.length;
    await Quiz.findByIdAndUpdate(quizId, {
      $inc: { totalAttempts: 1 },
      avgScore: Math.round(avgScore),
    });

    // Update user stats
    const user = await User.findById(req.user._id);
    user.quizzesCompleted += 1;
    user.totalScore += score;

    // Update streak
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const lastQuiz = user.lastQuizDate ? new Date(user.lastQuizDate) : null;
    if (lastQuiz) {
      lastQuiz.setHours(0, 0, 0, 0);
      const diffDays = Math.floor((today - lastQuiz) / (1000 * 60 * 60 * 24));
      if (diffDays === 1) {
        user.streak += 1;
      } else if (diffDays > 1) {
        user.streak = 1;
      }
    } else {
      user.streak = 1;
    }
    if (user.streak > user.longestStreak) {
      user.longestStreak = user.streak;
    }
    user.lastQuizDate = new Date();

    // Check achievements
    const achievementChecks = [
      { name: 'First Quiz', icon: '🎯', condition: user.quizzesCompleted >= 1, description: 'Completed your first quiz' },
      { name: 'Quiz Warrior', icon: '⚔️', condition: user.quizzesCompleted >= 10, description: 'Completed 10 quizzes' },
      { name: 'Quiz Master', icon: '👑', condition: user.quizzesCompleted >= 50, description: 'Completed 50 quizzes' },
      { name: 'Perfect Score', icon: '💯', condition: percentage === 100, description: 'Got 100% on a quiz' },
      { name: 'Streak Starter', icon: '🔥', condition: user.streak >= 3, description: '3-day quiz streak' },
      { name: 'On Fire', icon: '🔥', condition: user.streak >= 7, description: '7-day quiz streak' },
      { name: 'Speed Demon', icon: '⚡', condition: timeTaken < quiz.duration * 30, description: 'Finished in under half the time' },
      { name: 'High Scorer', icon: '🌟', condition: percentage >= 80, description: 'Scored 80% or higher' },
    ];

    for (const check of achievementChecks) {
      if (check.condition && !user.achievements.find((a) => a.name === check.name)) {
        user.achievements.push({
          name: check.name,
          icon: check.icon,
          description: check.description,
          earnedAt: new Date(),
        });
      }
    }

    await user.save();

    res.status(201).json({
      success: true,
      attempt: {
        _id: attempt._id,
        score,
        totalQuestions,
        correctAnswers,
        incorrectAnswers,
        unanswered,
        percentage,
        timeTaken,
        status: attempt.status,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   GET /api/attempts/my
router.get('/my', protect, async (req, res) => {
  try {
    const attempts = await Attempt.find({ user: req.user._id })
      .populate({
        path: 'quiz',
        populate: { path: 'category', select: 'name slug icon color' },
      })
      .sort({ createdAt: -1 });

    res.json({ success: true, attempts });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   GET /api/attempts/:id
router.get('/:id', protect, async (req, res) => {
  try {
    const attempt = await Attempt.findById(req.params.id)
      .populate({
        path: 'quiz',
        populate: { path: 'category', select: 'name slug icon color' },
      })
      .populate('answers.question');

    if (!attempt) {
      return res.status(404).json({ success: false, message: 'Attempt not found' });
    }

    if (attempt.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    res.json({ success: true, attempt });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   GET /api/attempts/:id/review
router.get('/:id/review', protect, async (req, res) => {
  try {
    const attempt = await Attempt.findById(req.params.id)
      .populate({
        path: 'quiz',
        populate: { path: 'category', select: 'name slug icon color' },
      });

    if (!attempt) {
      return res.status(404).json({ success: false, message: 'Attempt not found' });
    }

    if (attempt.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    const questions = await Question.find({ quiz: attempt.quiz._id }).sort({ order: 1 });

    const review = questions.map((question, index) => {
      const userAnswer = attempt.answers[index];
      return {
        questionText: question.questionText,
        options: question.options,
        correctAnswer: question.correctAnswer,
        selectedAnswer: userAnswer ? userAnswer.selectedAnswer : -1,
        isCorrect: userAnswer ? userAnswer.isCorrect : false,
        explanation: question.explanation,
      };
    });

    res.json({
      success: true,
      attempt: {
        _id: attempt._id,
        score: attempt.score,
        totalQuestions: attempt.totalQuestions,
        correctAnswers: attempt.correctAnswers,
        incorrectAnswers: attempt.incorrectAnswers,
        unanswered: attempt.unanswered,
        percentage: attempt.percentage,
        timeTaken: attempt.timeTaken,
        quiz: attempt.quiz,
      },
      review,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
