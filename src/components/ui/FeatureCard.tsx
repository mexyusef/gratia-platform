
import React from 'react';
import { LucideIcon } from 'lucide-react';
import GlassCard from './GlassCard';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  color: string;
  delay?: '100' | '200' | '300' | '400' | '500' | 'none';
}

const FeatureCard = ({ icon: Icon, title, description, color, delay = 'none' }: FeatureCardProps) => {
  return (
    <GlassCard 
      className="flex flex-col h-full"
      animation="slide-up" 
      delay={delay}
    >
      <div className={`w-12 h-12 ${color} rounded-full flex items-center justify-center shadow-lg mb-4`}>
        <Icon className="w-5 h-5 text-white" />
      </div>
      <h3 className="text-lg font-heading font-semibold text-gratia-navy mb-2">{title}</h3>
      <p className="text-gratia-navy/70 mt-auto">{description}</p>
    </GlassCard>
  );
};

export default FeatureCard;
