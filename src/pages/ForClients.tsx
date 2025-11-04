import React from 'react';
import PageLayout from '@/components/layout/PageLayout';
import PageHeader from '@/components/ui/PageHeader';
import CallToAction from '@/components/ui/CallToAction';
import FeatureCard from '@/components/ui/FeatureCard';
import StatsSection from '@/components/ui/StatsSection';
import { 
  BarChart3,
  Briefcase,
  Clock,
  CreditCard,
  Database,
  FileSearch,
  Globe,
  Handshake,
  HeartHandshake,
  ListChecks,
  LucideIcon,
  ShieldCheck,
  Target,
  Users,
  Workflow,
  Zap
} from 'lucide-react';
import GlassCard from '@/components/ui/GlassCard';

interface IndustryCardProps {
  industry: string;
  description: string;
  skills: string[];
  delay?: '100' | '200' | '300' | '400' | '500' | 'none';
}

const IndustryCard = ({ industry, description, skills, delay = 'none' }: IndustryCardProps) => (
  <GlassCard 
    className="flex flex-col h-full"
    animation="slide-up"
    delay={delay}
  >
    <h3 className="text-xl font-heading font-semibold text-gratia-navy mb-3">{industry}</h3>
    <p className="text-gratia-navy/70 mb-4">{description}</p>
    <div className="mt-auto">
      <h4 className="font-medium text-gratia-navy mb-2">Common Skills:</h4>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <span 
            key={index}
            className="inline-block bg-gratia-navy/10 text-gratia-navy text-xs px-2 py-1 rounded-full"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  </GlassCard>
);

const ForClients = () => {
  interface Feature {
    icon: LucideIcon;
    title: string;
    description: string;
    color: string;
    delay?: '100' | '200' | '300' | '400' | '500' | 'none';
  }

  const talentBenefits: Feature[] = [
    {
      icon: ShieldCheck,
      title: 'Pre-Vetted Analysts',
      description: 'Every analyst undergoes a rigorous vetting process to ensure they meet our high standards of quality.',
      color: 'bg-gratia-navy',
      delay: '100'
    },
    {
      icon: Database,
      title: 'Specialized Expertise',
      description: 'Access analysts with specialized skills across various industries and analytical disciplines.',
      color: 'bg-gratia-teal',
      delay: '200'
    },
    {
      icon: Zap,
      title: 'Quick Matching',
      description: 'Our AI-powered platform finds the perfect analyst for your project in as little as 24 hours.',
      color: 'bg-gratia-amber',
      delay: '300'
    },
    {
      icon: HeartHandshake,
      title: 'Flexible Engagement',
      description: 'Hire analysts for short-term projects, ongoing work, or full-time roles based on your needs.',
      color: 'bg-blue-500',
      delay: '400'
    }
  ];

  const platformBenefits: Feature[] = [
    {
      icon: ListChecks,
      title: 'Quality Assurance',
      description: 'All work undergoes a rigorous quality check before delivery to ensure it meets your expectations.',
      color: 'bg-gratia-navy',
      delay: '100'
    },
    {
      icon: Clock,
      title: 'Time Efficiency',
      description: 'Save weeks of recruiting and interviewing time with our streamlined matching process.',
      color: 'bg-gratia-teal',
      delay: '200'
    },
    {
      icon: CreditCard,
      title: 'Cost Effectiveness',
      description: 'Pay only for the work you need, without the overhead costs of traditional hiring.',
      color: 'bg-gratia-amber',
      delay: '300'
    },
    {
      icon: Target,
      title: 'Strategic Insights',
      description: 'Gain valuable insights from specialists who bring fresh perspectives to your business challenges.',
      color: 'bg-blue-500',
      delay: '400'
    }
  ];

  const workflowFeatures: Feature[] = [
    {
      icon: FileSearch,
      title: 'Project Definition',
      description: 'Our guided workflow helps you clearly define your project requirements and desired outcomes.',
      color: 'bg-gratia-navy',
      delay: '100'
    },
    {
      icon: Users,
      title: 'Analyst Selection',
      description: 'Review profiles, portfolios, and ratings of matched analysts before making your selection.',
      color: 'bg-gratia-teal',
      delay: '200'
    },
    {
      icon: Workflow,
      title: 'Project Management',
      description: 'Track progress, share files, and communicate seamlessly through our integrated platform.',
      color: 'bg-gratia-amber',
      delay: '300'
    },
    {
      icon: Handshake,
      title: 'Delivery & Feedback',
      description: 'Receive completed work, provide feedback, and build ongoing relationships with top analysts.',
      color: 'bg-blue-500',
      delay: '400'
    }
  ];

  const industries = [
    {
      industry: 'Financial Services',
      description: 'From investment analysis to risk modeling, our analysts help financial institutions make data-driven decisions.',
      skills: ['Financial Modeling', 'Risk Analysis', 'Forecasting', 'Valuation'],
      delay: '100' as '100'
    },
    {
      industry: 'Healthcare',
      description: 'Our analysts help healthcare organizations optimize operations, analyze patient data, and improve care delivery.',
      skills: ['Patient Analytics', 'Healthcare Economics', 'Operational Efficiency', 'Compliance'],
      delay: '200' as '200'
    },
    {
      industry: 'Retail & E-commerce',
      description: 'Drive growth with insights on customer behavior, inventory optimization, and pricing strategies.',
      skills: ['Market Basket Analysis', 'Pricing Optimization', 'Demand Forecasting', 'Customer Segmentation'],
      delay: '300' as '300'
    },
    {
      industry: 'Technology',
      description: 'Our analysts help tech companies analyze user behavior, optimize products, and identify growth opportunities.',
      skills: ['Product Analytics', 'A/B Testing', 'Funnel Analysis', 'Retention Strategies'],
      delay: '400' as '400'
    },
    {
      industry: 'Manufacturing',
      description: 'Improve efficiency and reduce costs with data-driven insights on production processes and supply chains.',
      skills: ['Supply Chain Optimization', 'Quality Control', 'Predictive Maintenance', 'Cost Analysis'],
      delay: '100' as '100'
    },
    {
      industry: 'Marketing & Advertising',
      description: 'Maximize ROI with comprehensive analysis of campaign performance, audience segments, and channel effectiveness.',
      skills: ['Campaign Analytics', 'Attribution Modeling', 'Audience Analysis', 'Media Mix Optimization'],
      delay: '200' as '200'
    }
  ];

  const clientStats = [
    { value: '48%', label: 'Average Cost Savings' },
    { value: '75%', label: 'Faster Project Start' },
    { value: '4.8/5', label: 'Client Satisfaction' },
    { value: '92%', label: 'Repeat Client Rate' }
  ];

  return (
    <PageLayout>
      <PageHeader 
        title="For Clients" 
        subtitle="Access top-tier analytical talent on demand to solve your most complex business challenges."
        accentText="Client Solutions"
      />

      <section className="py-20 bg-white">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block bg-gratia-navy/10 text-gratia-navy font-medium px-4 py-1.5 rounded-full text-sm mb-5">
              Talent Access
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-gratia-navy">
              Access Exceptional Talent
            </h2>
            <p className="mt-4 text-lg text-gratia-navy/70">
              Our platform connects you with pre-vetted analysts who have the exact skills you need for your projects.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {talentBenefits.map((feature, index) => (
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

      <StatsSection stats={clientStats} />

      <section className="py-20 bg-gratia-navy/5">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block bg-gratia-teal/10 text-gratia-teal font-medium px-4 py-1.5 rounded-full text-sm mb-5">
              Platform Benefits
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-gratia-navy">
              Why Choose Gratia
            </h2>
            <p className="mt-4 text-lg text-gratia-navy/70">
              Our platform offers unique advantages that traditional hiring methods and freelance marketplaces don't provide.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {platformBenefits.map((feature, index) => (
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
            <span className="inline-block bg-gratia-amber/10 text-gratia-amber font-medium px-4 py-1.5 rounded-full text-sm mb-5">
              How It Works
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-gratia-navy">
              Simple, Streamlined Workflow
            </h2>
            <p className="mt-4 text-lg text-gratia-navy/70">
              Our platform makes it easy to find, hire, and collaborate with the perfect analyst for your project.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {workflowFeatures.map((feature, index) => (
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
            <span className="inline-block bg-blue-100 text-blue-600 font-medium px-4 py-1.5 rounded-full text-sm mb-5">
              Industries Served
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-gratia-navy">
              Solutions for Every Industry
            </h2>
            <p className="mt-4 text-lg text-gratia-navy/70">
              We provide specialized analytical talent across a wide range of industries and business functions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((industry, index) => (
              <IndustryCard 
                key={index}
                industry={industry.industry}
                description={industry.description}
                skills={industry.skills}
                delay={industry.delay}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block bg-gratia-navy/10 text-gratia-navy font-medium px-4 py-1.5 rounded-full text-sm mb-5">
              Pricing Models
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-gratia-navy">
              Flexible Engagement Options
            </h2>
            <p className="mt-4 text-lg text-gratia-navy/70">
              Choose the pricing model that best fits your project needs and budget requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <GlassCard className="flex flex-col h-full" animation="slide-up" delay="100">
              <div className="w-12 h-12 bg-gratia-navy rounded-full flex items-center justify-center shadow-lg mb-4">
                <Briefcase className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl font-heading font-semibold text-gratia-navy mb-3">Project-Based</h3>
              <p className="text-gratia-navy/70 mb-4">Fixed price for defined deliverables with clear milestones and timelines.</p>
              <div className="bg-gratia-navy/5 p-4 rounded-lg mb-4">
                <p className="text-gratia-navy font-medium">Best for:</p>
                <ul className="mt-2 space-y-2">
                  <li className="flex items-start">
                    <span className="text-gratia-teal mr-2">•</span>
                    <span className="text-gratia-navy/80">Well-defined analytical projects</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-gratia-teal mr-2">•</span>
                    <span className="text-gratia-navy/80">Fixed budget requirements</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-gratia-teal mr-2">•</span>
                    <span className="text-gratia-navy/80">Clear deliverable expectations</span>
                  </li>
                </ul>
              </div>
            </GlassCard>

            <GlassCard className="flex flex-col h-full" animation="slide-up" delay="200">
              <div className="w-12 h-12 bg-gratia-teal rounded-full flex items-center justify-center shadow-lg mb-4">
                <Clock className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl font-heading font-semibold text-gratia-navy mb-3">Hourly/Time-Based</h3>
              <p className="text-gratia-navy/70 mb-4">Pay only for the time spent working on your projects with transparent tracking.</p>
              <div className="bg-gratia-navy/5 p-4 rounded-lg mb-4">
                <p className="text-gratia-navy font-medium">Best for:</p>
                <ul className="mt-2 space-y-2">
                  <li className="flex items-start">
                    <span className="text-gratia-teal mr-2">•</span>
                    <span className="text-gratia-navy/80">Evolving project scopes</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-gratia-teal mr-2">•</span>
                    <span className="text-gratia-navy/80">Ongoing analytical support</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-gratia-teal mr-2">•</span>
                    <span className="text-gratia-navy/80">Flexible resource allocation</span>
                  </li>
                </ul>
              </div>
            </GlassCard>

            <GlassCard className="flex flex-col h-full" animation="slide-up" delay="300">
              <div className="w-12 h-12 bg-gratia-amber rounded-full flex items-center justify-center shadow-lg mb-4">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl font-heading font-semibold text-gratia-navy mb-3">Retainer Model</h3>
              <p className="text-gratia-navy/70 mb-4">Reserve dedicated analyst time each month for ongoing analytical needs.</p>
              <div className="bg-gratia-navy/5 p-4 rounded-lg mb-4">
                <p className="text-gratia-navy font-medium">Best for:</p>
                <ul className="mt-2 space-y-2">
                  <li className="flex items-start">
                    <span className="text-gratia-teal mr-2">•</span>
                    <span className="text-gratia-navy/80">Consistent analytical requirements</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-gratia-teal mr-2">•</span>
                    <span className="text-gratia-navy/80">Priority access to top talent</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-gratia-teal mr-2">•</span>
                    <span className="text-gratia-navy/80">Long-term strategic partnerships</span>
                  </li>
                </ul>
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      <CallToAction 
        title="Ready to Find Your Perfect Analyst?"
        subtitle="Join hundreds of businesses that have transformed their analytical capabilities with Gratia."
        primaryButtonText="Post a Project"
        primaryButtonLink="/signup"
        secondaryButtonText="Contact Sales"
        secondaryButtonLink="/contact"
      />
    </PageLayout>
  );
};

export default ForClients;
