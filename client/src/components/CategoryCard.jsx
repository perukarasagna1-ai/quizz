import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';
import * as LucideIcons from 'lucide-react';

const CategoryCard = ({ category }) => {
  const IconComponent = LucideIcons[category.icon] || BookOpen;

  return (
    <Link
      to={`/categories/${category.slug}`}
      className="glass-card p-6 card-hover group block"
    >
      <div
        className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${category.color || 'from-violet-500 to-purple-600'} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}
      >
        <IconComponent className="w-7 h-7 text-white" />
      </div>

      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
        {category.name}
      </h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 line-clamp-2">
        {category.description}
      </p>

      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">
          {category.quizCount || 0} quizzes
        </span>
        <span className="inline-flex items-center gap-1 text-sm font-semibold text-violet-600 dark:text-violet-400 group-hover:gap-2 transition-all duration-300">
          Explore <ArrowRight className="w-4 h-4" />
        </span>
      </div>
    </Link>
  );
};

export default CategoryCard;
