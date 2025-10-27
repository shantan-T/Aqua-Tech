import React from 'react';

export default function ProductsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Choose Your Solution</h2>
          <p className="text-lg text-gray-600">Select from our range of domestic, commercial, and industrial systems</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Domestic Solutions Card */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border hover:shadow-xl transition-all duration-300 hover:scale-105" data-aos="fade-up" data-aos-delay="100">
            <div className="mb-6 aspect-square overflow-hidden rounded-lg">
              <img 
                src="https://dummy-testing123.s3.ap-south-1.amazonaws.com/docemetic.jpg" 
                alt="Home RO Filter System - Domestic Solutions" 
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                onError={(e) => {
                  e.target.src = "https://via.placeholder.com/300x300/3B82F6/FFFFFF?text=Domestic+RO";
                }}
              />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Domestic Solutions</h3>
            <p className="text-blue-600 font-semibold mb-4">10-25 LPH Capacity</p>
            <p className="text-gray-600 text-sm mb-6">Perfect for homes and small families with advanced filtration technology</p>
            <button className="w-full bg-gradient-to-r from-blue-600 to-teal-500 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-teal-600 transition-all duration-300">
              Explore →
            </button>
          </div>

          {/* Commercial Systems Card */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border hover:shadow-xl transition-all duration-300 hover:scale-105" data-aos="fade-up" data-aos-delay="200">
            <div className="mb-6 aspect-square overflow-hidden rounded-lg">
              <img 
                src="https://dummy-testing123.s3.ap-south-1.amazonaws.com/co.jpg" 
                alt="RO Water Plant - Commercial Systems" 
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                onError={(e) => {
                  e.target.src = "https://via.placeholder.com/300x300/3B82F6/FFFFFF?text=Commercial+RO";
                }}
              />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Commercial Systems</h3>
            <p className="text-blue-600 font-semibold mb-4">50-1000 LPH Capacity</p>
            <p className="text-gray-600 text-sm mb-6">Ideal for offices, restaurants, hotels, and institutional use</p>
            <button className="w-full bg-gradient-to-r from-blue-600 to-teal-500 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-teal-600 transition-all duration-300">
              Explore →
            </button>
          </div>

          {/* Industrial Plants Card */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border hover:shadow-xl transition-all duration-300 hover:scale-105" data-aos="fade-up" data-aos-delay="300">
            <div className="mb-6 aspect-square overflow-hidden rounded-lg">
              <img 
                src="https://dummy-testing123.s3.ap-south-1.amazonaws.com/in.jpg" 
                alt="Industrial RO Water Plant - Industrial Solutions" 
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                onError={(e) => {
                  e.target.src = "https://via.placeholder.com/300x300/3B82F6/FFFFFF?text=Industrial+RO";
                }}
              />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Industrial Plants</h3>
            <p className="text-blue-600 font-semibold mb-4">500-10,000+ LPH Capacity</p>
            <p className="text-gray-600 text-sm mb-6">Large-scale water treatment for manufacturing and processing</p>
            <button className="w-full bg-gradient-to-r from-blue-600 to-teal-500 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-teal-600 transition-all duration-300">
              Explore →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}