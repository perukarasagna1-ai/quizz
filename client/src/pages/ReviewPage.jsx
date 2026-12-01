import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import { CheckCircle2, XCircle, ArrowLeft, HelpCircle, Lightbulb } from 'lucide-react';

const ReviewPage = () => {
  const { attemptId } = useParams();
  const [attempt, setAttempt] = useState(null);
  const [review, setReview] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReview = async () => {
      try {
        const res = await api.get(`/attempts/${attemptId}/review`);
        setAttempt(res.data.attempt);
        setReview(res.data.review || []);
      } catch (error) {
        console.error('Error fetching review:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchReview();
  }, [attemptId]);

  if (loading) {
    return (
      <div className="pt-28 min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" text="Loading answer review..." />
      </div>
    );
  }

  const optionLabels = ['A', 'B', 'C', 'D'];

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <Link
              to={`/results/${attemptId}`}
              className="inline-flex items-center gap-2 text-sm font-medium text-violet-600 dark:text-violet-400 mb-2 hover:gap-3 transition-all"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Results
            </Link>
            <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">
              Answer Review: {attempt?.quiz?.title}
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Score: {attempt?.score}/{attempt?.totalQuestions} ({attempt?.percentage}%)
            </p>
          </div>
          <Link to={`/quiz/${attempt?.quiz?._id}`} className="btn-primary self-start">
            Retake Quiz
          </Link>
        </div>

        <div className="space-y-6">
          {review.map((item, idx) => {
            const isUnanswered = item.selectedAnswer === -1;
            return (
              <div key={idx} className="glass-card p-6">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                    <span className="text-violet-600 dark:text-violet-400 mr-2">Q{idx + 1}.</span>
                    {item.questionText}
                  </h3>
                  {item.isCorrect ? (
                    <span className="badge bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400 shrink-0 gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Correct
                    </span>
                  ) : isUnanswered ? (
                    <span className="badge bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400 shrink-0 gap-1">
                      <HelpCircle className="w-3.5 h-3.5" /> Unanswered
                    </span>
                  ) : (
                    <span className="badge bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400 shrink-0 gap-1">
                      <XCircle className="w-3.5 h-3.5" /> Incorrect
                    </span>
                  )}
                </div>

                <div className="space-y-2.5 mb-4">
                  {item.options.map((opt, optIdx) => {
                    const isCorrectOpt = optIdx === item.correctAnswer;
                    const isUserChoice = optIdx === item.selectedAnswer;

                    let style = 'border-gray-200 dark:border-white/10 bg-white/40 dark:bg-white/[0.02]';
                    if (isCorrectOpt) {
                      style = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-200';
                    } else if (isUserChoice && !isCorrectOpt) {
                      style = 'border-red-500 bg-red-50 dark:bg-red-500/15 text-red-800 dark:text-red-200';
                    }

                    return (
                      <div
                        key={optIdx}
                        className={`p-3.5 rounded-xl border-2 flex items-center justify-between gap-3 ${style}`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="w-7 h-7 rounded-lg bg-black/5 dark:bg-white/10 flex items-center justify-center text-xs font-bold">
                            {optionLabels[optIdx]}
                          </span>
                          <span className="text-sm font-medium">{opt}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs font-semibold">
                          {isUserChoice && <span>Your Answer</span>}
                          {isCorrectOpt && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
                          {isUserChoice && !isCorrectOpt && <XCircle className="w-4 h-4 text-red-500" />}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {item.explanation && (
                  <div className="p-3.5 rounded-xl bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 flex items-start gap-2.5 text-sm text-blue-800 dark:text-blue-200">
                    <Lightbulb className="w-4 h-4 shrink-0 mt-0.5 text-blue-500" />
                    <span>{item.explanation}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ReviewPage;
