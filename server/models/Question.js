import mongoose from 'mongoose';

const questionSchema = new mongoose.Schema(
  {
    quiz: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Quiz',
      required: true,
    },
    questionText: {
      type: String,
      required: [true, 'Question text is required'],
    },
    options: {
      type: [String],
      required: true,
      validate: {
        validator: function (v) {
          return v.length === 4;
        },
        message: 'Each question must have exactly 4 options',
      },
    },
    correctAnswer: {
      type: Number, // Index of the correct option (0-3)
      required: [true, 'Correct answer index is required'],
      min: 0,
      max: 3,
    },
    explanation: {
      type: String,
      default: '',
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

questionSchema.index({ quiz: 1, order: 1 });

export default mongoose.model('Question', questionSchema);
