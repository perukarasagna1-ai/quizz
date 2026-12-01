import React, { useState, useEffect } from 'react';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import { Trophy, Medal, Flame, Award } from 'lucide-react';

const LeaderboardPage = () => {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const res = await api.get('/leaderboard');
        setLeaderboard(res.data.leaderboard || []);
      } catch (error) {
        console.error('Error loading leaderboard:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchLeaderboard();
  }, []);

  const getRankBadge = (rank) => {
    if (rank === 1) return <span className="text-2xl">🥇</span>;
    if (rank === 2) return <span className="text-2xl">🥈</span>;
    if (rank === 3) return <span className="text-2xl">🥉</span>;
    return <span className="font-bold text-gray-500 dark:text-gray-400">#{rank}</span>;
  };

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-4 shadow-lg shadow-violet-500/25">
            <Trophy className="w-9 h-9 text-white" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-2">
            Global Leaderboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Top performers ranked by total quiz score across all categories
          </p>
        </div>

        {loading ? (
          <LoadingSpinner size="lg" text="Loading rankings..." />
        ) : leaderboard.length === 0 ? (
          <div className="glass-card p-12 text-center">
            <Medal className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
              No Rankings Yet
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Complete quizzes to claim the #1 spot on the leaderboard!
            </p>
          </div>
        ) : (
          <div className="glass-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-white/10 text-xs uppercase text-gray-500 dark:text-gray-400 bg-gray-50/50 dark:bg-white/[0.02]">
                    <th className="py-4 px-6">Rank</th>
                    <th className="py-4 px-6">Player</th>
                    <th className="py-4 px-6">Quizzes</th>
                    <th className="py-4 px-6">Streak</th>
                    <th className="py-4 px-6 text-right">Total Score</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200/50 dark:divide-white/5">
                  {leaderboard.map((entry) => (
                    <tr
                      key={entry._id}
                      className="hover:bg-gray-50/50 dark:hover:bg-white/[0.03] transition-colors"
                    >
                      <td className="py-4 px-6">{getRankBadge(entry.rank)}</td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center text-white font-bold text-sm">
                            {entry.name?.charAt(0).toUpperCase()}
                          </div>
                          <span className="font-semibold text-gray-900 dark:text-white">
                            {entry.name}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-sm text-gray-600 dark:text-gray-300">
                        {entry.quizzesCompleted}
                      </td>
                      <td className="py-4 px-6">
                        <span className="inline-flex items-center gap-1 text-sm text-amber-500 font-semibold">
                          <Flame className="w-4 h-4" /> {entry.streak}d
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <span className="inline-flex items-center gap-1 font-extrabold text-violet-600 dark:text-violet-400">
                          <Award className="w-4 h-4" /> {entry.totalScore} pts
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LeaderboardPage;
