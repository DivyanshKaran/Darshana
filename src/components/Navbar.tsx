'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isPhilosophiesOpen, setIsPhilosophiesOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const philosophies = {
    Orthodox: [
      { name: 'Samkhya', href: '/orthodox/samkhya' },
      { name: 'Yoga', href: '/orthodox/yoga' },
      { name: 'Nyaya', href: '/orthodox/nyaya' },
      { name: 'Vaisheshika', href: '/orthodox/vaisheshika' },
      { name: 'Mimamsa', href: '/orthodox/mimamsa' },
      { name: 'Vedanta', href: '/orthodox/vedanta' },
    ],
    Heterodox: [
      { name: 'Buddhism', href: '/heterodox/buddhism' },
      { name: 'Jainism', href: '/heterodox/jainism' },
      { name: 'Charvaka', href: '/heterodox/charvaka' },
      { name: 'Ajivika', href: '/heterodox/ajivika' },
    ],
    Devotional: [
      { name: 'Bhakti', href: '/devotional/bhakti' },
      { name: 'Tantra', href: '/devotional/tantra' },
      { name: 'Kashmir Shaivism', href: '/devotional/kashmir-shaivism' },
    ],
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white shadow-md' : 'bg-white/90 backdrop-blur-sm'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link 
            href="/" 
            className="flex items-center space-x-2 hover-scale transition-transform duration-200"
            onClick={scrollToTop}
          >
            <span className="text-2xl">🕉️</span>
            <span className="text-xl font-semibold text-text">Darshana</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              href="/" 
              className={`text-text hover:text-primary transition-colors duration-200 relative group ${
                pathname === '/' ? 'text-primary' : ''
              }`}
            >
              Home
              {pathname === '/' && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary"></span>
              )}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-200 group-hover:w-full"></span>
            </Link>
            
            {/* Philosophies Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setIsPhilosophiesOpen(true)}
              onMouseLeave={() => setIsPhilosophiesOpen(false)}
            >
              <button className="text-text hover:text-primary transition-colors duration-200 flex items-center space-x-1">
                <span>Philosophies</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {isPhilosophiesOpen && (
                <div className="absolute top-full left-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 py-2">
                  <div className="grid grid-cols-3 gap-4 p-4">
                    {Object.entries(philosophies).map(([category, items]) => (
                      <div key={category}>
                        <h3 className="text-sm font-semibold text-gray-500 mb-2">{category}</h3>
                        <div className="space-y-1">
                          {items.map((philosophy) => (
                            <Link
                              key={philosophy.name}
                              href={philosophy.href}
                              className="block text-sm text-gray-700 hover:text-primary transition-colors duration-200"
                            >
                              {philosophy.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-gray-200 px-4 py-2">
                    <Link
                      href="/philosophies"
                      className="text-sm text-primary hover:text-primary/80 font-medium transition-colors duration-200"
                    >
                      View All Philosophies →
                    </Link>
                  </div>
                </div>
              )}
            </div>
            
            <Link 
              href="/about" 
              className={`text-text hover:text-primary transition-colors duration-200 relative group ${
                pathname === '/about' ? 'text-primary' : ''
              }`}
            >
              About
              {pathname === '/about' && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary"></span>
              )}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-200 group-hover:w-full"></span>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-text hover:text-primary p-2 focus-ring"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-lg">
          <div className="px-4 py-4 space-y-4">
            <Link 
              href="/" 
              className="block text-text hover:text-primary transition-colors duration-200"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
            </Link>
            
            <div>
              <button
                onClick={() => setIsPhilosophiesOpen(!isPhilosophiesOpen)}
                className="flex items-center justify-between w-full text-text hover:text-primary transition-colors duration-200"
              >
                <span>Philosophies</span>
                <svg className={`w-4 h-4 transition-transform duration-200 ${isPhilosophiesOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {isPhilosophiesOpen && (
                <div className="mt-2 ml-4 space-y-2">
                  {Object.entries(philosophies).map(([category, items]) => (
                    <div key={category}>
                      <h4 className="text-sm font-medium text-gray-500 mb-1">{category}</h4>
                      <div className="ml-2 space-y-1">
                        {items.map((philosophy) => (
                          <Link
                            key={philosophy.name}
                            href={philosophy.href}
                            className="block text-sm text-gray-600 hover:text-primary transition-colors duration-200"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            {philosophy.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                  <Link
                    href="/philosophies"
                    className="block text-sm text-primary hover:text-primary/80 font-medium transition-colors duration-200 mt-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    View All Philosophies →
                  </Link>
                </div>
              )}
            </div>
            
            <Link 
              href="/about" 
              className="block text-text hover:text-primary transition-colors duration-200"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              About
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}