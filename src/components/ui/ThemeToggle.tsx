
import React from 'react';
import { useTheme } from '@/contexts/ThemeContext';
import { Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
      className="rounded-full w-9 h-9"
    >
      {theme === 'light' ? (
        <Moon className="h-5 w-5 text-gratia-navy" />
      ) : (
        <Sun className="h-5 w-5 text-gratia-amber" />
      )}
    </Button>
  );
};

export default ThemeToggle;
