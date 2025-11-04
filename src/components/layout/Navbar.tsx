
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronRight } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import ThemeToggle from '@/components/ui/ThemeToggle';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { user, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'How It Works', path: '/how-it-works' },
    { label: 'For Analysts', path: '/for-analysts' },
    { label: 'For Clients', path: '/for-clients' },
    { label: 'About Us', path: '/about-us' },
    { label: 'Workflow Builder', path: '/workflow-builder' },
  ];

  const handleLogout = () => {
    logout();
    setIsMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'py-3 bg-white/80 dark:bg-gratia-dark/90 backdrop-blur-lg shadow-subtle' : 'py-5 bg-transparent'
      }`}
    >
      <div className="container max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link 
            to={user?.role === 'admin' ? '/dashboard' : '/'} 
            className="text-2xl font-heading font-bold text-gratia-navy dark:text-white transition-all hover:opacity-90"
          >
            Gratia
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            {user?.role === 'admin' ? (
              <Link
                to="/dashboard"
                className={`text-gratia-navy/80 dark:text-white/80 hover:text-gratia-navy dark:hover:text-white font-medium transition-colors ${
                  location.pathname === '/dashboard' ? 'text-gratia-navy dark:text-white border-b-2 border-gratia-teal' : ''
                }`}
              >
                Dashboard
              </Link>
            ) : (
              navItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.path}
                  className={`text-gratia-navy/80 dark:text-white/80 hover:text-gratia-navy dark:hover:text-white font-medium transition-colors ${
                    location.pathname === item.path ? 'text-gratia-navy dark:text-white border-b-2 border-gratia-teal' : ''
                  }`}
                >
                  {item.label}
                </Link>
              ))
            )}
          </nav>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <ThemeToggle />
            {user ? (
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gratia-navy dark:text-white/90">
                  {user.name}
                </span>
                <button
                  onClick={handleLogout}
                  className="text-gratia-navy dark:text-white/90 font-medium hover:text-gratia-teal dark:hover:text-white transition-colors"
                >
                  Log Out
                </button>
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-gratia-navy dark:text-white/90 font-medium hover:text-gratia-teal dark:hover:text-white transition-colors"
                >
                  Log In
                </Link>
                <Link
                  to="/signup"
                  className="btn-primary flex items-center group dark:bg-gratia-amber dark:text-gratia-navy"
                >
                  <span>Get Started</span>
                  <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button & Theme Toggle */}
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <button
              className="text-gratia-navy dark:text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white dark:bg-gratia-dark shadow-lg animate-slide-down">
            <div className="py-4 px-4 sm:px-6 flex flex-col space-y-4">
              {user?.role === 'admin' ? (
                <Link
                  to="/dashboard"
                  className={`py-2 text-gratia-navy/80 dark:text-white/80 hover:text-gratia-navy dark:hover:text-white font-medium ${
                    location.pathname === '/dashboard' ? 'text-gratia-navy dark:text-white font-semibold' : ''
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Dashboard
                </Link>
              ) : (
                navItems.map((item) => (
                  <Link
                    key={item.label}
                    to={item.path}
                    className={`py-2 text-gratia-navy/80 dark:text-white/80 hover:text-gratia-navy dark:hover:text-white font-medium ${
                      location.pathname === item.path ? 'text-gratia-navy dark:text-white font-semibold' : ''
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))
              )}
              <div className="pt-2 flex flex-col space-y-3">
                {user ? (
                  <>
                    <span className="py-2 text-sm text-gratia-navy dark:text-white">
                      {user.name}
                    </span>
                    <button
                      onClick={handleLogout}
                      className="py-2 text-left text-gratia-navy dark:text-white font-medium"
                    >
                      Log Out
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/login"
                      className="py-2 text-gratia-navy dark:text-white font-medium"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Log In
                    </Link>
                    <Link
                      to="/signup"
                      className="btn-primary flex items-center justify-center dark:bg-gratia-amber dark:text-gratia-navy"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <span>Get Started</span>
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
