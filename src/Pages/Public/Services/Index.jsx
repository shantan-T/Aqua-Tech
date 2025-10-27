import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import FloatingContactButtons from '../Contact/Components/FloatingContactButtons';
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
      <FloatingContactButtons />
      
      {/* Main Banner */}
      <section className="bg-gradient-to-br from-blue-600 to-teal-500 text-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          <nav className="text-sm mb-8 opacity-90" data-aos="fade-down">
            <span>Home &gt; Services</span>
          </nav>
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6" data-aos="fade-up" data-aos-delay="200">Our Services</h1>
            <p className="text-xl text-blue-100 mb-8" data-aos="fade-up" data-aos-delay="400">Professional water treatment services & quality assurance</p>
          </div>
        </div>
      </section>

      {/* Professional Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center" data-aos="fade-up">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Professional Services You Can Trust</h2>
            <p className="text-lg text-gray-700 leading-relaxed max-w-4xl mx-auto">
              From consultation to installation and ongoing support, we provide comprehensive water treatment services backed by 15+ years of expertise and certified quality standards.
            </p>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center" data-aos="zoom-in" data-aos-delay="100">
              <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">
                <Counter endValue={1000} duration={2} suffix="+" />
              </div>
              <p className="text-gray-700 font-semibold text-sm tracking-wide">Installations</p>
            </div>
            <div className="flex flex-col items-center" data-aos="zoom-in" data-aos-delay="200">
              <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">24/7</div>
              <p className="text-gray-700 font-semibold text-sm tracking-wide">Support</p>
            </div>
            <div className="flex flex-col items-center" data-aos="zoom-in" data-aos-delay="300">
              <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">
                <Counter endValue={15} duration={2} suffix="+" />
              </div>
              <p className="text-gray-700 font-semibold text-sm tracking-wide">Years Experience</p>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What Our Customers Say</h2>
            <p className="text-lg text-gray-600">Trusted by thousands across India</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg" data-aos="fade-up" data-aos-delay="100">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg mr-4">
                  R
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Rajesh Kumar</h4>
                  <p className="text-sm text-gray-600">Homeowner, Chennai</p>
                </div>
              </div>
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                  </svg>
                ))}
              </div>
              <p className="text-gray-700 text-sm mb-4">"Excellent product and service! The RO system installed by Aqua Technologies has been working perfectly for 2 years. Water quality is superb and the maintenance service is prompt."</p>
              <div className="text-sm text-blue-600 font-semibold">Compact RO System</div>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg" data-aos="fade-up" data-aos-delay="200">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg mr-4">
                  P
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Dr. Priya Sharma</h4>
                  <p className="text-sm text-gray-600">Hospital Administrator, Mumbai</p>
                </div>
              </div>
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                  </svg>
                ))}
              </div>
              <p className="text-gray-700 text-sm mb-4">"We installed a 500 LPH commercial system for our hospital. The quality is outstanding and the automated features make it very convenient. Highly recommended!"</p>
              <div className="text-sm text-blue-600 font-semibold">Commercial RO System</div>
            </div>

            {/* Testimonial 3 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg" data-aos="fade-up" data-aos-delay="300">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg mr-4">
                  A
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Amit Patel</h4>
                  <p className="text-sm text-gray-600">Manufacturing Unit, Ahmedabad</p>
                </div>
              </div>
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                  </svg>
                ))}
              </div>
              <p className="text-gray-700 text-sm mb-4">"The industrial RO plant has significantly improved our production quality. The team is very professional and the after-sales support is excellent."</p>
              <div className="text-sm text-blue-600 font-semibold">Industrial RO Plant</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Installation */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border" data-aos="fade-up" data-aos-delay="100">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Installation</h3>
              <p className="text-gray-600 mb-6">Professional installation services by certified technicians</p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Certified Technicians</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Proper Setup</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Performance Testing</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> User Training</li>
              </ul>
              <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                Schedule Install
              </button>
            </div>

            {/* Custom Design */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border" data-aos="fade-up" data-aos-delay="200">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Custom Design</h3>
              <p className="text-gray-600 mb-6">Tailored water treatment solutions for your specific needs</p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Free Site Survey</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Expert Consultation</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Custom Design</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Cost-Effective</li>
              </ul>
              <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                Book Consultation
              </button>
            </div>

            {/* Water Quality Testing */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border" data-aos="fade-up" data-aos-delay="300">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Water Quality Testing</h3>
              <p className="text-gray-600 mb-6">Comprehensive water analysis and quality testing</p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> NABL Certified Lab</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Complete Analysis</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Detailed Reports</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Same-Day Results</li>
              </ul>
              <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                Request Testing
              </button>
            </div>

            {/* System Upgrades */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border" data-aos="fade-up" data-aos-delay="400">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">System Upgrades</h3>
              <p className="text-gray-600 mb-6">Upgrade your existing water treatment systems</p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Technology Upgrades</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Capacity Enhancement</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Efficiency Improvements</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Modern Controls</li>
              </ul>
              <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                Upgrade System
              </button>
            </div>

            {/* 24/7 Support */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border" data-aos="fade-up" data-aos-delay="500">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">24/7 Support</h3>
              <p className="text-gray-600 mb-6">Round-the-clock support and emergency services</p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Emergency Services</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> 24/7 Helpline</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Quick Response</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Remote Support</li>
              </ul>
              <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                Call Now
              </button>
            </div>

            {/* Maintenance & AMC */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border" data-aos="fade-up" data-aos-delay="600">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Maintenance & AMC</h3>
              <p className="text-gray-600 mb-6">Comprehensive maintenance and annual contracts</p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Preventive Maintenance</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Filter Replacements</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> System Checkups</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Priority Support</li>
              </ul>
              <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                Get AMC Quote
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Our Service Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Service Process</h2>
            <p className="text-lg text-gray-600">Simple and transparent process from consultation to installation</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {[
              { num: 1, title: "Initial Consultation", desc: "Discuss your requirements and water quality concerns" },
              { num: 2, title: "Water Testing", desc: "Our experts conduct comprehensive water quality testing at your location" },
              { num: 3, title: "Custom Design", desc: "Based on test results, we design a custom water treatment solution for you" },
              { num: 4, title: "Installation", desc: "Professional installation by certified technicians with quality assurance" },
              { num: 5, title: "Training & Support", desc: "We provide user training and ongoing support for optimal system performance" }
            ].map((step, index) => (
              <div key={step.num} className="text-center" data-aos="fade-up" data-aos-delay={`${(index + 1) * 100}`}>
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
                  {step.num}
                </div>
                <h4 className="font-bold text-gray-900 mb-2">{step.title}</h4>
                <p className="text-gray-600 text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-teal-500 text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Our Services?</h2>
            <p className="text-lg text-blue-100">Experience excellence in water treatment solutions</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Advanced Equipment", desc: "Latest technology & tools", icon: "🔧" },
              { title: "Fast Response", desc: "Quick service within 24-48 hours", icon: "⚡" },
              { title: "Expert Technicians", desc: "Trained & certified professionals", icon: "👨‍🔧" },
              { title: "Certified Quality", desc: "ISO & NABL certified services", icon: "✅" }
            ].map((feature, index) => (
              <div key={index} className="bg-blue-100 text-gray-900 rounded-2xl p-6 text-center" data-aos="fade-up" data-aos-delay={`${(index + 1) * 100}`}>
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h4 className="font-bold mb-2">{feature.title}</h4>
                <p className="text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Call-to-Action */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-teal-500 text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center" data-aos="fade-up">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Need Professional Water Treatment Services?</h2>
              <p className="text-lg text-gray-400">Our expert team is ready to help you with all your water treatment needs.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-white text-gray-900 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Request Service →
              </button>
              <a href="tel:+91-8148653159" className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-gray-900 transition-colors text-center">
                Call: +91-8148653159
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div>
              <h3 className="text-2xl font-bold mb-4">Aqua Technologies</h3>
              <p className="text-gray-400 mb-4">Trusted home & industrial water solutions</p>
            </div>
            
            {/* Navigation */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Navigation</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="/" className="hover:text-white transition-colors">Home</a></li>
                <li><a href="/about" className="hover:text-white transition-colors">About</a></li>
                <li><a href="/products" className="hover:text-white transition-colors">Products</a></li>
                <li><a href="/services" className="hover:text-white transition-colors">Services</a></li>
                <li><a href="/contact" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            
            {/* Solutions */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Solutions</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="/domestic" className="hover:text-white transition-colors">Domestic Solutions</a></li>
                <li><a href="/commercial" className="hover:text-white transition-colors">Commercial Systems</a></li>
                <li><a href="/industrial" className="hover:text-white transition-colors">Industrial Plants</a></li>
              </ul>
            </div>
            
            {/* Contact Information */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact Information</h4>
              <div className="space-y-3 text-gray-400">
                <div>+91 8148653159</div>
                <div>csudhakar80@gmail.com</div>
                <div>Vellore, Tamil Nadu</div>
              </div>
            </div>
          </div>
          
          {/* Bottom Bar */}
          <div className="border-t border-gray-700 mt-12 pt-8">
            <p className="text-center text-gray-400">© 2025 AQUA TECHNOLOGIES. ALL RIGHTS RESERVED.</p>
          </div>
        </div>
      </footer>
    </>
  );
}