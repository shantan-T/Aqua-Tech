import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Counter from '../../../components/shared/Counter';
import Navbar from '../../../components/layout/Navbar';

export default function Index() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
      once: true,
      offset: 100
    });
  }, []);

  return (
    <>
      <Navbar />
      {/* Floating Contact Buttons */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col space-y-3">
        {/* WhatsApp Button */}
        <a 
          href="https://wa.me/918148653159" 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300"
        >
          <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.787"/>
          </svg>
        </a>
        
        {/* Call Button */}
        <a 
          href="tel:+918148653159" 
          className="w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300"
        >
          <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
          </svg>
        </a>
      </div>
      {/* Hero Section */}
      <section className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-700 to-teal-500 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative z-10 flex items-center justify-center min-h-screen px-6">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight" data-aos="fade-up">
              Engineering Excellence<br />in Every Drop
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100" data-aos="fade-up" data-aos-delay="200">
              Premium water purification systems designed for modern homes and businesses
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16" data-aos="fade-up" data-aos-delay="400">
              <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all duration-300 flex items-center justify-center space-x-2">
                <span>Explore Products</span>
                <span>→</span>
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-blue-600 transition-all duration-300">
                Get Quote
              </button>
            </div>
            <div className="flex flex-col items-center animate-bounce" data-aos="fade-up" data-aos-delay="600">
              <svg className="w-6 h-10 text-white/70 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
              <span className="text-sm text-white/70">Scroll Down</span>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center cursor-pointer transform hover:scale-105 transition-all duration-300 hover:bg-blue-50 rounded-lg p-4" data-aos="zoom-in" data-aos-delay="100" onClick={() => alert('15+ Years of Excellence in Water Treatment!')}>
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-2 hover:bg-blue-700 transition-colors duration-300">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>
                  <path d="M9 12l1.5 1.5L14 10"/>
                </svg>
              </div>
              <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">NaN+</div>
              <p className="text-gray-700 font-semibold text-sm">YEARS EXCELLENCE</p>
            </div>
            <div className="text-center cursor-pointer transform hover:scale-105 transition-all duration-300 hover:bg-blue-50 rounded-lg p-4" data-aos="zoom-in" data-aos-delay="200" onClick={() => alert('1,200+ Industrial Installations Completed!')}>
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-2 hover:bg-blue-700 transition-colors duration-300">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              </div>
              <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">NaN+</div>
              <p className="text-gray-700 font-semibold text-sm">INDUSTRIAL INSTALLATIONS</p>
            </div>
            <div className="text-center cursor-pointer transform hover:scale-105 transition-all duration-300 hover:bg-blue-50 rounded-lg p-4" data-aos="zoom-in" data-aos-delay="300" onClick={() => alert('7,500+ Happy Families Served!')}>
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-2 hover:bg-blue-700 transition-colors duration-300">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
                </svg>
              </div>
              <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">NaN+</div>
              <p className="text-gray-700 font-semibold text-sm">HAPPY FAMILIES</p>
            </div>
            <div className="text-center cursor-pointer transform hover:scale-105 transition-all duration-300 hover:bg-blue-50 rounded-lg p-4" data-aos="zoom-in" data-aos-delay="400" onClick={() => alert('30+ States Served Across India!')}>
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-2 hover:bg-blue-700 transition-colors duration-300">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
              </div>
              <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">NaN+</div>
              <p className="text-gray-700 font-semibold text-sm">STATES SERVED</p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Water Treatment Solutions</h2>
            <p className="text-lg text-gray-600">From domestic to industrial applications</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow" data-aos="fade-up" data-aos-delay="100">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Domestic Solutions</h3>
              <p className="text-gray-600 mb-6">Perfect for homes, apartments & small offices</p>
              <ul className="space-y-2 mb-6 text-sm text-gray-600">
                <li>• 10–25 LPH Capacity</li>
                <li>• RO + UV + UF Technology</li>
                <li>• Energy Efficient</li>
                <li>• Compact Design</li>
              </ul>
              <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2">
                <span>Explore Domestic</span>
                <span>→</span>
              </button>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow" data-aos="fade-up" data-aos-delay="200">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Commercial Systems</h3>
              <p className="text-gray-600 mb-6">For schools, hospitals, hotels & offices</p>
              <ul className="space-y-2 mb-6 text-sm text-gray-600">
                <li>• 50–1000 LPH Capacity</li>
                <li>• SS 304/316 Grade</li>
                <li>• Automated Operation</li>
                <li>• High Recovery Rate</li>
              </ul>
              <button className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center justify-center space-x-2">
                <span>Explore Commercial</span>
                <span>→</span>
              </button>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow" data-aos="fade-up" data-aos-delay="300">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-purple-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Industrial Plants</h3>
              <p className="text-gray-600 mb-6">Large-scale treatment for manufacturing</p>
              <ul className="space-y-2 mb-6 text-sm text-gray-600">
                <li>• 500–10,000+ LPH</li>
                <li>• PLC-Based Controls</li>
                <li>• ETP/STP/ZLD Systems</li>
                <li>• IoT Monitoring</li>
              </ul>
              <button className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors flex items-center justify-center space-x-2">
                <span>Explore Industrial</span>
                <span>→</span>
              </button>
            </div>
          </div>

          <div className="text-center mt-12" data-aos="fade-up" data-aos-delay="400">
            <button className="bg-gray-900 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-800 transition-colors flex items-center justify-center space-x-2 mx-auto">
              <span>View All Products</span>
              <span>→</span>
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16" data-aos="fade-up">
            <div 
              className="inline-block bg-blue-100 border-2 border-blue-300 rounded-lg px-6 py-3 cursor-pointer hover:bg-blue-200 hover:border-blue-400 transition-all duration-300 mb-4"
              onClick={() => alert('Read what our satisfied customers have to say!')}
            >
              <h2 className="text-2xl md:text-3xl text-gray-900">Testimonials</h2>
            </div>
            <p className="text-3xl md:text-4xl text-gray-600 font-bold mb-1">What Our Customers Say</p>
            <p className="text-sm text-gray-500">Trusted by thousands across India</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-50 rounded-2xl p-6" data-aos="fade-up" data-aos-delay="100">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold mr-4">R</div>
                <div>
                  <h4 className="font-bold text-gray-900">Rajesh Kumar</h4>
                  <p className="text-sm text-gray-600">Homeowner, Chennai</p>
                </div>
              </div>
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 text-sm mb-4">"Excellent product and service! The RO system installed by Aqua Technologies has been working perfectly for 2 years. Water quality is superb and the maintenance service is prompt."</p>
              <p className="text-xs text-blue-600 font-semibold">Compact RO System</p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-6" data-aos="fade-up" data-aos-delay="200">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center text-white font-bold mr-4">P</div>
                <div>
                  <h4 className="font-bold text-gray-900">Dr. Priya Sharma</h4>
                  <p className="text-sm text-gray-600">Hospital Administrator, Mumbai</p>
                </div>
              </div>
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 text-sm mb-4">"We installed a 500 LPH commercial system for our hospital. The quality is outstanding and the automated features make it very convenient. Highly recommended!"</p>
              <p className="text-xs text-green-600 font-semibold">Commercial RO System</p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-6" data-aos="fade-up" data-aos-delay="300">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold mr-4">A</div>
                <div>
                  <h4 className="font-bold text-gray-900">Amit Patel</h4>
                  <p className="text-sm text-gray-600">Manufacturing Unit, Ahmedabad</p>
                </div>
              </div>
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 text-sm mb-4">"The industrial RO plant has significantly improved our production quality. The team is very professional and the after-sales support is excellent."</p>
              <p className="text-xs text-purple-600 font-semibold">Industrial RO Plant</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose Us</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-6 shadow-lg" data-aos="fade-up" data-aos-delay="100">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
                </svg>
              </div>
              <h4 className="font-bold text-gray-900 mb-2">15+ Years of Excellence</h4>
              <p className="text-gray-600 text-sm">Decade of proven track record in water treatment</p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg" data-aos="fade-up" data-aos-delay="200">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Certified Quality</h4>
              <p className="text-gray-600 text-sm">BIS, WHO, and NABL certified products and services</p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg" data-aos="fade-up" data-aos-delay="300">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Pan-India Presence</h4>
              <p className="text-gray-600 text-sm">Customers across 25+ states in India</p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg" data-aos="fade-up" data-aos-delay="400">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M16 4c0-1.11.89-2 2-2s2 .89 2 2-.89 2-2 2-2-.89-2-2zm4 18v-6h2.5l-2.54-7.63A2.996 2.996 0 0 0 17.06 7H16c-.8 0-1.54.37-2.01.99L12 10l-1.99-2.01A2.99 2.99 0 0 0 8 7H6.94c-1.4 0-2.59.93-2.9 2.37L1.5 16H4v6h2v-6h2.5l2-8H12l2 8h2.5v6h2z"/>
                </svg>
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Expert Team</h4>
              <p className="text-gray-600 text-sm">Highly trained technicians and water treatment specialists</p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg" data-aos="fade-up" data-aos-delay="500">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12,1C18.1,1 23,5.9 23,12C23,18.1 18.1,23 12,23C5.9,23 1,18.1 1,12C1,5.9 5.9,1 12,1M12,6A1,1 0 0,0 11,7V12.41L15.18,14.5A1,1 0 0,0 16.18,12.68L12.5,10.85V7A1,1 0 0,0 12,6Z"/>
                </svg>
              </div>
              <h4 className="font-bold text-gray-900 mb-2">24/7 Support</h4>
              <p className="text-gray-600 text-sm">Round-the-clock customer service and emergency support</p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg" data-aos="fade-up" data-aos-delay="600">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Custom Solutions</h4>
              <p className="text-gray-600 text-sm">Systems designed for your specific requirements</p>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-teal-500 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center" data-aos="fade-up">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Experience Pure Water?</h2>
          <p className="text-lg text-blue-100 mb-8">Join thousands of satisfied customers across India</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors flex items-center justify-center space-x-2">
              <span>Get Started</span>
              <span>→</span>
            </button>
            <button className="bg-white text-blue-600 border-2 border-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors flex items-center justify-center space-x-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
              </svg>
              <span>Call</span>
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12" data-aos="fade-up">
            <h3 className="text-2xl font-bold mb-4">AQUA TECHNOLOGIES</h3>
            <p className="text-gray-400 mb-4">India's trusted home & industrial water solutions partner. Committed to India's water security and sustainable development.</p>
            <div className="flex justify-center space-x-6 text-sm text-gray-400">
              <span>🇮🇳 Made in India</span>
              <span>🕒 15+ Years</span>
              <span>✔ Certified</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-semibold mb-4">Navigation</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Home</li>
                <li>About Us</li>
                <li>Products</li>
                <li>Services</li>
                <li>Contact</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product Categories</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Domestic RO Systems</li>
                <li>Commercial Solutions</li>
                <li>Industrial Plants</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact Information</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <p>+91-8148653159</p>
                <p>csudhakar80@gmail.com</p>
                <p>Vellore, Tamil Nadu</p>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <p>© 2025 AQUA TECHNOLOGIES</p>
                <p>PRIVATE LIMITED.</p>
                <p>ALL RIGHTS RESERVED.</p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-8 text-center text-sm text-gray-400">
            <p>WATER IS LIFE | CATALOG VERSION 2025.1</p>
          </div>
        </div>
      </footer>
    </>
  );
}