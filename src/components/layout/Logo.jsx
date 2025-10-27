import React from 'react';
import { Link } from 'react-router-dom';

export default function Logo({ size = 'medium', className = '', linkTo = '/', theme = 'light' }) {
  const sizeClasses = {
    small: 'h-8 w-auto',
    medium: 'h-12 w-auto', 
    large: 'h-16 w-auto'
  };

  const textSizes = {
    small: 'text-sm',
    medium: 'text-lg',
    large: 'text-xl'
  };

  const textColor = theme === 'dark' ? 'text-white' : 'text-blue-600';

  return (
    <Link to={linkTo} className={`flex items-center space-x-3 ${className}`}>
      {/* Logo Icon - 3 Waves */}
      <div className={`${sizeClasses[size]} flex items-center justify-center bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg p-2`}>
        <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
          {/* 3 Waves Logo */}
          <path d="M2 8c2.5-2 5.5-2 8 0s5.5 2 8 0" stroke="currentColor" strokeWidth="2" fill="none"/>
          <path d="M2 12c2.5-2 5.5-2 8 0s5.5 2 8 0" stroke="currentColor" strokeWidth="2" fill="none"/>
          <path d="M2 16c2.5-2 5.5-2 8 0s5.5 2 8 0" stroke="currentColor" strokeWidth="2" fill="none"/>
        </svg>
      </div>
      
      {/* Brand Text */}
      <div className="flex flex-col">
        <span className={`font-bold ${textColor} ${textSizes[size]} leading-tight`}>
          AQUA TECHNOLOGIES
        </span>
        <span className={`font-medium text-xs ${theme === 'dark' ? 'text-blue-200' : 'text-gray-600'} tracking-wide`}>
          Pure Water Solutions
        </span>
      </div>
    </Link>
  );
}