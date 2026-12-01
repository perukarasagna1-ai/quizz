import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import QuizCard from '../components/QuizCard';
import CategoryCard from '../components/CategoryCard';
import LoadingSpinner from '../components/LoadingSpinner';
import {
  Sparkles, ArrowRight, Play, Compass, Users, BookOpen,
  HelpCircle, CheckCircle2, Trophy, Zap, Star, Quote,
  Shuffle, Award, Target
} from 'lucide-react';

const HomePage = () => {
  const [featuredQuizzes, setFeaturedQuizzes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [stats, setStats] = useState({ totalQuizzes: 0, totalQuestions: 0, totalCategories: 0, totalUsers: 0 });
  const [loading, setLoading] = useState(true);
  const [randomLoading, setRandomLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [quizzesRes, categoriesRes, statsRes, usersRes] = await Promise.all([
          api.get('/quizzes/featured'),
          api.get('/categories'),
          api.get('/quizzes/stats/overview'),
          api.get('/users/count'),
        ]);
        setFeaturedQuizzes(quizzesRes.data.quizzes || []);
        setCategories(categoriesRes.data.categories || []);
        setStats({
          ...statsRes.data.stats,
          totalUsers: usersRes.data.count || 0,
        });
      } catch (error) {
        console.error('Error loading home data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleRandomQuiz = async () => {
    setRandomLoading(true);
    try {
      const res = await api.get('/quizzes/random');
      if (res.data.quiz?._id) {
        navigate(`/quiz/${res.data.quiz._id}`);
      }
    } catch (error) {
      console.error('Failed to get random quiz:', error);
      navigate('/categories');
    } finally {
      setRandomLoading(false);
    }
  };

  const howItWorks = [
    {
      step: '01',
      title: 'Choose a Category',
      description: 'Browse through 10+ diverse categories from Programming to Artificial Intelligence and Science.',
      icon: Compass,
      color: 'from-violet-500 to-purple-600',
    },
    {
      step: '02',
      title: 'Take the Challenge',
      description: 'Answer timed multiple-choice questions, track your progress, and review your selections.',
      icon: Target,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      step: '03',
      title: 'Track & Compete',
      description: 'Get instant detailed results, earn achievement badges, maintain streaks, and climb the leaderboard.',
      icon: Award,
      color: 'from-emerald-500 to-teal-500',
    },
  ];

  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'Computer Science Student',
      avatar: 'S',
      rating: 5,
      quote: 'QuizMaster helped me prepare for my technical interviews. The JavaScript and Data Structures quizzes are top-notch!',
    },
    {
      name: 'Alex Rivera',
      role: 'Full-Stack Developer',
      avatar: 'A',
      rating: 5,
      quote: 'The daily challenges and streak tracking keep me motivated to learn something new every single morning.',
    },
    {
      name: 'Priya Patel',
      role: 'AI & ML Enthusiast',
      avatar: 'P',
      rating: 5,
      quote: 'Clean UI, instant explanations for every answer, and a great analytics dashboard to track my weak areas.',
    },
  ];

  return (
    <div className="pt-16 lg:pt-20 overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32">
        {/* Background decorations */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-violet-500/20 dark:bg-violet-500/10 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-500/20 dark:bg-blue-500/10 rounded-full blur-3xl animate-pulse-slow" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium text-violet-600 dark:text-violet-400 mb-8">
              <Sparkles className="w-4 h-4" />
              <span>Interactive Learning & Skill Assessment Platform</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-6 leading-tight">
              Challenge Your Knowledge,{' '}
              <span className="gradient-text">One Quiz at a Time.</span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
              Test your skills across programming, science, mathematics, and AI. Compete on leaderboards, earn achievement badges, and track your learning journey.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={handleRandomQuiz}
                disabled={randomLoading}
                className="btn-primary flex items-center gap-2 w-full sm:w-auto justify-center text-base px-8 py-4"
              >
                {randomLoading ? (
                  <span>Loading Quiz...</span>
                ) : (
                  <>
                    <Play className="w-5 h-5 fill-current" />
                    Start Quiz
                  </>
                )}
              </button>
              <Link
                to="/categories"
                className="btn-secondary flex items-center gap-2 w-full sm:w-auto justify-center text-base px-8 py-4"
              >
                <Compass className="w-5 h-5" />
                Explore Categories
              </Link>
              <Link
                to="/daily-challenge"
                className="btn-ghost flex items-center gap-2 w-full sm:w-auto justify-center text-base px-6 py-4 border border-gray-200 dark:border-white/10 rounded-xl"
              >
                <Zap className="w-5 h-5 text-amber-500" />
                Daily Challenge
              </Link>
            </div>
          </div>

          {/* Platform Stats */}
          <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              { label: 'Active Quizzes', value: stats.totalQuizzes, icon: BookOpen, color: 'text-violet-500' },
              { label: 'Total Questions', value: stats.totalQuestions, icon: HelpCircle, color: 'text-blue-500' },
              { label: 'Categories', value: stats.totalCategories, icon: Compass, color: 'text-emerald-500' },
              { label: 'Participants', value: stats.totalUsers, icon: Users, color: 'text-amber-500' },
            ].map((stat, i) => (
              <div key={i} className="glass-card p-6 text-center card-hover">
                <stat.icon className={`w-8 h-8 ${stat.color} mx-auto mb-3`} />
                <div className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-1">
                  {loading ? '...' : stat.value}
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Categories */}
      <section className="py-20 bg-gray-100/50 dark:bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-3">
                Popular Quiz Categories
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Choose a subject and start testing your expertise
              </p>
            </div>
            <Link
              to="/categories"
              className="inline-flex items-center gap-2 text-violet-600 dark:text-violet-400 font-semibold hover:gap-3 transition-all"
            >
              View All Categories <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {loading ? (
            <LoadingSpinner size="lg" text="Loading categories..." />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {categories.map((category) => (
                <CategoryCard key={category._id} category={category} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Featured Quizzes */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-3">
                Featured Quizzes
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Handpicked challenges to sharpen your skills
              </p>
            </div>
            <button
              onClick={handleRandomQuiz}
              className="inline-flex items-center gap-2 text-violet-600 dark:text-violet-400 font-semibold hover:gap-3 transition-all"
            >
              <Shuffle className="w-4 h-4" /> Random Quiz
            </button>
          </div>

          {loading ? (
            <LoadingSpinner size="lg" text="Loading featured quizzes..." />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredQuizzes.map((quiz) => (
                <QuizCard key={quiz._id} quiz={quiz} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gray-100/50 dark:bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              How It Works
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Start learning and competing in three simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {howItWorks.map((item, i) => (
              <div key={i} className="glass-card p-8 relative card-hover">
                <span className="text-5xl font-black text-gray-200 dark:text-white/5 absolute top-6 right-6">
                  {item.step}
                </span>
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-6 shadow-lg`}>
                  <item.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Loved by Learners Worldwide
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              See what students and developers say about QuizMaster
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="glass-card p-8 card-hover flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(t.rating)].map((_, j) => (
                      <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-violet-500/30 mb-3" />
                  <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                    "{t.quote}"
                  </p>
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-gray-200/50 dark:border-white/10">
                  <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-white font-bold">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 dark:text-white text-sm">{t.name}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl gradient-primary p-10 sm:p-16 text-center text-white relative overflow-hidden shadow-2xl shadow-violet-500/25">
            <div className="relative z-10">
              <Trophy className="w-14 h-14 mx-auto mb-6 text-amber-300" />
              <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
                Ready to Test Your Knowledge?
              </h2>
              <p className="text-violet-100 max-w-xl mx-auto mb-8 text-lg">
                Create a free account to save your scores, earn achievement badges, and compete on the global leaderboard.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  to="/register"
                  className="px-8 py-4 rounded-xl bg-white text-violet-700 font-bold hover:bg-gray-100 transition-all shadow-lg"
                >
                  Create Free Account
                </Link>
                <Link
                  to="/leaderboard"
                  className="px-8 py-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold backdrop-blur-sm transition-all"
                >
                  View Leaderboard
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
