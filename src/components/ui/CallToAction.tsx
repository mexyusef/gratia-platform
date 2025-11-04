
import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface CallToActionProps {
  title: string;
  subtitle: string;
  primaryButtonText: string;
  primaryButtonLink: string;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
}

const CallToAction = ({ 
  title, 
  subtitle, 
  primaryButtonText, 
  primaryButtonLink,
  secondaryButtonText,
  secondaryButtonLink
}: CallToActionProps) => {
  return (
    <section className="py-20 bg-gratia-navy/5">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-gradient-to-r from-gratia-navy to-gratia-teal rounded-2xl p-8 sm:p-12 text-center shadow-elevated">
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white mb-4 animate-fade-in">
            {title}
          </h2>
          <p className="text-lg text-white/90 max-w-2xl mx-auto mb-8 animate-fade-in animate-delay-100">
            {subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to={primaryButtonLink}
              className="btn bg-gratia-amber text-gratia-navy font-medium hover:bg-gratia-amber/90 h-12 px-6 flex items-center justify-center group animate-fade-in animate-delay-200"
            >
              <span>{primaryButtonText}</span>
              <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            
            {secondaryButtonText && secondaryButtonLink && (
              <Link
                to={secondaryButtonLink}
                className="btn bg-white/20 text-white hover:bg-white/30 h-12 px-6 flex items-center justify-center animate-fade-in animate-delay-300"
              >
                {secondaryButtonText}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
