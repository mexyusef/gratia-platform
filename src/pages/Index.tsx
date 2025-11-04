
import React, { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/home/Hero';
import HowItWorks from '@/components/home/HowItWorks';
import FeatureShowcase from '@/components/home/FeatureShowcase';
import TestimonialCarousel from '@/components/home/TestimonialCarousel';

const Index = () => {
  // Smooth scroll effect for page load
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        <Hero />
        <HowItWorks />
        <FeatureShowcase />
        <TestimonialCarousel />
        
        {/* CTA Section */}
        <section className="py-20 bg-gratia-navy">
          <div className="container max-w-7xl mx-auto px-4 sm:px-6">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white mb-6 animate-fade-in">
                Ready to transform how you work with analysts?
              </h2>
              <p className="text-white/80 text-lg mb-8 animate-fade-in animate-delay-100">
                Join the Gratia platform today and connect with the perfect analysts for your projects.
              </p>
              <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4 animate-fade-in animate-delay-200">
                <Link
                  to="/signup"
                  className="btn bg-white text-gratia-navy hover:bg-white/90 h-12 px-6 py-3 font-medium group"
                >
                  <span>Get Started Now</span>
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  to="/contact"
                  className="btn border border-white text-white hover:bg-white/10 h-12 px-6 py-3 font-medium"
                >
                  Contact Sales
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
