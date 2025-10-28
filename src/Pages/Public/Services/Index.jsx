import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import FloatingContactButtons from '../Contact/Components/FloatingContactButtons';
import Navbar from '../../../components/layout/Navbar';
import Counter from '../../../components/shared/Counter';

export default function Index() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
      once: false,
      offset: 100
    });
    AOS.refresh();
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
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div data-aos="fade-right">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Professional Services You Can Trust</h2>
              <p className="text-lg text-gray-600 leading-relaxed">From consultation to installation and ongoing support, we provide comprehensive water treatment services backed by 15+ years of expertise and certified quality standards.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6" data-aos="fade-left" data-aos-delay="200">
              <div className="text-center bg-blue-50 rounded-2xl p-6" data-aos="zoom-in" data-aos-delay="300">
                <div className="text-4xl font-bold text-blue-600 mb-2"><Counter endValue={1000} /></div>
                <p className="text-gray-700 font-semibold">Installations</p>
              </div>
              <div className="text-center bg-blue-50 rounded-2xl p-6" data-aos="zoom-in" data-aos-delay="400">
                <div className="text-4xl font-bold text-blue-600 mb-2">24/7</div>
                <p className="text-gray-700 font-semibold">Support</p>
              </div>
              <div className="text-center bg-blue-50 rounded-2xl p-6" data-aos="zoom-in" data-aos-delay="500">
                <div className="text-4xl font-bold text-blue-600 mb-2"><Counter endValue={15} /></div>
                <p className="text-gray-700 font-semibold">Years Experience</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comprehensive Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center" data-aos="fade-up">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Comprehensive Water Treatment Services</h2>
            <p className="text-lg text-gray-600 mb-8">End-to-end solutions for all your water treatment needs.</p>
            <button className="bg-blue-100 text-blue-800 px-8 py-3 rounded-lg font-semibold hover:bg-blue-200 transition-colors" data-aos="zoom-in" data-aos-delay="200">
              What We Offer
            </button>
          </div>
        </div>
      </section>

      {/* Services Grid Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Installation */}
            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300" data-aos="fade-up" data-aos-delay="100">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Installation</h3>
              <p className="text-gray-600 mb-6">Professional installation by certified technicians with quality assurance</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span>Certified Technicians</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span>Proper Setup</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span>Performance Testing</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span>User Training</li>
              </ul>
              <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                Schedule Install
              </button>
            </div>

            {/* Custom Design */}
            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300" data-aos="fade-up" data-aos-delay="200">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12,2A3,3 0 0,1 15,5V11A3,3 0 0,1 12,14A3,3 0 0,1 9,11V5A3,3 0 0,1 12,2M19,11C19,14.53 16.39,17.44 13,17.93V21H11V17.93C7.61,17.44 5,14.53 5,11H7A5,5 0 0,0 12,16A5,5 0 0,0 17,11H19Z"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Custom Design</h3>
              <p className="text-gray-600 mb-6">Tailored water treatment solutions designed for your specific needs</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span>Free Site Survey</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span>Expert Consultation</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span>Custom Design</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span>Cost-Effective</li>
              </ul>
              <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                Book Consultation
              </button>
            </div>

            {/* Water Quality Testing */}
            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300" data-aos="fade-up" data-aos-delay="300">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Water Quality Testing</h3>
              <p className="text-gray-600 mb-6">Comprehensive analysis of your water quality with detailed reports</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span>NABL Certified Lab</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span>Complete Analysis</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span>Detailed Reports</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span>Same-Day Results</li>
              </ul>
              <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                Request Testing
              </button>
            </div>

            {/* System Upgrades */}
            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300" data-aos="fade-up" data-aos-delay="400">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">System Upgrades</h3>
              <p className="text-gray-600 mb-6">Enhance your existing water treatment system with latest technology</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span>Technology Upgrades</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span>Capacity Enhancement</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span>Efficiency Improvements</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span>Modern Controls</li>
              </ul>
              <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                Upgrade System
              </button>
            </div>

            {/* 24/7 Support */}
            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300" data-aos="fade-up" data-aos-delay="500">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12,1C18.1,1 23,5.9 23,12C23,18.1 18.1,23 12,23C5.9,23 1,18.1 1,12C1,5.9 5.9,1 12,1M12,6A1,1 0 0,0 11,7V12.41L15.18,14.5A1,1 0 0,0 16.18,12.68L12.5,10.85V7A1,1 0 0,0 12,6Z"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">24/7 Support</h3>
              <p className="text-gray-600 mb-6">Round-the-clock support for all your water treatment needs</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span>Emergency Services</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span>24/7 Helpline</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span>Quick Response</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span>Remote Support</li>
              </ul>
              <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                Call Now
              </button>
            </div>

            {/* Maintenance & AMC */}
            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300" data-aos="fade-up" data-aos-delay="600">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,7C13.4,7 14.8,8.6 14.8,10V11.5C15.4,11.5 16,12.1 16,12.7V16.2C16,16.8 15.4,17.3 14.8,17.3H9.2C8.6,17.3 8,16.8 8,16.2V12.7C8,12.1 8.6,11.5 9.2,11.5V10C9.2,8.6 10.6,7 12,7Z"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Maintenance & AMC</h3>
              <p className="text-gray-600 mb-6">Comprehensive maintenance contracts to keep your system running optimally</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span>Preventive Maintenance</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span>Filter Replacements</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span>System Checkups</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span>Priority Support</li>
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
              { num: "1", title: "Initial Consultation", desc: "Discuss your requirements and water quality concerns." },
              { num: "2", title: "Water Testing", desc: "Our experts conduct comprehensive water quality testing at your location." },
              { num: "3", title: "Custom Design", desc: "Based on test results, we design a custom water treatment solution for you." },
              { num: "4", title: "Installation", desc: "Professional installation by certified technicians with quality assurance." },
              { num: "5", title: "Training & Support", desc: "We provide user training and ongoing support for optimal system performance." }
            ].map((step, index) => (
              <div key={index} className="text-center" data-aos="fade-up" data-aos-delay={`${(index + 1) * 100}`}>
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-white">{step.num}</span>
                </div>
                <h4 className="font-bold text-gray-900 mb-2">{step.title}</h4>
                <p className="text-gray-600 text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose Our Services?</h2>
            <p className="text-lg text-gray-600">Experience excellence in water treatment solutions</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: "⚙️", title: "Advanced Equipment", desc: "Latest technology & tools" },
              { icon: "⚡", title: "Fast Response", desc: "Quick service within 24-48 hours" },
              { icon: "👨‍💼", title: "Expert Technicians", desc: "Trained & certified professionals" },
              { icon: "🏆", title: "Certified Quality", desc: "ISO & NABL certified services" }
            ].map((feature, index) => (
              <div key={index} className="bg-white border border-gray-200 shadow-lg hover:shadow-xl text-gray-900 rounded-2xl p-6 text-center transition-shadow duration-300" data-aos="fade-up" data-aos-delay={`${(index + 1) * 100}`}>
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h4 className="font-bold mb-2">{feature.title}</h4>
                <p className="text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-teal-500 text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center" data-aos="fade-up">
            <div className="flex-1 text-center lg:text-left mb-8 lg:mb-0">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Need Professional Water Treatment Services?</h2>
              <p className="text-lg text-blue-100">Our expert team is ready to help you with all your water treatment needs.</p>
            </div>
            
            {/* Vertical Partition */}
            <div className="hidden lg:block w-px h-24 bg-blue-300 mx-12"></div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center">
                Request Service →
              </button>
              <a href="tel:+91-8148653159" className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors text-center">
                Call: +91-8148653159
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Aqua Technologies</h3>
              <p className="text-gray-400 text-sm">Trusted water solutions partner</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Navigation</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Home</li>
                <li>About</li>
                <li>Products</li>
                <li>Services</li>
                <li>Contact</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Solutions</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Domestic Solutions</li>
                <li>Commercial Systems</li>
                <li>Industrial Plants</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <p>Phone: +91 8148653159</p>
                <p>Email: csudhakar80@gmail.com</p>
                <p>Location: Vellore, Tamil Nadu</p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}