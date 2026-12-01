import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import ScoreCircle from '../components/ScoreCircle';
import ConfettiEffect from '../components/ConfettiEffect';
import LoadingSpinner from '../components/LoadingSpinner';
import {
  CheckCircle2, XCircle, HelpCircle, Clock, Award,
  RotateCcw, Home, Eye, Share2, Check
} from 'lucide-react';

const ResultsPage = () => {
  const { attemptId } = useParams();
  const [attempt, setAttempt] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchAttempt = async () => {
      try {
        const res = await api.get(`/attempts/${attemptId}`);
        setAttempt(res.data.attempt);
      } catch (error) {
        console.error('Error fetching results:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchAttempt();
  }, [attemptId]);

  if (loading) {
    return (
      <div className="pt-28 min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" text="Calculating your results..." />
      </div>
    );
  }

  if (!attempt) {
    return (
      <div className="pt-28 min-h-screen flex items-center justify-center px-4">
        <div className="glass-card p-8 text-center max-w-md w-full">
          <h2 className="text-xl font-bold mb-3">Results Not Found</h2>
          <Link to="/dashboard" className="btn-primary inline-block">Go to Dashboard</Link>
        </div>
      </div>
    );
  }

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}m ${s}s`;
  };

  const getPerformanceInfo = (pct) => {
    if (pct >= 90) return { status: 'Outstanding!', message: 'Phenomenal mastery! You nailed almost every single question.', color: 'text-emerald-500' };
    if (pct >= 80) return { status: 'Excellent!', message: 'Great job! You have a strong command of this topic.', color: 'text-green-500' };
    if (pct >= 60) return { status: 'Good Job!', message: 'Solid effort! A little more practice will take you to the top.', color: 'text-blue-500' };
    if (pct >= 40) return { status: 'Keep Practicing', message: 'You are getting there! Review your answers and try again.', color: 'text-amber-500' };
    return { status: 'Needs Improvement', message: 'Don’t give up! Review the explanations and retake the quiz.', color: 'text-red-500' };
  };

  const perf = getPerformanceInfo(attempt.percentage);

  const handleShare = async () => {
    const text = `I scored ${attempt.percentage}% (${attempt.score}/${attempt.totalQuestions}) on "${attempt.quiz?.title}" on QuizMaster!`;
    if (navigator.share) {
      try {
        await navigator.share({ title: 'QuizMaster Results', text, url: window.location.href });
        return;
      } catch {
        // fallback to clipboard
      }
    }
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <ConfettiEffect show={attempt.percentage >= 80} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card p-8 sm:p-10 text-center mb-8 animate-scale-in">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 text-sm font-semibold mb-4">
            <Award className="w-4 h-4" />
            {attempt.quiz?.title}
          </div>

          <h1 className={`text-3xl sm:text-4xl font-extrabold mb-2 ${perf.color}`}>
            {perf.status}
          </h1>
          <p className="text-gray-600 dark:text-gray-400 max-w-lg mx-auto mb-8">
            {perf.message}
          </p>

          <div className="flex justify-center mb-8">
            <ScoreCircle score={attempt.score} total={attempt.totalQuestions} size={200} />
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
            {[
              { label: 'Total Questions', value: attempt.totalQuestions, icon: HelpCircle, color: 'text-violet-500' },
              { label: 'Correct', value: attempt.correctAnswers, icon: CheckCircle2, color: 'text-emerald-500' },
              { label: 'Incorrect', value: attempt.incorrectAnswers, icon: XCircle, color: 'text-red-500' },
              { label: 'Unanswered', value: attempt.unanswered, icon: HelpCircle, color: 'text-amber-500' },
              { label: 'Percentage', value: `${attempt.percentage}%`, icon: Award, color: 'text-blue-500' },
              { label: 'Time Taken', value: formatTime(attempt.timeTaken), icon: Clock, color: 'text-cyan-500' },
            ].map((item, i) => (
              <div key={i} className="p-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-200/50 dark:border-white/10">
                <item.icon className={`w-5 h-5 ${item.color} mx-auto mb-2`} />
                <div className="text-xl font-bold text-gray-900 dark:text-white">{item.value}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">{item.label}</div>
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link to={`/review/${attempt._id}`} className="btn-primary flex items-center gap-2">
              <Eye className="w-4 h-4" /> Review Answers
            </Link>
            <Link to={`/quiz/${attempt.quiz?._id}`} className="btn-secondary flex items-center gap-2">
              <RotateCcw className="w-4 h-4" /> Retake Quiz
            </Link>
            <button onClick={handleShare} className="btn-secondary flex items-center gap-2">
              {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Share2 className="w-4 h-4" />}
              {copied ? 'Copied!' : 'Share Results'}
            </button>
            <Link to="/" className="btn-ghost flex items-center gap-2">
              <Home className="w-4 h-4" /> Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultsPage;
