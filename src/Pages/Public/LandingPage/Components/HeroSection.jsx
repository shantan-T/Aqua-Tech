import React from 'react';
import Logo from './Logo';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 overflow-hidden">
      {/* Animated Water Wave Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="wave-animation"></div>
      </div>
      
      {/* Hero Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Centered Logo */}
        <div className="mb-8 flex justify-center">
          <Logo size="large" theme="light" linkTo="/" />
        </div>
        
        {/* Main Heading */}
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
          Pure Water for Every Home
        </h1>
        
        {/* Tagline */}
        <p className="text-xl md:text-2xl text-gray-700 mb-8 leading-relaxed">
          Advanced water purification systems trusted by thousands of families across India
        </p>
        
        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="/products"
            className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
          >
            Explore Products
          </a>
          <a
            href="tel:+918148653159"
            className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-blue-600 hover:text-white transition-all duration-300"
          >
            Get Free Consultation
          </a>
        </div>
      </div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-blue-200 rounded-full opacity-20 animate-bounce"></div>
      <div className="absolute bottom-20 right-10 w-16 h-16 bg-blue-300 rounded-full opacity-30 animate-pulse"></div>
    </section>
  );
}