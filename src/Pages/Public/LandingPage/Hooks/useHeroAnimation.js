import { useState, useEffect } from 'react';

/**
 * Custom hook for hero section animations
 * Handles typing effects and entrance animations
 */
export const useHeroAnimation = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [typedText, setTypedText] = useState('');
  
  const fullText = "India's Premier Water Treatment Solutions Provider";

  useEffect(() => {
    // Trigger entrance animation
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isVisible) {
      // Typing animation
      let index = 0;
      const typingTimer = setInterval(() => {
        if (index < fullText.length) {
          setTypedText(fullText.slice(0, index + 1));
          index++;
        } else {
          clearInterval(typingTimer);
        }
      }, 50);

      return () => clearInterval(typingTimer);
    }
  }, [isVisible, fullText]);

  return {
    isVisible,
    typedText
  };
};

export default useHeroAnimation;