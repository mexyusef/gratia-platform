
import React from 'react';
import PageLayout from '@/components/layout/PageLayout';
import PageHeader from '@/components/ui/PageHeader';
import CallToAction from '@/components/ui/CallToAction';
import FeatureCard from '@/components/ui/FeatureCard';
import StatsSection from '@/components/ui/StatsSection';
import SkillBadge from '@/components/ui/SkillBadge';
import { 
  Award, 
  BookOpen, 
  BriefcaseBusiness, 
  Calendar,

  CreditCard, 
  Compass, 
  FileText, 
  FolderKanban,
  GraduationCap, 
  LucideIcon, 
  MessageSquareText, 
  Network, 
  Target, 
  TrendingUp, 
  Users,
  Zap
} from 'lucide-react';

interface SkillCategoryProps {
  title: string;
  skills: string[];
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
}

const SkillCategory = ({ title, skills, level }: SkillCategoryProps) => (
  <div className="mb-8">
    <h3 className="text-xl font-heading font-semibold text-gratia-navy mb-4">{title}</h3>
    <div className="flex flex-wrap gap-2">
      {skills.map((skill, index) => (
        <SkillBadge key={index} name={skill} level={level} />
      ))}
    </div>
  </div>
);

const ForAnalysts = () => {
  interface Feature {
    icon: LucideIcon;
    title: string;
    description: string;
    color: string;
    delay?: '100' | '200' | '300' | '400' | '500' | 'none';
  }

  const opportunities: Feature[] = [
    {
      icon: BriefcaseBusiness,
      title: 'Flexible Projects',
      description: 'Choose from a variety of projects that match your skills and availability, from short-term to long-term engagements.',
      color: 'bg-gratia-navy',
      delay: '100'
    },
    {
      icon: Target,
      title: 'Industry Diversity',
      description: 'Work with clients across industries including finance, healthcare, retail, technology, and more.',
      color: 'bg-gratia-teal',
      delay: '200'
    },
    {
      icon: CreditCard,
      title: 'Competitive Compensation',
      description: 'Earn fair market rates with transparent pricing and secure, timely payments.',
      color: 'bg-gratia-amber',
      delay: '300'
    },
    {
      icon: Calendar,
      title: 'Work-Life Balance',
      description: 'Set your own schedule and availability, allowing you to balance work with other life priorities.',
      color: 'bg-blue-500',
      delay: '400'
    }
  ];

  const growthFeatures: Feature[] = [
    {
      icon: GraduationCap,
      title: 'Learning Pathways',
      description: 'Access structured learning paths designed to develop in-demand analytical skills and techniques.',
      color: 'bg-gratia-navy',
      delay: '100'
    },
    {
      icon: Users,
      title: 'Mentorship Program',
      description: 'Receive guidance from experienced analysts who provide feedback and career advice.',
      color: 'bg-gratia-teal',
      delay: '200'
    },
    {
      icon: Award,
      title: 'Certifications',
      description: 'Earn recognized certifications that validate your skills and enhance your professional credibility.',
      color: 'bg-gratia-amber',
      delay: '300'
    },
    {
      icon: TrendingUp,
      title: 'Career Progression',
      description: 'Follow clear advancement paths from junior analyst to expert level with increasing opportunities.',
      color: 'bg-blue-500',
      delay: '400'
    }
  ];

  const communityFeatures: Feature[] = [
    {
      icon: Network,
      title: 'Global Network',
      description: 'Connect with peers from around the world, sharing knowledge and building professional relationships.',
      color: 'bg-gratia-navy',
      delay: '100'
    },
    {
      icon: MessageSquareText,
      title: 'Discussion Forums',
      description: 'Participate in topic-based forums to ask questions, share insights, and collaborate on challenges.',
      color: 'bg-gratia-teal',
      delay: '200'
    },
    {
      icon: Compass,
      title: 'Peer Collaboration',
      description: 'Work alongside other analysts on complex projects, learning new approaches and techniques.',
      color: 'bg-gratia-amber',
      delay: '300'
    },
    {
      icon: Zap,
      title: 'Knowledge Sharing',
      description: 'Access and contribute to a growing library of resources, templates, and best practices.',
      color: 'bg-blue-500',
      delay: '400'
    }
  ];

  const platformFeatures: Feature[] = [
    {
      icon: FileText,
      title: 'Portfolio Builder',
      description: 'Showcase your best work and achievements in a professional portfolio visible to potential clients.',
      color: 'bg-gratia-navy',
      delay: '100'
    },
    {
      icon: BookOpen,
      title: 'Skill Assessment',
      description: 'Demonstrate your abilities through comprehensive skill assessments with detailed feedback.',
      color: 'bg-gratia-teal',
      delay: '200'
    },
    {
      icon: FolderKanban,
      title: 'Project Management',
      description: 'Access integrated tools for managing deliverables, communicating with clients, and tracking progress.',
      color: 'bg-gratia-amber',
      delay: '300'
    },
    {
      icon: CreditCard,
      title: 'Secure Payments',
      description: 'Receive payments reliably through our secure platform with full transparency and protection.',
      color: 'bg-blue-500',
      delay: '400'
    }
  ];

  const analystStats = [
    { value: '$75/hr', label: 'Average Hourly Rate' },
    { value: '45+', label: 'Hours of Training' },
    { value: '93%', label: 'Contract Renewal Rate' },
    { value: '12', label: 'Industries Served' }
  ];

  return (
    <PageLayout>
      <PageHeader 
        title="For Analysts" 
        subtitle="Build your career, expand your skills, and connect with exciting opportunities on the Gratia platform."
        accentText="Analyst Opportunities"
      />

      <section className="py-20 bg-white">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block bg-gratia-navy/10 text-gratia-navy font-medium px-4 py-1.5 rounded-full text-sm mb-5">
              Work Opportunities
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-gratia-navy">
              Find Rewarding Projects
            </h2>
            <p className="mt-4 text-lg text-gratia-navy/70">
              Access a wide range of analytical projects that match your skills, interests, and career goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {opportunities.map((feature, index) => (
              <FeatureCard 
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                color={feature.color}
                delay={feature.delay}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gratia-navy/5">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block bg-gratia-teal/10 text-gratia-teal font-medium px-4 py-1.5 rounded-full text-sm mb-5">
              Skills Development
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-gratia-navy">
              Grow Your Expertise
            </h2>
            <p className="mt-4 text-lg text-gratia-navy/70">
              Continuous learning and development are at the heart of the Gratia experience for analysts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {growthFeatures.map((feature, index) => (
              <FeatureCard 
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                color={feature.color}
                delay={feature.delay}
              />
            ))}
          </div>
        </div>
      </section>

      <StatsSection stats={analystStats} />

      <section className="py-20 bg-gratia-navy/5">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block bg-gratia-amber/10 text-gratia-amber font-medium px-4 py-1.5 rounded-full text-sm mb-5">
              Community
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-gratia-navy">
              Join a Vibrant Community
            </h2>
            <p className="mt-4 text-lg text-gratia-navy/70">
              Connect with fellow analysts, share knowledge, and build lasting professional relationships.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {communityFeatures.map((feature, index) => (
              <FeatureCard 
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                color={feature.color}
                delay={feature.delay}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block bg-blue-100 text-blue-600 font-medium px-4 py-1.5 rounded-full text-sm mb-5">
              Platform Tools
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-gratia-navy">
              Powerful Tools for Success
            </h2>
            <p className="mt-4 text-lg text-gratia-navy/70">
              Our platform provides everything you need to showcase your skills, manage projects, and receive payment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {platformFeatures.map((feature, index) => (
              <FeatureCard 
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                color={feature.color}
                delay={feature.delay}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gratia-navy/5">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <span className="inline-block bg-gratia-navy/10 text-gratia-navy font-medium px-4 py-1.5 rounded-full text-sm mb-5">
                In-Demand Skills
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold text-gratia-navy">
                Skills in High Demand
              </h2>
              <p className="mt-4 text-lg text-gratia-navy/70">
                These are some of the most requested skills from our clients across various industries.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-subtle p-8">
              <SkillCategory 
                title="Data Analysis" 
                skills={['SQL', 'Excel', 'Python', 'R', 'Tableau', 'Power BI', 'Data Cleaning', 'Statistical Analysis']}
                level="advanced"
              />
              
              <SkillCategory 
                title="Business Analysis" 
                skills={['Requirements Gathering', 'Process Modeling', 'SWOT Analysis', 'User Stories', 'Agile', 'BPMN']}
                level="intermediate"
              />
              
              <SkillCategory 
                title="Financial Analysis" 
                skills={['Financial Modeling', 'Valuation', 'Forecasting', 'Budgeting', 'M&A Analysis', 'Risk Assessment']}
                level="expert"
              />
              
              <SkillCategory 
                title="Marketing Analysis" 
                skills={['Customer Segmentation', 'Campaign Analysis', 'Market Research', 'Cohort Analysis', 'Attribution Modeling']}
                level="beginner"
              />
            </div>
          </div>
        </div>
      </section>

      <CallToAction 
        title="Ready to Start Your Analyst Journey?"
        subtitle="Join thousands of analysts who are growing their careers with Gratia."
        primaryButtonText="Apply Now"
        primaryButtonLink="/signup"
        secondaryButtonText="Learn More"
        secondaryButtonLink="/how-it-works"
      />
    </PageLayout>
  );
};

export default ForAnalysts;
