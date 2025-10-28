import React from "react";
import '../../../../animations.css';
import FloatingContactButtons from '../../Contact/Components/FloatingContactButtons';
import Counter from '../../../../components/shared/Counter';
import Navbar from '../../../../components/layout/Navbar';
import useScrollAnimation from '../../../../components/utils/useScrollAnimation';

const AboutPage = () => {
  const [heroRef, heroVisible] = useScrollAnimation();
  const [engineeringRef, engineeringVisible] = useScrollAnimation();
  const [statsRef, statsVisible] = useScrollAnimation();
  const [valuesRef, valuesVisible] = useScrollAnimation();
  const [processRef, processVisible] = useScrollAnimation();
  const [differentiatorRef, differentiatorVisible] = useScrollAnimation();
  const [facilitiesRef, facilitiesVisible] = useScrollAnimation();
  const [ctaRef, ctaVisible] = useScrollAnimation();

  return (
    <>
      <Navbar />
      <FloatingContactButtons />

      <div className="bg-white">
        {/* Hero Banner */}
        <section className="bg-blue-500 text-white py-20">
          <div className="max-w-6xl mx-auto px-6">
            <nav ref={heroRef} className={`text-sm mb-8 opacity-90 scroll-animate ${heroVisible ? 'visible' : ''}`}>
              <span>Home &gt; About Us</span>
            </nav>
            <div className="text-center">
              <h1 className={`text-5xl md:text-6xl font-bold mb-6 scroll-animate scroll-animate-delay-1 ${heroVisible ? 'visible' : ''}`}>About Aqua Technologies</h1>
              <p className={`text-2xl font-medium text-teal-100 scroll-animate scroll-animate-delay-2 ${heroVisible ? 'visible' : ''}`}>Leading Innovation in Water Treatment Technology</p>
            </div>
          </div>
        </section>

        {/* Engineering Excellence Section */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Local Image - Engineering Workspace */}
              <div ref={engineeringRef} className={`relative scroll-animate scroll-animate-delay-1 ${engineeringVisible ? 'visible' : ''}`}>
                <img
                  src="/image.jpg"
                  alt="Engineering drawing and design workspace"
                  className="w-full h-80 object-cover rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300"
                  onError={(e) => {
                    e.target.src = "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop";
                  }}
                />
              </div>
              
              {/* Content and Logo */}
              <div className="space-y-8">
                <div className={`scroll-animate scroll-animate-delay-2 ${engineeringVisible ? 'visible' : ''}`}>
                  <h2 className="text-3xl font-bold text-black mb-4">
                    Engineering Excellence in Every Drop
                  </h2>
                  <p className="text-lg text-gray-600 mb-6">
                    Committed to India's Water Security and Sustainable Development
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Company Overview & Statistics */}
        <section className="py-20 bg-white">
          <div className="px-6">
            <div ref={statsRef} className={`text-left mb-16 scroll-animate ${statsVisible ? 'visible' : ''}`}>
              <h2 className="text-2xl md:text-3xl font-bold text-black mb-6">
                India's Premier Water Treatment Solutions Provider
              </h2>
              <p className="text-base text-gray-700">
                Specializing in the design, manufacturing, sales, and comprehensive servicing of domestic, commercial, and industrial reverse osmosis systems. With 15 years of proven excellence, we are your trusted partner in water purification.
              </p>
            </div>
            
            {/* Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`bg-white rounded-2xl p-6 shadow-lg text-center hover:shadow-xl hover:bg-blue-50 transition-all duration-300 cursor-pointer scroll-animate scroll-animate-delay-1 ${statsVisible ? 'visible' : ''}`}>
                <div className="text-4xl font-bold text-blue-600 mb-2">
                  <Counter endValue={15} duration={2} suffix="+" />
                </div>
                <p className="text-gray-800 font-semibold text-sm tracking-wide">YEARS EXPERIENCE</p>
              </div>
              <div className={`bg-white rounded-2xl p-6 shadow-lg text-center hover:shadow-xl hover:bg-blue-50 transition-all duration-300 cursor-pointer scroll-animate scroll-animate-delay-2 ${statsVisible ? 'visible' : ''}`}>
                <div className="text-4xl font-bold text-blue-600 mb-2">
                  <Counter endValue={1000} duration={2} suffix="+" />
                </div>
                <p className="text-gray-800 font-semibold text-sm tracking-wide">INDUSTRIAL INSTALLATIONS</p>
              </div>
              <div className={`bg-white rounded-2xl p-6 shadow-lg text-center hover:shadow-xl hover:bg-blue-50 transition-all duration-300 cursor-pointer scroll-animate scroll-animate-delay-3 ${statsVisible ? 'visible' : ''}`}>
                <div className="text-4xl font-bold text-blue-600 mb-2">
                  <Counter endValue={10000} duration={2} suffix="+" />
                </div>
                <p className="text-gray-800 font-semibold text-sm tracking-wide">HAPPY FAMILIES</p>
              </div>
              <div className={`bg-white rounded-2xl p-6 shadow-lg text-center hover:shadow-xl hover:bg-blue-50 transition-all duration-300 cursor-pointer scroll-animate scroll-animate-delay-4 ${statsVisible ? 'visible' : ''}`}>
                <div className="text-4xl font-bold text-blue-600 mb-2">
                  <Counter endValue={25} duration={2} suffix="+" />
                </div>
                <p className="text-gray-800 font-semibold text-sm tracking-wide">STATES SERVED</p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values & Quality Assurance */}
        <section className="py-20 bg-gray-50">
          <div className="px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              <div ref={valuesRef} className={`bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 scroll-animate scroll-animate-delay-1 ${valuesVisible ? 'visible' : ''}`}>
                <h3 className="text-2xl font-bold text-black mb-4">Our Mission</h3>
                <p className="text-gray-700 leading-relaxed">
                  To provide sustainable, innovative water treatment solutions using cutting-edge purification technology, ensuring access to safe, pure drinking water across India.
                </p>
              </div>
              <div className={`bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 scroll-animate scroll-animate-delay-2 ${valuesVisible ? 'visible' : ''}`}>
                <h3 className="text-2xl font-bold text-black mb-4">Our Vision</h3>
                <p className="text-gray-700 leading-relaxed">
                  To be India's most trusted water treatment company, creating a sustainable future and providing access to world-class purification solutions.
                </p>
              </div>
              <div className={`bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 scroll-animate scroll-animate-delay-3 ${valuesVisible ? 'visible' : ''}`}>
                <h3 className="text-2xl font-bold text-black mb-4">
                  Engineering Excellence
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Committed to India's Water Security and Sustainable Development through innovative solutions.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Seamless Process & Metrics */}
        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <div ref={processRef} className={`text-center mb-16 scroll-animate ${processVisible ? 'visible' : ''}`}>
              <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold">How We Work</span>
              <h2 className="text-3xl font-bold text-black mt-4 mb-4">Our Seamless Process</h2>
              <p className="text-lg text-gray-600">From consultation to installation and beyond</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              <button className={`text-center p-6 rounded-2xl bg-white shadow-lg hover:shadow-xl hover:bg-blue-50 transition-all duration-300 cursor-pointer scroll-animate scroll-animate-delay-1 ${processVisible ? 'visible' : ''}`}>
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-teal-400 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <h4 className="font-bold text-black mb-2">Consultation</h4>
                <p className="text-gray-600 text-sm">Free consultation to analyze water quality needs</p>
                <p className="text-xs text-blue-600 mt-1 font-semibold">Step 1</p>
              </button>
              <button className={`text-center p-6 rounded-2xl bg-white shadow-lg hover:shadow-xl hover:bg-blue-50 transition-all duration-300 cursor-pointer scroll-animate scroll-animate-delay-2 ${processVisible ? 'visible' : ''}`}>
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-teal-400 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z"/>
                  </svg>
                </div>
                <h4 className="font-bold text-black mb-2">Water Testing</h4>
                <p className="text-gray-600 text-sm">Comprehensive testing in NABL-certified laboratory</p>
                <p className="text-xs text-blue-600 mt-1 font-semibold">Step 2</p>
              </button>
              <button className={`text-center p-6 rounded-2xl bg-white shadow-lg hover:shadow-xl hover:bg-blue-50 transition-all duration-300 cursor-pointer scroll-animate scroll-animate-delay-3 ${processVisible ? 'visible' : ''}`}>
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-teal-400 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12,2A3,3 0 0,1 15,5V11A3,3 0 0,1 12,14A3,3 0 0,1 9,11V5A3,3 0 0,1 12,2M19,11C19,14.53 16.39,17.44 13,17.93V21H11V17.93C7.61,17.44 5,14.53 5,11H7A5,5 0 0,0 12,16A5,5 0 0,0 17,11H19Z"/>
                  </svg>
                </div>
                <h4 className="font-bold text-black mb-2">Custom Design</h4>
                <p className="text-gray-600 text-sm">Tailored water treatment system design</p>
                <p className="text-xs text-blue-600 mt-1 font-semibold">Step 3</p>
              </button>
              <button className={`text-center p-6 rounded-2xl bg-white shadow-lg hover:shadow-xl hover:bg-blue-50 transition-all duration-300 cursor-pointer scroll-animate scroll-animate-delay-4 ${processVisible ? 'visible' : ''}`}>
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-teal-400 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M13,19V16H21V19H13M13,13V10H21V13H13M13,7V4H21V7H13M11,19V4H3V19H11M9,17H5V15H9V17M9,13H5V11H9V13M9,9H5V7H9V9Z"/>
                  </svg>
                </div>
                <h4 className="font-bold text-black mb-2">Installation</h4>
                <p className="text-gray-600 text-sm">Professional installation by certified technicians</p>
                <p className="text-xs text-blue-600 mt-1 font-semibold">Step 4</p>
              </button>
              <button className={`text-center p-6 rounded-2xl bg-white shadow-lg hover:shadow-xl hover:bg-blue-50 transition-all duration-300 cursor-pointer scroll-animate scroll-animate-delay-5 ${processVisible ? 'visible' : ''}`}>
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-teal-400 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M16.2,16.2L11,13V7H12.5V12.2L17,14.9L16.2,16.2Z"/>
                  </svg>
                </div>
                <h4 className="font-bold text-black mb-2">Commissioning</h4>
                <p className="text-gray-600 text-sm">System testing, quality checks, and team training</p>
                <p className="text-xs text-blue-600 mt-1 font-semibold">Step 5</p>
              </button>
              <button className={`text-center p-6 rounded-2xl bg-white shadow-lg hover:shadow-xl hover:bg-blue-50 transition-all duration-300 cursor-pointer scroll-animate scroll-animate-delay-6 ${processVisible ? 'visible' : ''}`}>
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-teal-400 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,7C13.4,7 14.8,8.6 14.8,10V11.5C15.4,11.5 16,12.1 16,12.7V16.2C16,16.8 15.4,17.3 14.8,17.3H9.2C8.6,17.3 8,16.8 8,16.2V12.7C8,12.1 8.6,11.5 9.2,11.5V10C9.2,8.6 10.6,7 12,7Z"/>
                  </svg>
                </div>
                <h4 className="font-bold text-black mb-2">Support & AMC</h4>
                <p className="text-gray-600 text-sm">24/7 support and comprehensive maintenance contracts</p>
                <p className="text-xs text-blue-600 mt-1 font-semibold">Step 6</p>
              </button>
            </div>
          </div>
        </section>

        {/* Key Differentiators */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-6xl mx-auto px-6">
            <div ref={differentiatorRef} className={`text-center mb-16 scroll-animate ${differentiatorVisible ? 'visible' : ''}`}>
              <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold">Why Aqua Technologies</span>
              <h2 className="text-3xl font-bold text-black mt-4">What Sets Us Apart</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className={`bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 scroll-animate scroll-animate-delay-1 ${differentiatorVisible ? 'visible' : ''}`}>
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-blue-600 font-bold text-2xl mb-4">01</div>
                <h4 className="font-bold text-white mb-2"><Counter endValue={15} duration={2} suffix="+" /> Years of Excellence</h4>
                <p className="text-blue-100 text-sm">Decade of proven track record in water treatment</p>
              </div>
              <div className={`bg-gradient-to-br from-teal-500 to-teal-600 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 scroll-animate scroll-animate-delay-2 ${differentiatorVisible ? 'visible' : ''}`}>
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-teal-600 font-bold text-2xl mb-4">02</div>
                <h4 className="font-bold text-white mb-2">Certified Quality</h4>
                <p className="text-teal-100 text-sm">BIS, WHO, and NABL certified products and services</p>
              </div>
              <div className={`bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 scroll-animate scroll-animate-delay-3 ${differentiatorVisible ? 'visible' : ''}`}>
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-indigo-600 font-bold text-2xl mb-4">03</div>
                <h4 className="font-bold text-white mb-2">Pan-India Presence</h4>
                <p className="text-indigo-100 text-sm">Customers across 25+ states in India</p>
              </div>
              <div className={`bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 scroll-animate scroll-animate-delay-4 ${differentiatorVisible ? 'visible' : ''}`}>
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-cyan-600 font-bold text-2xl mb-4">04</div>
                <h4 className="font-bold text-white mb-2">Expert Team</h4>
                <p className="text-cyan-100 text-sm">Highly trained technicians and water treatment specialists</p>
              </div>
              <div className={`bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 scroll-animate scroll-animate-delay-5 ${differentiatorVisible ? 'visible' : ''}`}>
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-emerald-600 font-bold text-2xl mb-4">05</div>
                <h4 className="font-bold text-white mb-2">24/7 Support</h4>
                <p className="text-emerald-100 text-sm">Round-the-clock customer service and emergency support</p>
              </div>
              <div className={`bg-gradient-to-br from-sky-500 to-sky-600 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 scroll-animate scroll-animate-delay-6 ${differentiatorVisible ? 'visible' : ''}`}>
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-sky-600 font-bold text-2xl mb-4">06</div>
                <h4 className="font-bold text-white mb-2">Custom Solutions</h4>
                <p className="text-sky-100 text-sm">Systems designed for your specific requirements</p>
              </div>
            </div>
          </div>
        </section>

        {/* Infrastructure Facilities */}
        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <div ref={facilitiesRef} className={`text-center mb-16 scroll-animate ${facilitiesVisible ? 'visible' : ''}`}>
              <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold">Infrastructure</span>
              <h2 className="text-3xl font-bold text-black mt-4 mb-4">State-of-the-Art Facilities</h2>
              <p className="text-lg text-gray-600">Modern manufacturing and testing infrastructure</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className={`bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl hover:scale-105 transition-all duration-300 scroll-animate scroll-animate-delay-1 ${facilitiesVisible ? 'visible' : ''}`}>
                <div className="aspect-video overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop" 
                    alt="Manufacturing Unit - Advanced facility with modern machinery and quality control"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h4 className="font-bold text-black mb-2 text-lg">Manufacturing Unit</h4>
                  <p className="text-gray-600 text-sm">Advanced facility with modern machinery and quality control</p>
                </div>
              </div>
              
              <div className={`bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl hover:scale-105 transition-all duration-300 scroll-animate scroll-animate-delay-2 ${facilitiesVisible ? 'visible' : ''}`}>
                <div className="aspect-video overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=600&h=400&fit=crop" 
                    alt="NABL Testing Lab - Certified lab for comprehensive water quality analysis"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h4 className="font-bold text-black mb-2 text-lg">NABL Testing Lab</h4>
                  <p className="text-gray-600 text-sm">Certified lab for comprehensive water quality analysis</p>
                </div>
              </div>
              
              <div className={`bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl hover:scale-105 transition-all duration-300 scroll-animate scroll-animate-delay-3 ${facilitiesVisible ? 'visible' : ''}`}>
                <div className="aspect-video overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop" 
                    alt="R&D Center - Innovation hub for next-generation technologies"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h4 className="font-bold text-black mb-2 text-lg">R&D Center</h4>
                  <p className="text-gray-600 text-sm">Innovation hub for next-generation technologies</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-20 bg-gradient-to-r from-blue-600 to-teal-500">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 ref={ctaRef} className={`text-3xl md:text-4xl font-bold text-white mb-4 scroll-animate ${ctaVisible ? 'visible' : ''}`}>Ready to Experience Pure Water?</h2>
            <p className={`text-lg text-blue-100 mb-8 scroll-animate scroll-animate-delay-1 ${ctaVisible ? 'visible' : ''}`}>Join thousands of satisfied customers across India</p>
            
            <div className={`flex flex-col sm:flex-row gap-4 justify-center scroll-animate scroll-animate-delay-2 ${ctaVisible ? 'visible' : ''}`}>
              <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2">
                <span>Get Started</span>
                <span>→</span>
              </button>
              <button className="bg-white text-blue-600 border-2 border-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2">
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
            <div className="text-center mb-12">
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
      </div>
    </>
  );
};

export default AboutPage;