import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

export default function CompleteLandingPage() {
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
            <div className="text-center" data-aos="zoom-in" data-aos-delay="100">
              <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">15+</div>
              <p className="text-gray-700 font-semibold text-sm">YEARS EXCELLENCE</p>
            </div>
            <div className="text-center" data-aos="zoom-in" data-aos-delay="200">
              <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">1200+</div>
              <p className="text-gray-700 font-semibold text-sm">INDUSTRIAL INSTALLATIONS</p>
            </div>
            <div className="text-center" data-aos="zoom-in" data-aos-delay="300">
              <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">7500+</div>
              <p className="text-gray-700 font-semibold text-sm">HAPPY FAMILIES</p>
            </div>
            <div className="text-center" data-aos="zoom-in" data-aos-delay="400">
              <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">30+</div>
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
            {/* Domestic Solutions */}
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

            {/* Commercial Systems */}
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

            {/* Industrial Plants */}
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
            <button className="bg-gray-900 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-800 transition-colors">
              View All Products
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Testimonials</h2>
            <p className="text-lg text-gray-600">What Our Customers Say</p>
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
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Why Choose Us</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center" data-aos="fade-up" data-aos-delay="100">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-2xl">N</div>
              <h3 className="font-bold text-gray-900 mb-2">Certified Quality</h3>
              <p className="text-gray-600 text-sm">BIS, WHO & NABL certified products meeting international standards.</p>
            </div>

            <div className="text-center" data-aos="fade-up" data-aos-delay="200">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-2xl">A</div>
              <h3 className="font-bold text-gray-900 mb-2">Expert Team</h3>
              <p className="text-gray-600 text-sm">Highly trained technicians and water treatment specialists.</p>
            </div>

            <div className="text-center" data-aos="fade-up" data-aos-delay="300">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-2xl">H</div>
              <h3 className="font-bold text-gray-900 mb-2">24/7 Support</h3>
              <p className="text-gray-600 text-sm">Round-the-clock customer service and emergency support.</p>
            </div>

            <div className="text-center" data-aos="fade-up" data-aos-delay="400">
              <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-2xl">+</div>
              <h3 className="font-bold text-gray-900 mb-2">Pan-India Service</h3>
              <p className="text-gray-600 text-sm">Serving customers across 25+ states in India.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-teal-500 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center" data-aos="fade-up">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Get Pure Water?</h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors flex items-center justify-center space-x-2">
              <span>Get Started</span>
              <span>→</span>
            </button>
            <a href="tel:+91-8148653159" className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-blue-600 transition-colors">
              Call: +91-8148653159
            </a>
          </div>
          <p className="text-blue-100">Contact us today for a free consultation and personalized quote. Water is Life.</p>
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