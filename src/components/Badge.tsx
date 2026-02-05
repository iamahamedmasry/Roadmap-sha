
import React from 'react';
import { Difficulty } from '../types';

interface BadgeProps {
  difficulty: Difficulty;
  size?: 'sm' | 'lg';
}

export const Badge: React.FC<BadgeProps> = ({ difficulty, size = 'sm' }) => {
  const styles = {
    Beginner: 'bg-emerald-50 text-emerald-700 border-emerald-200 shadow-emerald-100/50',
    Intermediate: 'bg-blue-50 text-blue-700 border-blue-200 shadow-blue-100/50',
    Advanced: 'bg-purple-50 text-purple-700 border-purple-200 shadow-purple-100/50',
  };

  const sizeStyles = {
    sm: 'px-2.5 py-0.5 text-[10px]',
    lg: 'px-4 py-1 text-xs',
  };

  return (
    <span className={`${sizeStyles[size]} rounded-full font-extrabold border shadow-sm ${styles[difficulty]} inline-flex items-center uppercase tracking-wider transition-all duration-300`}>
      {difficulty}
    </span>
  );
};
