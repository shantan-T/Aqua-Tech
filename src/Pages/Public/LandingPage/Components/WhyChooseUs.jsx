import React from 'react';

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose Us</h2>
        </div>

        {/* Four Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* N - Certified Quality */}
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center border border-gray-100 hover:shadow-xl hover:scale-105 transition-all duration-300 animate-fade-in-up animation-delay-200">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
              <span className="text-2xl font-bold text-white">N</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Certified Quality</h3>
            <p className="text-gray-600">BIS, WHO & NABL certified products meeting international standards.</p>
          </div>

          {/* A - Expert Team */}
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center border border-gray-100 hover:shadow-xl hover:scale-105 transition-all duration-300 animate-fade-in-up animation-delay-400">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
              <span className="text-2xl font-bold text-white">A</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Expert Team</h3>
            <p className="text-gray-600">Highly trained technicians and water treatment specialists.</p>
          </div>

          {/* H - 24/7 Support */}
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center border border-gray-100 hover:shadow-xl hover:scale-105 transition-all duration-300 animate-fade-in-up animation-delay-600">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
              <span className="text-2xl font-bold text-white">H</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">24/7 Support</h3>
            <p className="text-gray-600">Round-the-clock customer service and emergency support.</p>
          </div>

          {/* + - Pan-India Service */}
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center border border-gray-100 hover:shadow-xl hover:scale-105 transition-all duration-300 animate-fade-in-up animation-delay-800">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
              <span className="text-2xl font-bold text-white">+</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Pan-India Service</h3>
            <p className="text-gray-600">Serving customers across 25+ states in India.</p>
          </div>
        </div>
      </div>
    </section>
  );
}