
import React from 'react';
import { UserCheck, Brain, Target, LineChart, BarChart, PieChart } from 'lucide-react';
import GlassCard from '../ui/GlassCard';

const FeatureShowcase = () => {
  const features = [
    {
      icon: <UserCheck className="w-6 h-6 text-gratia-teal" />,
      title: 'AI-Powered Matching',
      description: 'Our intelligent matching algorithm pairs clients with the perfect analysts based on skills, experience, and project requirements.'
    },
    {
      icon: <Brain className="w-6 h-6 text-gratia-teal" />,
      title: 'Skill Development',
      description: 'Personalized learning paths help analysts continuously improve their skills and stay ahead of industry trends.'
    },
    {
      icon: <Target className="w-6 h-6 text-gratia-teal" />,
      title: 'Project Management',
      description: 'Integrated tools for seamless collaboration, milestone tracking, and deliverable management.'
    },
    {
      icon: <LineChart className="w-6 h-6 text-gratia-teal" />,
      title: 'Performance Analytics',
      description: 'Comprehensive metrics and feedback systems to track analyst performance and client satisfaction.'
    }
  ];

  return (
    <section className="py-20">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
          <span className="inline-block bg-gratia-teal/10 text-gratia-teal font-medium px-4 py-1.5 rounded-full text-sm mb-5">
            Platform Features
          </span>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-gratia-navy">
            Technology-enabled expertise at your fingertips
          </h2>
          <p className="mt-4 text-lg text-gratia-navy/70">
            Our platform combines cutting-edge technology with human expertise to deliver exceptional analytical services.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <GlassCard 
              key={index} 
              className="flex"
              animation="fade-in"
              delay={(100 * (index + 1)).toString() as "100" | "200" | "300" | "400" | "500" | "none"}
            >
              <div className="bg-white/50 rounded-xl p-4 mr-5">
                {feature.icon}
              </div>
              <div>
                <h3 className="font-heading font-semibold text-gratia-navy text-xl mb-2">{feature.title}</h3>
                <p className="text-gratia-navy/70">{feature.description}</p>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Analytics Dashboard Preview */}
        <div className="mt-24 animate-slide-up">
          <div className="rounded-2xl shadow-elevated overflow-hidden bg-white p-2 md:p-4">
            <div className="bg-gratia-navy rounded-xl p-4 md:p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-heading font-bold text-white text-lg">Analytics Dashboard</h3>
                <div className="flex space-x-2">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* Mock Chart 1 */}
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="text-white font-medium text-sm">Project Progress</h4>
                    <BarChart className="w-4 h-4 text-gratia-amber" />
                  </div>
                  <div className="h-40 flex items-end justify-between">
                    {[35, 45, 55, 65, 78, 88, 92].map((height, i) => (
                      <div key={i} className="w-full mx-1">
                        <div 
                          className="bg-gradient-to-t from-gratia-teal/80 to-gratia-teal rounded-t-sm" 
                          style={{ height: `${height}%` }}
                        ></div>
                        <div className="text-center text-xs text-white/70 mt-1">
                          {`D${i+1}`}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Mock Chart 2 */}
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="text-white font-medium text-sm">Analyst Performance</h4>
                    <LineChart className="w-4 h-4 text-gratia-amber" />
                  </div>
                  <div className="h-40 relative">
                    <div className="absolute bottom-0 left-0 right-0 top-0 grid grid-rows-4 gap-0">
                      {[1, 2, 3, 4].map((_, i) => (
                        <div key={i} className="border-t border-white/10 flex justify-between">
                          <span className="text-white/40 text-xs">{100 - i * 25}%</span>
                          <span className="text-white/40 text-xs"></span>
                        </div>
                      ))}
                    </div>
                    <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                      <polyline
                        points="0,50 15,45 30,35 45,40 60,20 75,25 90,15 100,10"
                        fill="none"
                        stroke="#2A9D8F"
                        strokeWidth="2"
                        vectorEffect="non-scaling-stroke"
                      />
                      <polyline
                        points="0,70 15,75 30,65 45,60 60,55 75,40 90,30 100,35"
                        fill="none"
                        stroke="#F4A261"
                        strokeWidth="2"
                        vectorEffect="non-scaling-stroke"
                      />
                    </svg>
                  </div>
                </div>
                
                {/* Mock Chart 3 */}
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="text-white font-medium text-sm">Project Categories</h4>
                    <PieChart className="w-4 h-4 text-gratia-amber" />
                  </div>
                  <div className="h-40 flex items-center justify-center">
                    <div className="w-32 h-32 rounded-full border-8 border-[#2A9D8F] relative">
                      <div className="absolute inset-0 rounded-full border-8 border-transparent border-t-[#F4A261] rotate-[45deg]"></div>
                      <div className="absolute inset-0 rounded-full border-8 border-transparent border-r-[#1A365D] rotate-[45deg]"></div>
                      <div className="absolute inset-0 rounded-full border-8 border-transparent border-b-[#94D2BD] rotate-[90deg]"></div>
                      <div className="w-16 h-16 bg-white/10 rounded-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <p className="text-center text-sm text-gratia-navy/60 mt-4">
            Interactive dashboards provide real-time insights into project progress and analyst performance
          </p>
        </div>
      </div>
    </section>
  );
};

export default FeatureShowcase;
