import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import { Zap, Clock, HelpCircle, Play, Calendar, Award } from 'lucide-react';

const DailyChallengePage = () => {
  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDaily = async () => {
      try {
        const res = await api.get('/quizzes/daily-challenge');
        setQuiz(res.data.quiz);
      } catch (error) {
        console.error('Failed to fetch daily challenge:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchDaily();
  }, []);

  if (loading) {
    return (
      <div className="pt-28 min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" text="Loading today's challenge..." />
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20 min-h-screen flex items-center justify-center px-4">
      <div className="max-w-2xl w-full">
        <div className="glass-card p-8 sm:p-12 text-center relative overflow-hidden animate-scale-in">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 text-sm font-semibold mb-6">
            <Calendar className="w-4 h-4" />
            {new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}
          </div>

          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center mx-auto mb-6 shadow-xl shadow-amber-500/25">
            <Zap className="w-10 h-10 text-white" />
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-3">
            Daily Challenge
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Complete today's featured quiz to maintain your learning streak and earn bonus points!
          </p>

          {quiz ? (
            <div className="p-6 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-200/50 dark:border-white/10 mb-8 text-left">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                  {quiz.category?.name}
                </span>
                <span className={`badge-${quiz.difficulty}`}>{quiz.difficulty}</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                {quiz.title}
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                {quiz.description}
              </p>
              <div className="flex items-center gap-6 text-sm text-gray-500 dark:text-gray-400">
                <span className="flex items-center gap-1.5">
                  <HelpCircle className="w-4 h-4 text-violet-500" /> {quiz.questionCount} questions
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-blue-500" /> {quiz.duration} minutes
                </span>
                <span className="flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-amber-500" /> Streak Boost
                </span>
              </div>
            </div>
          ) : (
            <p className="text-gray-500 mb-8">No daily challenge available right now.</p>
          )}

          {quiz && (
            <Link to={`/quiz/${quiz._id}`} className="btn-primary inline-flex items-center gap-2 text-lg px-10 py-4">
              <Play className="w-5 h-5 fill-current" /> Start Daily Challenge
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default DailyChallengePage;
