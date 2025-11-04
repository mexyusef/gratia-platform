
import React from 'react';
import { cn } from '@/lib/utils';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  animation?: 'fade-in' | 'slide-up' | 'scale-in' | 'none';
  delay?: 'none' | '100' | '200' | '300' | '400' | '500';
}

const GlassCard = ({ 
  children, 
  className, 
  hover = true, 
  animation = 'none',
  delay = 'none',
  ...props 
}: GlassCardProps) => {
  const getAnimationClasses = () => {
    if (animation === 'none') return '';
    
    const animationClass = `animate-${animation}`;
    const delayClass = delay !== 'none' ? `animate-delay-${delay}` : '';
    
    return `${animationClass} ${delayClass}`;
  };

  return (
    <div 
      className={cn(
        'glass rounded-2xl p-6',
        hover && 'transition-all duration-300 hover:shadow-glass-hover',
        getAnimationClasses(),
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export default GlassCard;
