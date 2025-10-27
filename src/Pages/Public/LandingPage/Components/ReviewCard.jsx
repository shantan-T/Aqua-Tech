import React from 'react';

export default function ReviewCard() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        {/* Testimonials Badge */}
        <div className="inline-block bg-blue-50 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
          Testimonials
        </div>
        
        {/* Main Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
          What Our Customers Say
        </h2>
        
        {/* Subtext */}
        <p className="text-gray-500 text-lg">
          Trusted by thousands across India
        </p>
      </div>
      
      {/* Testimonial Cards */}
      <div className="max-w-7xl mx-auto px-6 mt-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Testimonial Card 1 */}
          <div className="bg-blue-50 rounded-2xl p-8 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 animate-fade-in-up animation-delay-200">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                </svg>
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Rajesh Kumar</h4>
                <p className="text-gray-600 text-sm">Homeowner, Chennai</p>
              </div>
            </div>
            
            <div className="flex mb-4">
              <span className="text-yellow-400 text-lg">★★★★★</span>
            </div>
            
            <p className="text-gray-700 italic mb-6 leading-relaxed">
              "Excellent product and service! The RO system installed by Aqua Technologies has been working perfectly for 2 years. Water quality is superb and the maintenance service is prompt."
            </p>
            
            <div className="inline-flex items-center bg-white px-4 py-2 rounded-full">
              <div className="flex flex-col space-y-0.5 mr-2">
                <div className="w-4 h-0.5 bg-blue-500 rounded"></div>
                <div className="w-4 h-0.5 bg-blue-600 rounded"></div>
                <div className="w-4 h-0.5 bg-blue-700 rounded"></div>
              </div>
              <span className="text-blue-600 font-semibold text-sm">Compact RO System</span>
            </div>
          </div>

          {/* Testimonial Card 2 */}
          <div className="bg-blue-50 rounded-2xl p-8 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 animate-fade-in-up animation-delay-400">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4 animate-pulse">
                <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                </svg>
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Dr. Priya Sharma</h4>
                <p className="text-gray-600 text-sm">Hospital Administrator, Mumbai</p>
              </div>
            </div>
            
            <div className="flex mb-4">
              <span className="text-yellow-400 text-lg animate-pulse">★★★★★</span>
            </div>
            
            <p className="text-gray-700 italic mb-6 leading-relaxed">
              "We installed a 500 LPH commercial system for our hospital. The quality is outstanding and the automated features make it very convenient. Highly recommended!"
            </p>
            
            <div className="inline-flex items-center bg-white px-4 py-2 rounded-full hover:scale-105 transition-transform duration-300">
              <svg className="w-4 h-4 text-blue-700 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v2zm0-4H8v-2h2v2zm0-4H8V9h2v2zm0-4H8V5h2v2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10z"/>
              </svg>
              <span className="text-blue-700 font-semibold text-sm">Commercial RO System</span>
            </div>
          </div>

          {/* Testimonial Card 3 */}
          <div className="bg-blue-50 rounded-2xl p-8 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 animate-fade-in-up animation-delay-600">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                </svg>
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Amit Patel</h4>
                <p className="text-gray-600 text-sm">Manufacturing Unit, Ahmedabad</p>
              </div>
            </div>
            
            <div className="flex mb-4">
              <span className="text-yellow-400 text-lg">★★★★★</span>
            </div>
            
            <p className="text-gray-700 italic mb-6 leading-relaxed">
              "The industrial RO plant has significantly improved our production quality. The team is very professional and the after-sales support is excellent."
            </p>
            
            <div className="inline-flex items-center bg-white px-4 py-2 rounded-full">
              <svg className="w-4 h-4 text-blue-800 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 3L2 12h3v8h6v-6h2v6h6v-8h3L12 3zm5.5 6L12 3.5 6.5 9H10v7h4V9h3.5z"/>
                <path d="M7 10.5h2v2H7zm4 0h2v2h-2zm4 0h2v2h-2z"/>
              </svg>
              <span className="text-blue-800 font-semibold text-sm">Industrial RO Plant</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}