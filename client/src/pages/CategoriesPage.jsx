import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import QuizCard from '../components/QuizCard';
import CategoryCard from '../components/CategoryCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { Search, Filter, Shuffle, ArrowLeft, BookOpen, Layers } from 'lucide-react';
import * as LucideIcons from 'lucide-react';

const CategoriesPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [quizzes, setQuizzes] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [search, setSearch] = useState('');
  const [difficulty, setDifficulty] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await api.get('/categories');
        setCategories(res.data.categories || []);
      } catch (error) {
        console.error('Error loading categories:', error);
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchQuizzes = async () => {
      setLoading(true);
      try {
        if (slug) {
          const res = await api.get(`/categories/${slug}`);
          setSelectedCategory(res.data.category);
          let list = res.data.quizzes || [];
          if (difficulty) {
            list = list.filter((q) => q.difficulty === difficulty);
          }
          if (search) {
            const s = search.toLowerCase();
            list = list.filter(
              (q) =>
                q.title.toLowerCase().includes(s) ||
                q.description.toLowerCase().includes(s)
            );
          }
          setQuizzes(list);
        } else {
          setSelectedCategory(null);
          const params = new URLSearchParams();
          params.append('limit', '200');
          if (difficulty) params.append('difficulty', difficulty);
          if (search) params.append('search', search);
          const res = await api.get(`/quizzes?${params.toString()}`);
          setQuizzes(res.data.quizzes || []);
        }
      } catch (error) {
        console.error('Error loading quizzes:', error);
        setQuizzes([]);
      } finally {
        setLoading(false);
      }
    };
    fetchQuizzes();
  }, [slug, difficulty, search]);

  const handleRandomQuiz = async () => {
    try {
      const params = difficulty ? `?difficulty=${difficulty}` : '';
      const res = await api.get(`/quizzes/random${params}`);
      if (res.data.quiz?._id) {
        navigate(`/quiz/${res.data.quiz._id}`);
      }
    } catch (error) {
      console.error('Error picking random quiz:', error);
    }
  };

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10">
          {slug && (
            <Link
              to="/categories"
              className="inline-flex items-center gap-2 text-sm font-medium text-violet-600 dark:text-violet-400 mb-4 hover:gap-3 transition-all"
            >
              <ArrowLeft className="w-4 h-4" /> All Categories
            </Link>
          )}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-2">
                {selectedCategory ? selectedCategory.name : 'Explore Quizzes & Categories'}
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                {selectedCategory
                  ? selectedCategory.description
                  : `Browse all ${categories.length || 16} categories or filter quizzes by difficulty and topic`}
              </p>
            </div>
            <button
              onClick={handleRandomQuiz}
              className="btn-primary flex items-center gap-2 self-start md:self-auto"
            >
              <Shuffle className="w-4 h-4" /> Random Quiz
            </button>
          </div>
        </div>

        {/* Quick Category Switcher (always visible so user can jump between different categories anytime) */}
        {categories.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-3">
              <Layers className="w-4 h-4 text-violet-500" />
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Switch Category
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                to="/categories"
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  !slug
                    ? 'gradient-primary text-white shadow-md'
                    : 'bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-white/20'
                }`}
              >
                All Categories
              </Link>
              {categories.map((cat) => {
                const IconComp = LucideIcons[cat.icon] || BookOpen;
                const active = slug === cat.slug;
                return (
                  <Link
                    key={cat._id}
                    to={`/categories/${cat.slug}`}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                      active
                        ? 'gradient-primary text-white shadow-md'
                        : 'bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-white/20'
                    }`}
                  >
                    <IconComp className="w-3.5 h-3.5" />
                    {cat.name}
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {/* Categories Grid (when not inside a specific category) */}
        {!slug && categories.length > 0 && (
          <div className="mb-14">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-violet-500" /> Categories ({categories.length})
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {categories.map((cat) => (
                <CategoryCard key={cat._id} category={cat} />
              ))}
            </div>
          </div>
        )}

        {/* Search & Filter Bar */}
        <div className="glass-card p-4 mb-8 flex flex-col sm:flex-row gap-4 items-center">
          <div className="relative flex-1 w-full">
            <Search className="w-5 h-5 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search quizzes by name or keyword..."
              className="input-field !pl-11"
            />
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Filter className="w-5 h-5 text-gray-400 shrink-0" />
            <div className="flex gap-2 flex-wrap">
              {[
                { value: '', label: 'All' },
                { value: 'easy', label: 'Easy' },
                { value: 'medium', label: 'Medium' },
                { value: 'hard', label: 'Hard' },
              ].map((d) => (
                <button
                  key={d.value}
                  onClick={() => setDifficulty(d.value)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                    difficulty === d.value
                      ? 'gradient-primary text-white shadow-md'
                      : 'bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-white/20'
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Quizzes List */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
            {selectedCategory ? `${selectedCategory.name} Quizzes` : 'All Quizzes'} ({quizzes.length})
          </h2>

          {loading ? (
            <LoadingSpinner size="lg" text="Loading quizzes..." />
          ) : quizzes.length === 0 ? (
            <div className="glass-card p-12 text-center">
              <p className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">
                No quizzes found
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
                Try adjusting your search or difficulty filter.
              </p>
              <button
                onClick={() => {
                  setSearch('');
                  setDifficulty('');
                }}
                className="btn-secondary"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {quizzes.map((quiz) => (
                <QuizCard key={quiz._id} quiz={quiz} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CategoriesPage;
