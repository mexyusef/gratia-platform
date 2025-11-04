
import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/contexts/ThemeContext';

const ChatbotFAB = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { theme } = useTheme();

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {isOpen && (
        <div className={`mb-4 w-80 h-96 rounded-lg shadow-elevated ${
          theme === 'light' ? 'bg-white' : 'bg-gratia-navy'
        } border border-border animate-scale-in overflow-hidden`}>
          <div className={`p-4 border-b ${
            theme === 'light' ? 'bg-gradient-to-r from-gratia-navy to-gratia-teal' : 'bg-gratia-dark'
          } text-white flex justify-between items-center`}>
            <h3 className="font-medium">Chat Support</h3>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={toggleChat}
              className="h-6 w-6 rounded-full hover:bg-white/20 text-white"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          <div className="p-4 h-[calc(100%-64px)] flex flex-col">
            <div className="flex-grow overflow-y-auto mb-4">
              <div className={`p-3 rounded-lg mb-2 max-w-[85%] ${
                theme === 'light' ? 'bg-muted' : 'bg-gray-800'
              }`}>
                How can I help you today?
              </div>
            </div>
            <div className={`rounded-md border ${
              theme === 'light' ? 'border-muted-foreground/20' : 'border-gray-700'
            } p-2`}>
              <input 
                type="text" 
                placeholder="Type your message..." 
                className={`w-full bg-transparent focus:outline-none ${
                  theme === 'light' ? 'placeholder:text-muted-foreground/50' : 'placeholder:text-gray-500'
                }`}
              />
            </div>
          </div>
        </div>
      )}
      <Button
        onClick={toggleChat}
        size="icon"
        className={`rounded-full h-14 w-14 shadow-elevated ${
          theme === 'light' 
            ? 'bg-gradient-to-r from-gratia-navy to-gratia-teal hover:from-gratia-navy/90 hover:to-gratia-teal/90' 
            : 'bg-gratia-amber text-gratia-navy hover:bg-gratia-amber/90'
        }`}
        aria-label="Chat with support"
      >
        {isOpen ? (
          <X className="h-6 w-6 text-white" />
        ) : (
          <MessageCircle className={`h-6 w-6 ${theme === 'light' ? 'text-white' : 'text-gratia-navy'}`} />
        )}
      </Button>
    </div>
  );
};

export default ChatbotFAB;
