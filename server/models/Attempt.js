import mongoose from 'mongoose';

const attemptSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    quiz: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Quiz',
      required: true,
    },
    answers: [
      {
        question: { type: mongoose.Schema.Types.ObjectId, ref: 'Question' },
        selectedAnswer: { type: Number, default: -1 }, // -1 means unanswered
        isCorrect: { type: Boolean, default: false },
      },
    ],
    score: {
      type: Number,
      required: true,
      default: 0,
    },
    totalQuestions: {
      type: Number,
      required: true,
    },
    correctAnswers: {
      type: Number,
      default: 0,
    },
    incorrectAnswers: {
      type: Number,
      default: 0,
    },
    unanswered: {
      type: Number,
      default: 0,
    },
    percentage: {
      type: Number,
      default: 0,
    },
    timeTaken: {
      type: Number, // in seconds
      required: true,
    },
    totalTime: {
      type: Number, // total allowed time in seconds
      required: true,
    },
    status: {
      type: String,
      enum: ['completed', 'timed_out'],
      default: 'completed',
    },
  },
  { timestamps: true }
);

attemptSchema.index({ user: 1, createdAt: -1 });
attemptSchema.index({ quiz: 1, score: -1 });
attemptSchema.index({ user: 1, quiz: 1 });

export default mongoose.model('Attempt', attemptSchema);
