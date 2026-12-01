import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import Timer from '../components/Timer';
import ProgressBar from '../components/ProgressBar';
import LoadingSpinner from '../components/LoadingSpinner';
import {
  ChevronLeft, ChevronRight, CheckCircle2, AlertCircle,
  Bookmark, BookmarkCheck, Send, Eye, X
} from 'lucide-react';

const QuizPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [quiz, setQuiz] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showReviewDrawer, setShowReviewDrawer] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const startTimeRef = useRef(Date.now());

  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const res = await api.get(`/quizzes/${id}`);
        setQuiz(res.data.quiz);
        setQuestions(res.data.questions || []);
        startTimeRef.current = Date.now();

        if (user) {
          try {
            const bRes = await api.get('/bookmarks');
            const bookmarkedIds = (bRes.data.bookmarks || []).map((b) => b.quiz?._id);
            setIsBookmarked(bookmarkedIds.includes(id));
          } catch {
            // ignore bookmark fetch error
          }
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load quiz');
      } finally {
        setLoading(false);
      }
    };
    fetchQuiz();
  }, [id, user]);

  const toggleBookmark = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    try {
      if (isBookmarked) {
        await api.delete(`/bookmarks/${id}`);
        setIsBookmarked(false);
      } else {
        await api.post(`/bookmarks/${id}`);
        setIsBookmarked(true);
      }
    } catch (err) {
      console.error('Bookmark toggle error:', err);
    }
  };

  const handleSelectOption = (optionIndex) => {
    if (hasSubmitted) return;
    setAnswers((prev) => ({
      ...prev,
      [currentIndex]: optionIndex,
    }));
  };

  const submitQuiz = useCallback(async () => {
    if (hasSubmitted || submitting) return;
    if (!user) {
      navigate('/login');
      return;
    }

    setHasSubmitted(true);
    setSubmitting(true);
    setShowConfirmModal(false);

    const timeTaken = Math.round((Date.now() - startTimeRef.current) / 1000);
    const orderedAnswers = questions.map((_, idx) =>
      answers[idx] !== undefined ? answers[idx] : -1
    );

    try {
      const res = await api.post('/attempts', {
        quizId: id,
        answers: orderedAnswers,
        timeTaken,
      });
      navigate(`/results/${res.data.attempt._id}`, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit quiz');
      setHasSubmitted(false);
      setSubmitting(false);
    }
  }, [hasSubmitted, submitting, user, navigate, questions, answers, id]);

  const handleTimeUp = useCallback(() => {
    if (!hasSubmitted) {
      submitQuiz();
    }
  }, [hasSubmitted, submitQuiz]);

  if (loading) {
    return (
      <div className="pt-28 min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" text="Loading quiz questions..." />
      </div>
    );
  }

  if (error || !quiz) {
    return (
      <div className="pt-28 min-h-screen flex items-center justify-center px-4">
        <div className="glass-card p-8 max-w-md w-full text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            Unable to Load Quiz
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">{error || 'Quiz not found'}</p>
          <Link to="/categories" className="btn-primary inline-block">
            Browse Categories
          </Link>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="pt-28 min-h-screen flex items-center justify-center px-4">
        <div className="glass-card p-8 max-w-md w-full text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
            Sign in to Start "{quiz.title}"
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Log in or create a free account to track your score, earn badges, and save your quiz history.
          </p>
          <div className="flex gap-3 justify-center">
            <Link to="/login" className="btn-primary">Sign In</Link>
            <Link to="/register" className="btn-secondary">Register</Link>
          </div>
        </div>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="pt-28 min-h-screen flex items-center justify-center px-4">
        <div className="glass-card p-8 max-w-md w-full text-center">
          <p className="text-lg font-semibold mb-4">This quiz has no questions yet.</p>
          <Link to="/categories" className="btn-primary inline-block">Back to Categories</Link>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];
  const answeredCount = Object.keys(answers).length;
  const unansweredCount = questions.length - answeredCount;
  const optionLabels = ['A', 'B', 'C', 'D'];

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Quiz Header */}
        <div className="glass-card p-6 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                  {quiz.category?.name}
                </span>
                <span className={`badge-${quiz.difficulty}`}>
                  {quiz.difficulty}
                </span>
              </div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                {quiz.title}
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={toggleBookmark}
                className="p-2.5 rounded-xl bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-300 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
                title={isBookmarked ? 'Remove Bookmark' : 'Bookmark Quiz'}
              >
                {isBookmarked ? (
                  <BookmarkCheck className="w-5 h-5 text-violet-600 dark:text-violet-400" />
                ) : (
                  <Bookmark className="w-5 h-5" />
                )}
              </button>
              <Timer
                duration={quiz.duration * 60}
                onTimeUp={handleTimeUp}
                isRunning={!hasSubmitted}
              />
            </div>
          </div>

          <ProgressBar current={currentIndex + 1} total={questions.length} />
        </div>

        {/* Question Card */}
        <div className="glass-card p-6 sm:p-8 mb-6 animate-fade-in">
          <div className="flex items-center justify-between mb-6">
            <span className="px-3 py-1 rounded-lg bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 text-sm font-semibold">
              Question {currentIndex + 1} of {questions.length}
            </span>
            <button
              onClick={() => setShowReviewDrawer(true)}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
            >
              <Eye className="w-4 h-4" /> Review Answers ({answeredCount}/{questions.length})
            </button>
          </div>

          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-8 leading-snug">
            {currentQuestion.questionText}
          </h2>

          {/* Options */}
          <div className="space-y-3.5">
            {currentQuestion.options.map((option, idx) => {
              const isSelected = answers[currentIndex] === idx;
              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full text-left p-4 sm:p-5 rounded-xl border-2 transition-all duration-200 flex items-center gap-4 ${
                    isSelected
                      ? 'border-violet-600 bg-violet-50 dark:bg-violet-500/20 shadow-md shadow-violet-500/10'
                      : 'border-gray-200 dark:border-white/10 hover:border-violet-400 dark:hover:border-violet-500/50 bg-white/50 dark:bg-white/[0.02]'
                  }`}
                >
                  <span
                    className={`w-9 h-9 rounded-lg flex items-center justify-center font-bold text-sm shrink-0 transition-colors ${
                      isSelected
                        ? 'gradient-primary text-white'
                        : 'bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    {optionLabels[idx]}
                  </span>
                  <span className="text-base font-medium text-gray-800 dark:text-gray-100 flex-1">
                    {option}
                  </span>
                  {isSelected && (
                    <CheckCircle2 className="w-5 h-5 text-violet-600 dark:text-violet-400 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
            disabled={currentIndex === 0}
            className="btn-secondary flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-5 h-5" /> Previous Question
          </button>

          <div className="flex items-center gap-3">
            {currentIndex < questions.length - 1 ? (
              <button
                onClick={() => setCurrentIndex((prev) => Math.min(questions.length - 1, prev + 1))}
                className="btn-primary flex items-center gap-2"
              >
                Next Question <ChevronRight className="w-5 h-5" />
              </button>
            ) : (
              <button
                onClick={() => setShowConfirmModal(true)}
                disabled={submitting || hasSubmitted}
                className="btn-primary flex items-center gap-2 !bg-gradient-to-r !from-emerald-500 !to-teal-600"
              >
                <Send className="w-4 h-4" /> Submit Quiz
              </button>
            )}
          </div>
        </div>

        {/* Quick Question Navigator */}
        <div className="glass-card p-5 mt-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3">
            Question Navigator
          </p>
          <div className="flex flex-wrap gap-2">
            {questions.map((_, idx) => {
              const isAnswered = answers[idx] !== undefined;
              const isCurrent = idx === currentIndex;
              return (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-9 h-9 rounded-lg text-sm font-bold transition-all ${
                    isCurrent
                      ? 'gradient-primary text-white ring-2 ring-violet-400 ring-offset-2 dark:ring-offset-navy-950'
                      : isAnswered
                      ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                      : 'bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-white/20'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Review Drawer Modal */}
      {showReviewDrawer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="glass-card max-w-lg w-full p-6 max-h-[80vh] overflow-y-auto animate-scale-in">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                Review Your Selections
              </h3>
              <button
                onClick={() => setShowReviewDrawer(false)}
                className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-2.5 mb-6">
              {questions.map((q, idx) => {
                const selected = answers[idx];
                return (
                  <button
                    key={idx}
                    onClick={() => {
                      setCurrentIndex(idx);
                      setShowReviewDrawer(false);
                    }}
                    className="w-full text-left p-3 rounded-xl bg-gray-50 dark:bg-white/5 hover:bg-gray-100 dark:hover:bg-white/10 flex items-center justify-between gap-3 transition-colors"
                  >
                    <span className="text-sm font-medium text-gray-800 dark:text-gray-200 truncate">
                      Q{idx + 1}. {q.questionText}
                    </span>
                    <span
                      className={`text-xs font-bold px-2.5 py-1 rounded-full shrink-0 ${
                        selected !== undefined
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
                          : 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300'
                      }`}
                    >
                      {selected !== undefined ? `Option ${optionLabels[selected]}` : 'Unanswered'}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowReviewDrawer(false)}
                className="btn-secondary flex-1"
              >
                Continue Quiz
              </button>
              <button
                onClick={() => {
                  setShowReviewDrawer(false);
                  setShowConfirmModal(true);
                }}
                className="btn-primary flex-1"
              >
                Submit Quiz
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirm Submission Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="glass-card max-w-md w-full p-6 animate-scale-in">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              Submit Quiz?
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              You have answered <strong className="text-gray-900 dark:text-white">{answeredCount}</strong> out of{' '}
              <strong className="text-gray-900 dark:text-white">{questions.length}</strong> questions.
            </p>
            {unansweredCount > 0 && (
              <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 text-amber-700 dark:text-amber-300 text-sm mb-5">
                Warning: {unansweredCount} question{unansweredCount > 1 ? 's are' : ' is'} still unanswered.
              </div>
            )}
            <div className="flex gap-3">
              <button
                onClick={() => setShowConfirmModal(false)}
                className="btn-secondary flex-1"
              >
                Review Again
              </button>
              <button
                onClick={submitQuiz}
                disabled={submitting}
                className="btn-primary flex-1"
              >
                {submitting ? 'Submitting...' : 'Confirm Submit'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuizPage;
