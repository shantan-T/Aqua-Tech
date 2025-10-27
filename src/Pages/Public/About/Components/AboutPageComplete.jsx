import React from "react";
import '../../../animations.css';

const AboutPage = () => {
  return (
    <>
      {/* Fixed Call Button */}
      <a href="tel:+918148653159" className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300">
        <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
        </svg>
      </a>

      <div className="bg-white">
        {/* Hero Banner */}
        <section className="bg-blue-500 text-white py-20">
          <div className="max-w-6xl mx-auto px-6">
            <nav className="text-sm mb-8 opacity-90 animate-fade-in-up">
              <span>Home &gt; About Us</span>
            </nav>
            <div className="text-center">
              <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in-up animation-delay-200">About Aqua Technologies</h1>
              <p className="text-2xl font-medium text-teal-100 animate-fade-in-up animation-delay-400">Leading Innovation in Water Treatment Technology</p>
            </div>
          </div>
        </section>

        {/* Company Overview & Statistics */}
        <section className="py-20 bg-white">
          <div className="px-6">
            <div className="text-left mb-16 animate-fade-in-up animation-delay-200">
              <h2 className="text-2xl md:text-3xl font-bold text-black mb-6">
                India's Premier Water Treatment Solutions Provider
              </h2>
              <p className="text-base text-gray-700 max-w-4xl leading-relaxed">
                Specializing in the design, manufacturing, sales, and comprehensive servicing of domestic, commercial, and industrial reverse osmosis systems. With 15 years of proven excellence, we are your trusted partner in water purification.
              </p>
            </div>
            
            {/* Statistics */}
            <div className="flex justify-center">
              <div className="flex flex-col space-y-8">
                <button className="text-center p-4 rounded-lg hover:bg-blue-50 hover:shadow-lg transition-all duration-300 cursor-pointer animate-fade-in-up animation-delay-300 hover-float">
                  <div className="text-5xl font-bold text-blue-600 mb-2">15+</div>
                  <p className="text-gray-800 font-semibold text-sm tracking-wide">YEARS EXPERIENCE</p>
                </button>
                <button className="text-center p-4 rounded-lg hover:bg-blue-50 hover:shadow-lg transition-all duration-300 cursor-pointer animate-fade-in-up animation-delay-400 hover-float">
                  <div className="text-5xl font-bold text-blue-600 mb-2">1000+</div>
                  <p className="text-gray-800 font-semibold text-sm tracking-wide">INDUSTRIAL INSTALLATIONS</p>
                </button>
                <button className="text-center p-4 rounded-lg hover:bg-blue-50 hover:shadow-lg transition-all duration-300 cursor-pointer animate-fade-in-up animation-delay-600 hover-float">
                  <div className="text-5xl font-bold text-blue-600 mb-2">10,000+</div>
                  <p className="text-gray-800 font-semibold text-sm tracking-wide">HAPPY FAMILIES</p>
                </button>
                <button className="text-center p-4 rounded-lg hover:bg-blue-50 hover:shadow-lg transition-all duration-300 cursor-pointer animate-fade-in-up animation-delay-800 hover-float">
                  <div className="text-5xl font-bold text-blue-600 mb-2">25+</div>
                  <p className="text-gray-800 font-semibold text-sm tracking-wide">STATES SERVED</p>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values & Quality Assurance */}
        <section className="py-20 bg-gray-50">
          <div className="px-6">
            <div className="mb-16 animate-fade-in-up animation-delay-200">
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-black mb-4">Mission</h3>
                <p className="text-gray-700 leading-relaxed">
                  To provide sustainable, innovative water treatment solutions using cutting-edge purification technology, ensuring access to safe, pure drinking water across India.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-black mb-4">Vision</h3>
                <p className="text-gray-700 leading-relaxed">
                  To be India's most trusted water treatment company, creating a sustainable future and providing access to world-class purification solutions.
                </p>
              </div>
            </div>
            
            <div className="text-center mb-16 animate-fade-in-up animation-delay-300">
              <h3 className="text-3xl font-bold text-blue-600">
                Engineering Excellence in Every Drop
              </h3>
            </div>
            
            {/* Quality Assurance */}
            <div className="bg-white rounded-2xl p-8 shadow-lg animate-fade-in-up animation-delay-400">
              <div className="text-center mb-8">
                <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold">Quality Assurance</span>
                <h3 className="text-2xl font-bold text-black mt-4">Our Water Quality Promise</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center animate-fade-in-up animation-delay-600 hover-float">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-teal-400 rounded-full flex items-center justify-center mx-auto mb-4 animate-custom-pulse">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  </div>
                  <h4 className="font-bold text-black mb-2">BIS Standards</h4>
                  <p className="text-gray-600 text-sm">Compliance with IS 10500:2012 for drinking water quality</p>
                </div>
                <div className="text-center animate-fade-in-up animation-delay-700 hover-float">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-teal-400 rounded-full flex items-center justify-center mx-auto mb-4 animate-custom-pulse">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                    </svg>
                  </div>
                  <h4 className="font-bold text-black mb-2">WHO Guidelines</h4>
                  <p className="text-gray-600 text-sm">Alignment with World Health Organization guidelines for safe drinking water</p>
                </div>
                <div className="text-center animate-fade-in-up animation-delay-800 hover-float">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-teal-400 rounded-full flex items-center justify-center mx-auto mb-4 animate-custom-pulse">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
                    </svg>
                  </div>
                  <h4 className="font-bold text-black mb-2">NABL Certified</h4>
                  <p className="text-gray-600 text-sm">Water testing laboratory certified for accurate quality analysis</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Complete Process Section */}
        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-16 animate-fade-in-up animation-delay-200">
              <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold">How We Work</span>
              <h2 className="text-3xl font-bold text-black mt-4 mb-4">Our Seamless Process</h2>
              <p className="text-lg text-gray-600">From consultation to installation and beyond</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {[
                { num: 1, title: "Consultation", desc: "Free consultation to analyze water quality needs", delay: "300" },
                { num: 2, title: "Water Testing", desc: "Comprehensive testing in NABL-certified laboratory", delay: "400" },
                { num: 3, title: "Custom Design", desc: "Tailored water treatment system design", delay: "600" },
                { num: 4, title: "Installation", desc: "Professional installation by certified technicians", delay: "700" },
                { num: 5, title: "Commissioning", desc: "System testing, quality checks, and team training", delay: "800" },
                { num: 6, title: "Support & AMC", desc: "24/7 support and comprehensive maintenance contracts", delay: "800" }
              ].map((step) => (
                <div key={step.num} className={`text-center animate-fade-in-up animation-delay-${step.delay} hover-float`}>
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-teal-400 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold text-lg">{step.num}</span>
                  </div>
                  <h4 className="font-bold text-black mb-2">{step.title}</h4>
                  <p className="text-gray-600 text-sm">{step.desc}</p>
                  <p className="text-xs text-blue-600 mt-1">Step {step.num}</p>
                </div>
              ))}
            </div>
            
            {/* Process Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              <div className="text-center bg-blue-50 p-6 rounded-lg animate-fade-in-up animation-delay-600">
                <h4 className="text-2xl font-bold text-blue-600 mb-2">AVERAGE TIMELINE</h4>
                <p className="text-lg text-gray-700">7-14 Days</p>
              </div>
              <div className="text-center bg-green-50 p-6 rounded-lg animate-fade-in-up animation-delay-700">
                <h4 className="text-2xl font-bold text-green-600 mb-2">WARRANTY</h4>
                <p className="text-lg text-gray-700">1-5 Years</p>
              </div>
            </div>
            
            {/* CTA Section */}
            <div className="text-center animate-fade-in-up animation-delay-800">
              <div className="bg-gradient-to-br from-blue-500 to-blue-700 text-white p-8 rounded-2xl">
                <h2 className="text-3xl font-bold mb-4">Ready to Experience Pure Water?</h2>
                <p className="text-lg mb-6">Join thousands of satisfied customers across India</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a href="/contact" className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 flex items-center justify-center space-x-2">
                    <span>Get Started</span>
                    <span>→</span>
                  </a>
                  <a href="/products" className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300 flex items-center justify-center space-x-2">
                    <span>View Products</span>
                    <span>⊙</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default AboutPage;