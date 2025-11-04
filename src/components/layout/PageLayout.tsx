
import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import ChatbotFAB from '@/components/ui/ChatbotFAB';

interface PageLayoutProps {
  children: React.ReactNode;
  className?: string;
}

const PageLayout = ({ children, className = '' }: PageLayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className={`flex-grow mt-16 sm:mt-20 ${className}`}>
        {children}
      </main>
      <Footer />
      <ChatbotFAB />
    </div>
  );
};

export default PageLayout;
