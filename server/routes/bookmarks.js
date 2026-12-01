import express from 'express';
import Bookmark from '../models/Bookmark.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// @route   GET /api/bookmarks
router.get('/', protect, async (req, res) => {
  try {
    const bookmarks = await Bookmark.find({ user: req.user._id })
      .populate({
        path: 'quiz',
        populate: { path: 'category', select: 'name slug icon color' },
      })
      .sort({ createdAt: -1 });

    res.json({ success: true, bookmarks });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   POST /api/bookmarks/:quizId
router.post('/:quizId', protect, async (req, res) => {
  try {
    const existing = await Bookmark.findOne({ user: req.user._id, quiz: req.params.quizId });
    if (existing) {
      return res.status(400).json({ success: false, message: 'Quiz already bookmarked' });
    }

    const bookmark = await Bookmark.create({
      user: req.user._id,
      quiz: req.params.quizId,
    });

    res.status(201).json({ success: true, bookmark });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   DELETE /api/bookmarks/:quizId
router.delete('/:quizId', protect, async (req, res) => {
  try {
    await Bookmark.findOneAndDelete({ user: req.user._id, quiz: req.params.quizId });
    res.json({ success: true, message: 'Bookmark removed' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
