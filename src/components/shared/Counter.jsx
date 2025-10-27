import React, { useState, useEffect, useRef } from 'react';

const Counter = ({ endValue, duration = 2, suffix = '+' }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (isVisible) {
      let start = 0;
      const end = parseInt(endValue, 10);
      const frameDuration = 1000 / 60;
      const totalFrames = Math.round((duration * 1000) / frameDuration);
      const increment = end / totalFrames;

      let currentFrame = 0;
      const timer = setInterval(() => {
        currentFrame++;
        start += increment;
        
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.ceil(start));
        }
      }, frameDuration);

      return () => clearInterval(timer);
    }
  }, [isVisible, endValue, duration]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}{suffix}
    </span>
  );
};

export default Counter;