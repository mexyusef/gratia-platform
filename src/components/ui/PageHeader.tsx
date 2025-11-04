
import React from 'react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  accentText?: string;
  className?: string;
}

const PageHeader = ({ title, subtitle, accentText, className }: PageHeaderProps) => {
  return (
    <div className={`bg-gradient-to-r from-gratia-navy to-gratia-teal py-20 px-4 sm:px-6 ${className || ''}`}>
      <div className="container max-w-7xl mx-auto text-center">
        {accentText && (
          <span className="inline-block bg-white/20 text-white font-medium px-4 py-1.5 rounded-full text-sm mb-5">
            {accentText}
          </span>
        )}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6 animate-fade-in">
          {title}
        </h1>
        {subtitle && (
          <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto animate-slide-up animate-delay-100">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
};

export default PageHeader;
