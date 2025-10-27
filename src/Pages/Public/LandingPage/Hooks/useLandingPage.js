import { useState, useEffect } from 'react';

/**
 * Custom hook for landing page functionality
 * Handles animations, scroll effects, and page state
 */
export const useLandingPage = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('hero');
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    // Initialize page
    setIsLoading(false);
    
    // Handle scroll events
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return {
    isLoading,
    activeSection,
    scrollY,
    setActiveSection
  };
};

export default useLandingPage;