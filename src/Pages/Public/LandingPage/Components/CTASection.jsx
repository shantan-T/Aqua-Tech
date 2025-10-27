import React from 'react';

export default function CTASection() {
  return (
    <>
      {/* Ready to Get Pure Water CTA */}
      <section className="py-12 bg-white">
        <div className="max-w-2xl px-6 ml-12 animate-fade-in-up">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Ready to Get Pure Water?</h2>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 hover:scale-105 transition-all duration-300 flex items-center space-x-2">
              <span>Get Started</span>
              <span>→</span>
            </button>
            
            <a 
              href="tel:+918148653159" 
              className="bg-gray-100 text-gray-900 px-6 py-3 rounded-lg font-semibold border hover:bg-gray-200 hover:scale-105 transition-all duration-300 flex items-center space-x-2"
            >
              <svg className="w-4 h-4 animate-pulse" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
              </svg>
              <span>Call: +91-8148653159</span>
            </a>
          </div>
          
          <p className="text-sm text-gray-600 mt-4">
            Contact us today for a free consultation and personalized quote. Water is Life.
          </p>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            
            {/* Brand Block */}
            <div className="animate-fade-in-up animation-delay-200">
              <div className="flex items-center mb-6">
                <div className="flex flex-col space-y-1 mr-3">
                  <div className="w-8 h-1 bg-blue-400 rounded animate-pulse"></div>
                  <div className="w-8 h-1 bg-blue-500 rounded animate-pulse animation-delay-200"></div>
                  <div className="w-8 h-1 bg-blue-600 rounded animate-pulse animation-delay-400"></div>
                </div>
                <h3 className="text-xl font-bold text-white">AQUA TECHNOLOGIES</h3>
              </div>
              
              <p className="text-gray-300 mb-4 text-sm leading-relaxed">
                India's trusted home & industrial water solutions partner. 
                Committed to India's water security and sustainable development.
              </p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="bg-gray-700 text-white px-2 py-1 rounded-full text-xs flex items-center hover:scale-105 transition-transform duration-300">
                  🇮🇳 Made in India
                </span>
                <span className="bg-gray-700 text-white px-2 py-1 rounded-full text-xs flex items-center hover:scale-105 transition-transform duration-300">
                  🕒 15+ Years
                </span>
                <span className="bg-gray-700 text-white px-2 py-1 rounded-full text-xs flex items-center hover:scale-105 transition-transform duration-300">
                  ✔ Certified
                </span>
              </div>
            </div>
            
            {/* Navigation Column */}
            <div>
              <h4 className="text-white font-semibold mb-6">Navigation</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Home</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Products</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Services</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            
            {/* Product Categories Column */}
            <div>
              <h4 className="text-white font-semibold mb-6">Product Categories</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Domestic RO Systems</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Commercial Solutions</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Industrial Plants</a></li>
              </ul>
            </div>
            
            {/* Contact Information Column */}
            <div>
              <h4 className="text-white font-semibold mb-6">Contact Information</h4>
              <div className="space-y-3">
                <div className="flex items-center text-gray-300">
                  <svg className="w-4 h-4 mr-3" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                  </svg>
                  <span>+91-8148653159</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <svg className="w-4 h-4 mr-3" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                  </svg>
                  <span>csudhakar80@gmail.com</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <svg className="w-4 h-4 mr-3" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg>
                  <span>Vellore, Tamil Nadu</span>
                </div>
              </div>
            </div>

          </div>
          
          {/* Footer Bottom */}
          <div className="border-t border-gray-700 mt-12 pt-8 text-center">
            <p className="text-gray-400 text-sm mb-2">
              © 2025 AQUA TECHNOLOGIES PRIVATE LIMITED. ALL RIGHTS RESERVED.
            </p>
            <p className="text-gray-500 text-xs">
              WATER IS LIFE | CATALOG VERSION 2025.1
            </p>
          </div>
        </div>
      </footer>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 flex flex-col space-y-3 z-50">
        <a
          href="https://wa.me/918148653159"
          className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
          aria-label="Contact us on WhatsApp"
        >
          <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488z"/>
          </svg>
        </a>
        
        <a
          href="tel:+918148653159"
          className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
          aria-label="Call us now"
        >
          <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
          </svg>
        </a>
      </div>
    </>
  );
}