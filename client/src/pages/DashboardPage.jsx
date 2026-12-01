import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import api from '../services/api';
import QuizCard from '../components/QuizCard';
import LoadingSpinner from '../components/LoadingSpinner';
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid
} from 'recharts';
import {
  Trophy, Target, Flame, Award, TrendingUp, BookOpen,
  Bookmark, Clock, ArrowRight, Eye
} from 'lucide-react';

const DashboardPage = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [attempts, setAttempts] = useState([]);
  const [recommended, setRecommended] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const [statsRes, attemptsRes, quizzesRes, bookmarksRes] = await Promise.all([
          api.get('/users/stats'),
          api.get('/attempts/my'),
          api.get('/quizzes/featured'),
          api.get('/bookmarks'),
        ]);
        setStats(statsRes.data.stats);
        setAttempts(attemptsRes.data.attempts || []);
        setRecommended(quizzesRes.data.quizzes || []);
        setBookmarks(bookmarksRes.data.bookmarks || []);
      } catch (error) {
        console.error('Dashboard fetch error:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="pt-28 min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" text="Loading your dashboard..." />
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Banner */}
        <div className="glass-card p-6 sm:p-8 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white mb-1">
              Welcome back, <span className="gradient-text">{user?.name}</span>! 👋
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Here's an overview of your learning progress and recent activity.
            </p>
          </div>
          <div className="flex gap-3">
            <Link to="/daily-challenge" className="btn-secondary text-sm">
              Daily Challenge
            </Link>
            <Link to="/categories" className="btn-primary text-sm">
              Take a Quiz
            </Link>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
          {[
            { label: 'Quizzes Attempted', value: stats?.totalAttempts || 0, icon: BookOpen, color: 'text-violet-500', bg: 'bg-violet-500/10' },
            { label: 'Average Score', value: `${stats?.avgScore || 0}%`, icon: Target, color: 'text-blue-500', bg: 'bg-blue-500/10' },
            { label: 'Highest Score', value: `${stats?.highestScore || 0}%`, icon: Trophy, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
            { label: 'Current Streak', value: `${stats?.streak || 0} days`, icon: Flame, color: 'text-amber-500', bg: 'bg-amber-500/10' },
          ].map((stat, i) => (
            <div key={i} className="glass-card p-6 card-hover">
              <div className={`w-11 h-11 rounded-xl ${stat.bg} flex items-center justify-center mb-3`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white mb-1">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Performance Chart */}
          <div className="lg:col-span-2 glass-card p-6">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-violet-500" /> Performance Over Time
            </h2>
            {stats?.performanceData && stats.performanceData.length > 0 ? (
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={stats.performanceData}>
                    <defs>
                      <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} />
                    <XAxis dataKey="attempt" tick={{ fontSize: 12 }} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1e293b',
                        border: 'none',
                        borderRadius: '12px',
                        color: '#fff',
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="score"
                      stroke="#7c3aed"
                      strokeWidth={3}
                      fillOpacity={1}
                      fill="url(#scoreGrad)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="h-64 flex flex-col items-center justify-center text-gray-500 dark:text-gray-400">
                <p className="mb-3">Complete a quiz to see your performance chart!</p>
                <Link to="/categories" className="btn-primary text-sm">Start Learning</Link>
              </div>
            )}
          </div>

          {/* Achievements */}
          <div className="glass-card p-6">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-500" /> Achievement Badges
            </h2>
            {stats?.achievements && stats.achievements.length > 0 ? (
              <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                {stats.achievements.map((badge, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-gray-50 dark:bg-white/5 flex items-center gap-3">
                    <span className="text-2xl">{badge.icon}</span>
                    <div>
                      <p className="text-sm font-bold text-gray-900 dark:text-white">{badge.name}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{badge.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="h-48 flex items-center justify-center text-center text-sm text-gray-500 dark:text-gray-400">
                Complete quizzes and maintain streaks to unlock achievement badges!
              </div>
            )}
          </div>
        </div>

        {/* Recent Quiz Activity & Bookmarks */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
          {/* Recent Activity */}
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-500" /> Recent Quiz Activity
              </h2>
              <Link to="/profile" className="text-xs font-semibold text-violet-600 dark:text-violet-400 hover:underline">
                View All
              </Link>
            </div>

            {attempts.length === 0 ? (
              <p className="text-sm text-gray-500 dark:text-gray-400 py-6 text-center">
                No recent quiz attempts yet.
              </p>
            ) : (
              <div className="space-y-3">
                {attempts.slice(0, 5).map((a) => (
                  <div
                    key={a._id}
                    className="p-3.5 rounded-xl bg-gray-50 dark:bg-white/5 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-sm text-gray-900 dark:text-white truncate">
                        {a.quiz?.title || 'Quiz'}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {new Date(a.createdAt).toLocaleDateString()} • {a.quiz?.category?.name}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className={`text-sm font-bold ${a.percentage >= 80 ? 'text-emerald-500' : a.percentage >= 50 ? 'text-blue-500' : 'text-red-500'}`}>
                        {a.percentage}%
                      </span>
                      <Link
                        to={`/review/${a._id}`}
                        className="p-1.5 rounded-lg bg-gray-200/70 dark:bg-white/10 hover:text-violet-500"
                        title="Review Answers"
                      >
                        <Eye className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Bookmarked Quizzes */}
          <div className="glass-card p-6">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Bookmark className="w-5 h-5 text-violet-500" /> Bookmarked Quizzes
            </h2>
            {bookmarks.length === 0 ? (
              <p className="text-sm text-gray-500 dark:text-gray-400 py-6 text-center">
                Bookmark quizzes while browsing to quickly access them here!
              </p>
            ) : (
              <div className="space-y-3">
                {bookmarks.map((b) =>
                  b.quiz ? (
                    <Link
                      key={b._id}
                      to={`/quiz/${b.quiz._id}`}
                      className="p-3.5 rounded-xl bg-gray-50 dark:bg-white/5 hover:bg-gray-100 dark:hover:bg-white/10 flex items-center justify-between gap-3 transition-colors block"
                    >
                      <div>
                        <p className="font-semibold text-sm text-gray-900 dark:text-white">
                          {b.quiz.title}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {b.quiz.category?.name} • {b.quiz.duration} min
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-violet-500" />
                    </Link>
                  ) : null
                )}
              </div>
            )}
          </div>
        </div>

        {/* Recommended / Continue Learning */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Recommended & Continue Learning
            </h2>
            <Link to="/categories" className="text-sm font-semibold text-violet-600 dark:text-violet-400 hover:underline">
              Explore All
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recommended.slice(0, 3).map((quiz) => (
              <QuizCard key={quiz._id} quiz={quiz} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
