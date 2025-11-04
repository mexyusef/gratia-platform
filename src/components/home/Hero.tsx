
import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import GlassCard from '../ui/GlassCard';
import SkillBadge from '../ui/SkillBadge';

// Create a hero background SVG
const HeroBackground = () => (
  <div className="absolute inset-0 overflow-hidden -z-10">
    <div className="absolute top-0 left-0 right-0 h-[500px] bg-gradient-to-b from-gratia-teal/5 to-transparent" />
    <div className="absolute top-20 left-[10%] w-64 h-64 rounded-full bg-gratia-amber/10 blur-3xl" />
    <div className="absolute top-40 right-[15%] w-72 h-72 rounded-full bg-gratia-teal/10 blur-3xl" />
    <div className="absolute top-60 left-[30%] w-80 h-80 rounded-full bg-gratia-navy/5 blur-3xl" />
  </div>
);

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 sm:pb-32 overflow-hidden">
      <HeroBackground />
      <div className="container max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Hero Content */}
          <div className="max-w-2xl animate-fade-in">
            <span className="inline-block bg-gratia-teal/10 text-gratia-teal font-medium px-4 py-1.5 rounded-full text-sm mb-5">
              Tech-Enabled Superanalysts Platform
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-heading font-bold leading-tight text-gratia-navy">
              Connect with <span className="text-gratia-teal">exceptional</span> analysts on demand
            </h1>
            <p className="mt-6 text-lg text-gratia-navy/80 leading-relaxed">
              Gratia connects clients with highly skilled analysts while offering analysts opportunities to upskill and gain real-world experience through our apprenticeship model.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link to="/signup" className="btn-primary group">
                <span>Get Started</span>
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link to="/how-it-works" className="btn-outline mt-4 sm:mt-0">
                Learn How It Works
              </Link>
            </div>
            {/* Stats */}
            <div className="mt-12 grid grid-cols-3 gap-4">
              {[
                { number: '500+', label: 'Skilled Analysts' },
                { number: '95%', label: 'Client Satisfaction' },
                { number: '10K+', label: 'Projects Completed' }
              ].map((stat, index) => (
                <div key={index} className="animate-fade-in" style={{ animationDelay: `${300 + (index * 100)}ms` }}>
                  <p className="text-2xl sm:text-3xl font-heading font-bold text-gratia-navy">{stat.number}</p>
                  <p className="text-sm text-gratia-navy/70">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Animated Card Stack */}
          <div className="relative h-[460px] hidden lg:block">
            {/* Analyst Card */}
            <GlassCard 
              className="absolute right-0 top-0 w-[360px] animate-float"
              animation="fade-in"
              delay="300"
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full bg-gratia-teal/10 flex items-center justify-center text-gratia-teal">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2"></path>
                    <circle cx="9" cy="7" r="4"></circle>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                  </svg>
                </div>
                <div className="ml-4">
                  <h3 className="font-heading font-semibold text-gratia-navy">Certified Analysts</h3>
                  <p className="text-sm text-gratia-navy/70">Pre-vetted experts ready to work</p>
                </div>
              </div>
              <div className="mt-4 space-y-2">
                <div className="flex flex-wrap gap-2">
                  <SkillBadge name="Data Analysis" level="expert" />
                  <SkillBadge name="Business Intelligence" level="advanced" />
                  <SkillBadge name="Financial Modeling" />
                  <SkillBadge name="Python" level="advanced" />
                  <SkillBadge name="Market Research" />
                </div>
              </div>
            </GlassCard>

            {/* Client Card */}
            <GlassCard 
              className="absolute left-0 top-[150px] w-[380px] animate-float" 
              style={{ animationDelay: '1s' }}
              animation="fade-in"
              delay="400"
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full bg-gratia-amber/10 flex items-center justify-center text-gratia-amber">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                    <line x1="8" y1="21" x2="16" y2="21"></line>
                    <line x1="12" y1="17" x2="12" y2="21"></line>
                  </svg>
                </div>
                <div className="ml-4">
                  <h3 className="font-heading font-semibold text-gratia-navy">Client Satisfaction</h3>
                  <p className="text-sm text-gratia-navy/70">Fast, reliable analytical support</p>
                </div>
              </div>
              <div className="mt-3">
                <div className="flex items-center">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg key={star} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                  <span className="ml-2 text-sm text-gratia-navy/70">5.0 (128 reviews)</span>
                </div>
                <p className="mt-3 text-sm text-gratia-navy/90 italic">
                  "Gratia helped us find the perfect analyst for our market expansion project in just 48 hours. The quality of work exceeded our expectations."
                </p>
                <div className="mt-4 flex items-center">
                  <div className="h-8 w-8 rounded-full bg-gratia-navy/10"></div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gratia-navy">Sarah Chen</p>
                    <p className="text-xs text-gratia-navy/70">VP of Strategy, TechCorp</p>
                  </div>
                </div>
              </div>
            </GlassCard>

            {/* Skills Card */}
            <GlassCard 
              className="absolute right-[40px] bottom-0 w-[320px] animate-float" 
              style={{ animationDelay: '1.5s' }}
              animation="fade-in"
              delay="500"
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full bg-gratia-navy/10 flex items-center justify-center text-gratia-navy">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 20h9"></path>
                    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
                  </svg>
                </div>
                <div className="ml-4">
                  <h3 className="font-heading font-semibold text-gratia-navy">Apprenticeship Model</h3>
                  <p className="text-sm text-gratia-navy/70">Continuous skill development</p>
                </div>
              </div>
              <div className="mt-3 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gratia-navy/90">Data Visualization</span>
                  <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="bg-gratia-teal h-full rounded-full" style={{ width: '85%' }}></div>
                  </div>
                  <span className="text-sm font-medium text-gratia-navy">85%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gratia-navy/90">Financial Analysis</span>
                  <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="bg-gratia-teal h-full rounded-full" style={{ width: '92%' }}></div>
                  </div>
                  <span className="text-sm font-medium text-gratia-navy">92%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gratia-navy/90">ML Model Building</span>
                  <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="bg-gratia-teal h-full rounded-full" style={{ width: '78%' }}></div>
                  </div>
                  <span className="text-sm font-medium text-gratia-navy">78%</span>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
