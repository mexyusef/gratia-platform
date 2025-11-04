
import React from 'react';
import { LucideIcon } from 'lucide-react';

interface CompanyValueProps {
  icon: LucideIcon;
  title: string;
  description: string;
  color: string;
}

const CompanyValue = ({ icon: Icon, title, description, color }: CompanyValueProps) => {
  return (
    <div className="flex flex-col items-center text-center animate-fade-in">
      <div className={`w-16 h-16 ${color} rounded-full flex items-center justify-center shadow-lg mb-5`}>
        <Icon className="w-8 h-8 text-white" />
      </div>
      <h3 className="text-xl font-heading font-semibold text-gratia-navy mb-3">{title}</h3>
      <p className="text-gratia-navy/70">{description}</p>
    </div>
  );
};

export default CompanyValue;
