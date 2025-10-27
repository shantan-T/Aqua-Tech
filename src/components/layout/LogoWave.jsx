import React from 'react';

export default function LogoWave({ 
  size = 24, 
  color = '#06B6D4', 
  className = '',
  white = false 
}) {
  const strokeColor = white ? '#ffffff' : color;
  
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      xmlns="http://www.w3.org/2000/svg" 
      role="img"
      className={className}
    >
      <title>Aqua Technologies Logo</title>
      <path 
        d="M2 6c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2" 
        stroke={strokeColor} 
        strokeWidth="1.6" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        fill="none"
      />
      <path 
        d="M2 12c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2" 
        stroke={strokeColor} 
        strokeWidth="1.6" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        fill="none"
      />
      <path 
        d="M2 18c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2" 
        stroke={strokeColor} 
        strokeWidth="1.6" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        fill="none"
      />
    </svg>
  );
}