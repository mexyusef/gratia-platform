
import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export interface BenefitGroup {
  title: string;
  benefits: string[];
}

interface BenefitsComparisonProps {
  leftGroup: BenefitGroup;
  rightGroup: BenefitGroup;
}

const BenefitsComparison = ({ leftGroup, rightGroup }: BenefitsComparisonProps) => {
  return (
    <div className="mt-20">
      <div className="bg-gradient-to-r from-gratia-navy to-gratia-teal rounded-2xl overflow-hidden shadow-elevated">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="p-8 sm:p-12">
            <h3 className="text-2xl sm:text-3xl font-heading font-bold text-white mb-4">
              {leftGroup.title}
            </h3>
            <ul className="space-y-4">
              {leftGroup.benefits.map((item, i) => (
                <li key={i} className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-gratia-amber shrink-0 mt-0.5" />
                  <span className="ml-3 text-white/90">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="p-8 sm:p-12 bg-white/10">
            <h3 className="text-2xl sm:text-3xl font-heading font-bold text-white mb-4">
              {rightGroup.title}
            </h3>
            <ul className="space-y-4">
              {rightGroup.benefits.map((item, i) => (
                <li key={i} className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-gratia-amber shrink-0 mt-0.5" />
                  <span className="ml-3 text-white/90">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BenefitsComparison;
