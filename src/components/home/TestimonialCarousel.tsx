
import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import GlassCard from '../ui/GlassCard';

interface Testimonial {
  quote: string;
  name: string;
  title: string;
  company: string;
  type: 'client' | 'analyst';
}

const testimonials: Testimonial[] = [
  {
    quote: "Gratia helped us find the perfect analyst for our market expansion project in just 48 hours. The quality of work exceeded our expectations.",
    name: "Sarah Chen",
    title: "VP of Strategy",
    company: "TechCorp",
    type: "client"
  },
  {
    quote: "The apprenticeship program at Gratia has been transformative for my career. I've gained invaluable skills and connections while working on real projects.",
    name: "Marcus Johnson",
    title: "Financial Analyst",
    company: "Gratia Platform",
    type: "analyst"
  },
  {
    quote: "We've reduced our hiring timeline from weeks to days, and the quality of analysts has been consistently excellent. Gratia is now our go-to resource.",
    name: "Priya Sharma",
    title: "Director of Analytics",
    company: "GlobalFinance",
    type: "client"
  },
  {
    quote: "The mentorship and community support at Gratia helped me transition from academia to industry seamlessly. I'm now working with Fortune 500 clients.",
    name: "David Rodriguez",
    title: "Data Scientist",
    company: "Gratia Platform",
    type: "analyst"
  }
];

const TestimonialCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!isPaused) {
      const interval = setInterval(() => {
        setActiveIndex((current) => (current + 1) % testimonials.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [isPaused]);

  const goToNext = () => {
    setActiveIndex((current) => (current + 1) % testimonials.length);
  };

  const goToPrev = () => {
    setActiveIndex((current) => (current - 1 + testimonials.length) % testimonials.length);
  };

  const handleCardHover = (isHovering: boolean) => {
    setIsPaused(isHovering);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gratia-navy/5">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
          <span className="inline-block bg-gratia-amber/10 text-gratia-amber font-medium px-4 py-1.5 rounded-full text-sm mb-5">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-gratia-navy">
            What our community says
          </h2>
          <p className="mt-4 text-lg text-gratia-navy/70">
            Join the growing community of analysts and clients creating success stories together.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div 
            className="overflow-hidden" 
            onMouseEnter={() => handleCardHover(true)}
            onMouseLeave={() => handleCardHover(false)}
          >
            <div 
              className="flex transition-transform duration-500 ease-in-out" 
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div key={index} className="w-full flex-shrink-0 px-4">
                  <GlassCard className="h-full">
                    <div className="flex flex-col h-full">
                      <div className="mb-4">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <span key={star} className="text-yellow-400 mr-1">★</span>
                        ))}
                      </div>
                      <blockquote className="flex-grow">
                        <p className="text-gratia-navy/80 text-lg italic">"{testimonial.quote}"</p>
                      </blockquote>
                      <div className="mt-6 pt-6 border-t border-gray-100 flex items-center">
                        <div className="w-12 h-12 bg-gratia-navy/10 rounded-full flex items-center justify-center">
                          <span className="text-gratia-navy font-medium">
                            {testimonial.name.charAt(0)}
                          </span>
                        </div>
                        <div className="ml-4">
                          <p className="font-medium text-gratia-navy">{testimonial.name}</p>
                          <p className="text-sm text-gratia-navy/70">
                            {testimonial.title}, {testimonial.company}
                          </p>
                        </div>
                        <div className="ml-auto">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            testimonial.type === 'client' ? 'bg-gratia-teal/10 text-gratia-teal' : 'bg-gratia-amber/10 text-gratia-amber'
                          }`}>
                            {testimonial.type === 'client' ? 'Client' : 'Analyst'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </GlassCard>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <button 
            onClick={goToPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-6 w-10 h-10 rounded-full bg-white shadow-elevated flex items-center justify-center text-gratia-navy hover:bg-gratia-navy hover:text-white transition-colors"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button 
            onClick={goToNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-6 w-10 h-10 rounded-full bg-white shadow-elevated flex items-center justify-center text-gratia-navy hover:bg-gratia-navy hover:text-white transition-colors"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Indicators */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-2.5 h-2.5 rounded-full transition-colors ${
                  activeIndex === index ? 'bg-gratia-navy' : 'bg-gratia-navy/30'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialCarousel;
