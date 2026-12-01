import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, HelpCircle, BarChart3, ArrowRight } from 'lucide-react';
import * as LucideIcons from 'lucide-react';

const QuizCard = ({ quiz }) => {
  const difficultyColors = {
    easy: 'badge-easy',
    medium: 'badge-medium',
    hard: 'badge-hard',
  };

  const IconComponent = LucideIcons[quiz.category?.icon] || HelpCircle;

  return (
    <div className="glass-card p-6 card-hover group">
      <div className="flex items-start justify-between mb-4">
        <div
          className={`w-12 h-12 rounded-xl bg-gradient-to-br ${quiz.category?.color || 'from-violet-500 to-purple-600'} flex items-center justify-center shadow-lg`}
        >
          <IconComponent className="w-6 h-6 text-white" />
        </div>
        <span className={difficultyColors[quiz.difficulty] || 'badge-medium'}>
          {quiz.difficulty?.charAt(0).toUpperCase() + quiz.difficulty?.slice(1)}
        </span>
      </div>

      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
        {quiz.title}
      </h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 line-clamp-2">
        {quiz.description}
      </p>

      <div className="flex items-center gap-4 mb-4 text-xs text-gray-500 dark:text-gray-400">
        <span className="flex items-center gap-1">
          <HelpCircle className="w-3.5 h-3.5" />
          {quiz.questionCount} questions
        </span>
        <span className="flex items-center gap-1">
          <Clock className="w-3.5 h-3.5" />
          {quiz.duration} min
        </span>
        {quiz.totalAttempts > 0 && (
          <span className="flex items-center gap-1">
            <BarChart3 className="w-3.5 h-3.5" />
            {quiz.totalAttempts} attempts
          </span>
        )}
      </div>

      {quiz.category && (
        <p className="text-xs text-violet-600 dark:text-violet-400 font-medium mb-4">
          {quiz.category.name}
        </p>
      )}

      <Link
        to={`/quiz/${quiz._id}`}
        className="inline-flex items-center gap-2 text-sm font-semibold text-violet-600 dark:text-violet-400 group-hover:gap-3 transition-all duration-300"
      >
        Start Quiz <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
};

export default QuizCard;
