
import React from 'react';
import GlassCard from './GlassCard';
import { LucideIcon } from 'lucide-react';

export interface ProcessStep {
  icon: LucideIcon;
  title: string;
  description: string;
  color: string;
  delay?: '100' | '200' | '300' | '400' | '500' | 'none';
}

interface ProcessStepsProps {
  steps: ProcessStep[];
  title: string;
  subtitle: string;
  accentText?: string;
}

const ProcessSteps = ({ steps, title, subtitle, accentText }: ProcessStepsProps) => {
  return (
    <section className="py-20 bg-gratia-navy/5">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
          {accentText && (
            <span className="inline-block bg-gratia-navy/10 text-gratia-navy font-medium px-4 py-1.5 rounded-full text-sm mb-5">
              {accentText}
            </span>
          )}
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-gratia-navy">
            {title}
          </h2>
          <p className="mt-4 text-lg text-gratia-navy/70">
            {subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <GlassCard 
                key={index}
                className="flex flex-col items-center text-center"
                animation="slide-up"
                delay={step.delay || 'none'}
              >
                <div className={`w-14 h-14 ${step.color} rounded-full flex items-center justify-center shadow-lg mb-5`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-heading font-semibold text-gratia-navy mb-3">{step.title}</h3>
                <p className="text-gratia-navy/70">{step.description}</p>
              </GlassCard>
            )
          })}
        </div>
      </div>
    </section>
  );
};

export default ProcessSteps;
