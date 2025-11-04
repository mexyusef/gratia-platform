
import React from 'react';
import { cn } from '@/lib/utils';

interface SkillBadgeProps {
  name: string;
  level?: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SkillBadge = ({ 
  name, 
  level = 'intermediate', 
  size = 'md',
  className 
}: SkillBadgeProps) => {
  // Map levels to visual styles
  const levelStyles = {
    beginner: 'bg-blue-50 text-blue-600 border-blue-200',
    intermediate: 'bg-teal-50 text-gratia-teal border-teal-200',
    advanced: 'bg-purple-50 text-purple-600 border-purple-200',
    expert: 'bg-amber-50 text-amber-600 border-amber-200',
  };

  // Map sizes to text and padding styles
  const sizeStyles = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-3 py-1',
    lg: 'text-base px-4 py-1.5',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border font-medium transition-colors',
        levelStyles[level],
        sizeStyles[size],
        className
      )}
    >
      {name}
    </span>
  );
};

export default SkillBadge;
