import React from 'react';

export default function ServicesSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Water Treatment Solutions</h2>
          <p className="text-lg text-gray-600">From domestic to industrial applications</p>
        </div>

        {/* Three Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Domestic Solutions */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 hover:shadow-xl hover:scale-105 transition-all duration-300 animate-fade-in-up animation-delay-200">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">Domestic Solutions</h3>
            <p className="text-gray-600 mb-6 text-center">Perfect for homes, apartments & small offices</p>
            
            <ul className="space-y-2 mb-8">
              <li className="flex items-center text-gray-700">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 animate-ping"></span>
                10–25 LPH Capacity
              </li>
              <li className="flex items-center text-gray-700">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 animate-ping"></span>
                RO + UV + UF Technology
              </li>
              <li className="flex items-center text-gray-700">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 animate-ping"></span>
                Energy Efficient
              </li>
              <li className="flex items-center text-gray-700">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 animate-ping"></span>
                Compact Design
              </li>
            </ul>
            
            <button className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-blue-600 hover:to-blue-700 hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2">
              <span>Explore Domestic</span>
              <span>→</span>
            </button>
          </div>

          {/* Commercial Systems */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 hover:shadow-xl hover:scale-105 transition-all duration-300 animate-fade-in-up animation-delay-400">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v2zm0-4H8v-2h2v2zm0-4H8V9h2v2zm0-4H8V5h2v2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10z"/>
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">Commercial Systems</h3>
            <p className="text-gray-600 mb-6 text-center">For schools, hospitals, hotels & offices</p>
            
            <ul className="space-y-2 mb-8">
              <li className="flex items-center text-gray-700">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 animate-ping"></span>
                50–1000 LPH Capacity
              </li>
              <li className="flex items-center text-gray-700">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 animate-ping"></span>
                SS 304/316 Grade
              </li>
              <li className="flex items-center text-gray-700">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 animate-ping"></span>
                Automated Operation
              </li>
              <li className="flex items-center text-gray-700">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 animate-ping"></span>
                High Recovery Rate
              </li>
            </ul>
            
            <button className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-blue-600 hover:to-blue-700 hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2">
              <span>Explore Commercial</span>
              <span>→</span>
            </button>
          </div>

          {/* Industrial Plants */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 hover:shadow-xl hover:scale-105 transition-all duration-300 animate-fade-in-up animation-delay-600">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 3L2 12h3v8h6v-6h2v6h6v-8h3L12 3zm5.5 6L12 3.5 6.5 9H10v7h4V9h3.5z"/>
                <path d="M7 10.5h2v2H7zm4 0h2v2h-2zm4 0h2v2h-2z"/>
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">Industrial Plants</h3>
            <p className="text-gray-600 mb-6 text-center">Large-scale treatment for manufacturing</p>
            
            <ul className="space-y-2 mb-8">
              <li className="flex items-center text-gray-700">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 animate-ping"></span>
                500–10,000+ LPH
              </li>
              <li className="flex items-center text-gray-700">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 animate-ping"></span>
                PLC-Based Controls
              </li>
              <li className="flex items-center text-gray-700">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 animate-ping"></span>
                ETP/STP/ZLD Systems
              </li>
              <li className="flex items-center text-gray-700">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 animate-ping"></span>
                IoT Monitoring
              </li>
            </ul>
            
            <button className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-blue-600 hover:to-blue-700 hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2">
              <span>Explore Industrial</span>
              <span>→</span>
            </button>
          </div>
        </div>
        
        {/* View All Products Button */}
        <div className="text-center mt-12">
          <button className="inline-flex items-center px-7 py-3 border-2 border-blue-200 text-blue-600 font-semibold rounded-xl hover:bg-blue-50 hover:border-blue-400 transition-all duration-300 group">
            <span>View All Products</span>
            <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}