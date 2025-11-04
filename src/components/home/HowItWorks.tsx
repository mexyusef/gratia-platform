
import React from 'react';
import { CheckCircle2, Users, BarChart4, Briefcase } from 'lucide-react';
import GlassCard from '../ui/GlassCard';

const HowItWorks = () => {
  const steps = [
    {
      icon: <Users className="w-6 h-6 text-white" />,
      title: 'Vetted Analysts',
      description: 'All analysts undergo a rigorous assessment process to validate their skills and expertise.',
      color: 'bg-gratia-navy',
      delay: '100'
    },
    {
      icon: <BarChart4 className="w-6 h-6 text-white" />,
      title: 'Personalized Matching',
      description: 'Our AI-powered platform matches clients with the perfect analysts based on project requirements.',
      color: 'bg-gratia-teal',
      delay: '200'
    },
    {
      icon: <Briefcase className="w-6 h-6 text-white" />,
      title: 'Seamless Collaboration',
      description: 'Integrated tools make project management, communication, and deliverable tracking effortless.',
      color: 'bg-gratia-amber',
      delay: '300'
    },
    {
      icon: <CheckCircle2 className="w-6 h-6 text-white" />,
      title: 'Quality Assurance',
      description: 'Every project deliverable undergoes a quality check by senior analysts before delivery.',
      color: 'bg-blue-500',
      delay: '400'
    }
  ];

  return (
    <section className="py-20 bg-gratia-navy/5">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
          <span className="inline-block bg-gratia-navy/10 text-gratia-navy font-medium px-4 py-1.5 rounded-full text-sm mb-5">
            How Gratia Works
          </span>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-gratia-navy">
            Connecting exceptional talent with the right opportunities
          </h2>
          <p className="mt-4 text-lg text-gratia-navy/70">
            Our platform streamlines the process of finding, vetting, and managing analytical talent, saving you time and ensuring quality results.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <GlassCard 
              key={index}
              className="flex flex-col items-center text-center"
              animation="slide-up"
              delay={step.delay as "100" | "200" | "300" | "400" | "500" | "none"}
            >
              <div className={`w-14 h-14 ${step.color} rounded-full flex items-center justify-center shadow-lg mb-5`}>
                {step.icon}
              </div>
              <h3 className="text-xl font-heading font-semibold text-gratia-navy mb-3">{step.title}</h3>
              <p className="text-gratia-navy/70">{step.description}</p>
            </GlassCard>
          ))}
        </div>

        <div className="mt-20">
          <div className="bg-gradient-to-r from-gratia-navy to-gratia-teal rounded-2xl overflow-hidden shadow-elevated">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="p-8 sm:p-12">
                <h3 className="text-2xl sm:text-3xl font-heading font-bold text-white mb-4">
                  For Clients
                </h3>
                <ul className="space-y-4">
                  {[
                    'Access to pre-vetted analytical talent',
                    'Flexible hiring options (project-based, hourly, retainer)',
                    'Seamless onboarding and project management',
                    'Quality assurance on all deliverables'
                  ].map((item, i) => (
                    <li key={i} className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-gratia-amber shrink-0 mt-0.5" />
                      <span className="ml-3 text-white/90">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-8 sm:p-12 bg-white/10">
                <h3 className="text-2xl sm:text-3xl font-heading font-bold text-white mb-4">
                  For Analysts
                </h3>
                <ul className="space-y-4">
                  {[
                    'Flexible work opportunities with top organizations',
                    'Continuous skill development through apprenticeships',
                    'Community of peers and mentors',
                    'Career progression and portfolio building'
                  ].map((item, i) => (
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
      </div>
    </section>
  );
};

export default HowItWorks;
