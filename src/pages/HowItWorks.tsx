
import React from 'react';
import PageLayout from '@/components/layout/PageLayout';
import PageHeader from '@/components/ui/PageHeader';
import ProcessSteps from '@/components/ui/ProcessSteps';
import BenefitsComparison from '@/components/ui/BenefitsComparison';
import CallToAction from '@/components/ui/CallToAction';
import StatsSection from '@/components/ui/StatsSection';
import { CheckCircle2, Users, BarChart4, Briefcase, ArrowRight, Zap, Shield, LayoutGrid } from 'lucide-react';
import { ProcessStep } from '@/components/ui/ProcessSteps';

const HowItWorks = () => {
  const platformSteps: ProcessStep[] = [
    {
      icon: Users,
      title: 'Vetted Analysts',
      description: 'All analysts undergo a rigorous assessment process to validate their skills and expertise.',
      color: 'bg-gratia-navy',
      delay: '100'
    },
    {
      icon: BarChart4,
      title: 'Personalized Matching',
      description: 'Our AI-powered platform matches clients with the perfect analysts based on project requirements.',
      color: 'bg-gratia-teal',
      delay: '200'
    },
    {
      icon: Briefcase,
      title: 'Seamless Collaboration',
      description: 'Integrated tools make project management, communication, and deliverable tracking effortless.',
      color: 'bg-gratia-amber',
      delay: '300'
    },
    {
      icon: CheckCircle2,
      title: 'Quality Assurance',
      description: 'Every project deliverable undergoes a quality check by senior analysts before delivery.',
      color: 'bg-blue-500',
      delay: '400'
    }
  ];

  const clientJourneySteps: ProcessStep[] = [
    {
      icon: Shield,
      title: 'Create Your Profile',
      description: 'Sign up and tell us about your company and the types of analytical work you need.',
      color: 'bg-gratia-navy',
      delay: '100'
    },
    {
      icon: LayoutGrid,
      title: 'Post a Project',
      description: 'Describe your project needs, timeline, and budget through our guided workflow.',
      color: 'bg-gratia-teal',
      delay: '200'
    },
    {
      icon: Users,
      title: 'Review Matched Analysts',
      description: 'Our AI matches you with pre-vetted analysts that have the right skills and availability.',
      color: 'bg-gratia-amber',
      delay: '300'
    },
    {
      icon: Zap,
      title: 'Collaborate & Succeed',
      description: 'Work directly with your analysts through our platform with integrated tools and support.',
      color: 'bg-blue-500',
      delay: '400'
    }
  ];

  const analystJourneySteps: ProcessStep[] = [
    {
      icon: Shield,
      title: 'Apply & Get Verified',
      description: 'Create your profile and complete our assessment process to validate your skills.',
      color: 'bg-gratia-navy',
      delay: '100'
    },
    {
      icon: BarChart4,
      title: 'Enhance Your Skills',
      description: 'Access learning resources and mentorship to continuously improve your capabilities.',
      color: 'bg-gratia-teal',
      delay: '200'
    },
    {
      icon: Briefcase,
      title: 'Find Opportunities',
      description: 'Get matched with projects that align with your skills, interests, and availability.',
      color: 'bg-gratia-amber',
      delay: '300'
    },
    {
      icon: ArrowRight,
      title: 'Build Your Career',
      description: 'Gain experience, build your portfolio, and advance your analytical career through our platform.',
      color: 'bg-blue-500',
      delay: '400'
    }
  ];

  const clientBenefits = {
    title: 'For Clients',
    benefits: [
      'Access to pre-vetted analytical talent',
      'Flexible hiring options (project-based, hourly, retainer)',
      'Seamless onboarding and project management',
      'Quality assurance on all deliverables',
      'Transparent pricing and payment protection'
    ]
  };

  const analystBenefits = {
    title: 'For Analysts',
    benefits: [
      'Flexible work opportunities with top organizations',
      'Continuous skill development through apprenticeships',
      'Community of peers and mentors',
      'Career progression and portfolio building',
      'Timely payments and fair compensation'
    ]
  };

  const platformStats = [
    { value: '98%', label: 'Client Satisfaction' },
    { value: '24h', label: 'Average Match Time' },
    { value: '3,500+', label: 'Vetted Analysts' },
    { value: '92%', label: 'Project Success Rate' }
  ];

  return (
    <PageLayout>
      <PageHeader 
        title="How Gratia Works" 
        subtitle="Connecting exceptional talent with the right opportunities through our AI-powered platform."
        accentText="The Gratia Platform"
      />

      <ProcessSteps 
        steps={platformSteps}
        title="Our Platform Approach"
        subtitle="We've built a streamlined process to connect clients with analysts while ensuring quality and efficiency at every step."
        accentText="Platform Overview"
      />

      <div className="py-16 bg-white">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block bg-gratia-teal/10 text-gratia-teal font-medium px-4 py-1.5 rounded-full text-sm mb-5">
              Platform Journey
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-gratia-navy mb-4">
              The Complete Journey
            </h2>
            <p className="text-lg text-gratia-navy/70">
              Our platform serves both clients and analysts with tailored experiences designed to meet their specific needs.
            </p>
          </div>

          <div className="mt-8">
            <h3 className="text-2xl font-heading font-semibold text-gratia-navy text-center mb-12">
              Client Journey
            </h3>
            <ProcessSteps 
              steps={clientJourneySteps}
              title=""
              subtitle=""
            />
          </div>

          <div className="mt-16">
            <h3 className="text-2xl font-heading font-semibold text-gratia-navy text-center mb-12">
              Analyst Journey
            </h3>
            <ProcessSteps 
              steps={analystJourneySteps}
              title=""
              subtitle=""
            />
          </div>

          <BenefitsComparison
            leftGroup={clientBenefits}
            rightGroup={analystBenefits}
          />
        </div>
      </div>

      <StatsSection stats={platformStats} />
      
      <CallToAction 
        title="Ready to Get Started?"
        subtitle="Join Gratia today and experience the future of analytical talent matching."
        primaryButtonText="Sign Up Now"
        primaryButtonLink="/signup"
        secondaryButtonText="Learn More"
        secondaryButtonLink="/for-clients"
      />
    </PageLayout>
  );
};

export default HowItWorks;
