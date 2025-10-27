import React from 'react';
import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import Logo from './Logo';

export default function Navigation() {
  return (
    <nav className="bg-gradient-to-br from-blue-900 to-blue-500 shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex justify-between items-center h-16">
          <Logo size="medium" theme="dark" />
          <div className="flex space-x-8">
            <Link to="/" className="text-white hover:text-blue-200 transition-colors">
              Home
            </Link>
            <Link to="/about" className="text-white hover:text-blue-200 transition-colors">
              About
            </Link>
            <Link to="/products" className="text-white hover:text-blue-200 transition-colors">
              Products
            </Link>
            <Link to="/services" className="text-white hover:text-blue-200 transition-colors">
              Services
            </Link>
            <Link to="/contact" className="text-white hover:text-blue-200 transition-colors">
              Contact
            </Link>
          </div>
          <button className="bg-white text-blue-600 px-4 py-2 rounded-full hover:bg-blue-50 transition-colors flex items-center space-x-2 ml-8">
            <Phone className="w-4 h-4" />
            <span>Call Now</span>
          </button>
        </div>
      </div>
    </nav>
  );
}