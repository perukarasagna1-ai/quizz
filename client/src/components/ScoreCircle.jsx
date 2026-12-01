import React, { useEffect, useState } from 'react';

const ScoreCircle = ({ score, total, size = 180 }) => {
  const [animatedScore, setAnimatedScore] = useState(0);
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;

  const radius = (size - 20) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animatedScore / 100) * circumference;

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedScore(percentage), 300);
    return () => clearTimeout(timer);
  }, [percentage]);

  const getColor = () => {
    if (percentage >= 80) return { stroke: '#22c55e', text: 'text-green-500', bg: 'from-green-500 to-emerald-500' };
    if (percentage >= 60) return { stroke: '#3b82f6', text: 'text-blue-500', bg: 'from-blue-500 to-cyan-500' };
    if (percentage >= 40) return { stroke: '#f59e0b', text: 'text-yellow-500', bg: 'from-yellow-500 to-amber-500' };
    return { stroke: '#ef4444', text: 'text-red-500', bg: 'from-red-500 to-rose-500' };
  };

  const color = getColor();
  const center = size / 2;

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        {/* Background circle */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          stroke="currentColor"
          strokeWidth="10"
          fill="none"
          className="text-gray-200 dark:text-white/10"
        />
        {/* Animated progress circle */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          stroke={color.stroke}
          strokeWidth="10"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-[1500ms] ease-out"
          style={{ filter: `drop-shadow(0 0 6px ${color.stroke}40)` }}
        />
      </svg>
      {/* Center text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={`text-4xl font-bold ${color.text}`}>{animatedScore}%</span>
        <span className="text-sm text-gray-500 dark:text-gray-400 mt-1">{score}/{total}</span>
      </div>
    </div>
  );
};

export default ScoreCircle;
