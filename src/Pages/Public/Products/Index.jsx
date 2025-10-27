import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import FloatingContactButtons from '../Contact/Components/FloatingContactButtons';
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
      
      {/* Products Landing Page Hero */}
      <section className="bg-gradient-to-br from-blue-600 to-teal-500 text-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          <nav className="text-sm mb-8 opacity-90" data-aos="fade-down">
            <span>Home &gt; Products</span>
          </nav>
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6" data-aos="fade-up" data-aos-delay="200">Our Products</h1>
            <p className="text-xl text-blue-100 mb-8" data-aos="fade-up" data-aos-delay="400">Comprehensive water treatment solutions for every need</p>
          </div>
        </div>
      </section>

      {/* Choose Your Solution */}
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

      {/* Comprehensive Water Treatment Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16" data-aos="fade-up">
            <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold mb-4 inline-block">What We Offer</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Comprehensive Water Treatment Services</h2>
            <p className="text-lg text-gray-600">End-to-end solutions for all your water treatment needs</p>
          </div>
          
          {/* Service Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Water Quality Testing Card */}
            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300" data-aos="fade-up" data-aos-delay="100">
              <div className="w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Water Quality Testing</h3>
              <p className="text-gray-600 mb-6">Comprehensive analysis of your water quality with detailed reports</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-gray-700">NABL certified testing</span>
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-gray-700">Detailed analysis report</span>
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-gray-700">Same-day results</span>
                </li>
              </ul>
              <button className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center">
                Request Testing
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
                </svg>
              </button>
            </div>
            
            {/* Custom Design Card */}
            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300" data-aos="fade-up" data-aos-delay="200">
              <div className="w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12,2A3,3 0 0,1 15,5V11A3,3 0 0,1 12,14A3,3 0 0,1 9,11V5A3,3 0 0,1 12,2M19,11C19,14.53 16.39,17.44 13,17.93V21H11V17.93C7.61,17.44 5,14.53 5,11H7A5,5 0 0,0 12,16A5,5 0 0,0 17,11H19Z"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Custom Design</h3>
              <p className="text-gray-600 mb-6">Tailored water treatment solutions designed for your specific needs</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-gray-700">Custom system design</span>
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-gray-700">Technical drawings</span>
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-gray-700">3D visualization</span>
                </li>
              </ul>
              <button className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center">
                Book Consultation
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
                </svg>
              </button>
            </div>
            
            {/* Installation Card */}
            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300" data-aos="fade-up" data-aos-delay="300">
              <div className="w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Installation</h3>
              <p className="text-gray-600 mb-6">Professional installation by certified technicians with quality assurance</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-gray-700">Certified technicians</span>
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-gray-700">Quality assurance</span>
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-gray-700">User training</span>
                </li>
              </ul>
              <button className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center">
                Schedule Install
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Domestic Solutions Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Domestic Solutions</h2>
            <p className="text-blue-600 font-semibold text-lg">10-25 LPH Capacity</p>
            <p className="text-gray-600 mt-2">Perfect for homes and small families with advanced filtration technology</p>
          </div>
          
          {/* Compact RO System */}
          <div className="bg-white rounded-2xl p-8 shadow-lg mb-12" data-aos="fade-up" data-aos-delay="100">
            <div className="flex items-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900">Compact RO System</h3>
              <span className="ml-4 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold">Popular Choice</span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div>
                <div className="flex items-center mb-4">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center mr-3">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
                    </svg>
                  </div>
                  <span className="font-semibold">10-15 LPH, 4-6 Members</span>
                </div>
                
                <h4 className="font-bold text-gray-900 mb-4">Key Features:</h4>
                <ul className="space-y-2">
                  <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> 5-7 Stage Advanced Filtration</li>
                  <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Digital Display</li>
                  <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Energy Efficient Low Power Design</li>
                  <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Space Saving Wall-mount Installation</li>
                  <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Smart Filter Change Indicators</li>
                  <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Auto-Flush Technology</li>
                  <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Food-Grade Materials</li>
                  <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Crystal Clear Safe Water Output</li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-bold text-gray-900 mb-4">Technical Specifications:</h4>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div><strong>Production Capacity:</strong> 10-15 LPH</div>
                    <div><strong>Storage Tank:</strong> 8-10 Liters</div>
                    <div><strong>Power Consumption:</strong> 25-35 Watts</div>
                    <div><strong>Input TDS Range:</strong> Up to 2000 ppm</div>
                    <div><strong>Output TDS:</strong> &lt;50 ppm</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Premium RO + UV + UF System */}
          <div className="bg-white rounded-2xl p-8 shadow-lg" data-aos="fade-up" data-aos-delay="200">
            <div className="flex items-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900">Premium RO + UV + UF System</h3>
              <span className="ml-4 bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-semibold">Premium</span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <div className="flex items-center mb-4">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center mr-3">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
                    </svg>
                  </div>
                  <span className="font-semibold">15-25 LPH, Large Families</span>
                </div>
                
                <h4 className="font-bold text-gray-900 mb-4">Key Features:</h4>
                <ul className="space-y-2">
                  <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> RO+UV+UF Triple Protection</li>
                  <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Multi-Stage Purification (7 stages)</li>
                  <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> TDS Controller for Mineral Retention</li>
                  <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Smart Technology with LED Indicators</li>
                  <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Auto Functions (Self-cleaning & Auto-flush)</li>
                  <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> pH Balance System</li>
                  <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Taste Enhancer Technology</li>
                  <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> High Capacity Production</li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-bold text-gray-900 mb-4">Technical Specifications:</h4>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div><strong>Production Capacity:</strong> 15-25 LPH</div>
                    <div><strong>Storage Tank:</strong> 10-12 Liters</div>
                    <div><strong>UV Lamp Capacity:</strong> 8 Watts</div>
                    <div><strong>Input TDS Range:</strong> Up to 2500 ppm</div>
                    <div><strong>Output TDS:</strong> Adjustable (50-150 ppm)</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Commercial & Industrial Solutions */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Commercial & Industrial Solutions</h2>
          </div>
          
          {/* Commercial RO Systems */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16" data-aos="fade-up" data-aos-delay="100">
            <div className="bg-gray-100 rounded-lg p-4 flex items-center justify-center">
              <div className="text-6xl">🏭</div>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Commercial RO Systems</h3>
              <p className="text-gray-600 mb-6">50-1000 LPH, Institutional Use</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <ul className="space-y-2">
                  <li className="flex items-center"><span className="text-blue-600 mr-2">•</span> High Capacity (50-1000 LPH)</li>
                  <li className="flex items-center"><span className="text-blue-600 mr-2">•</span> Premium Construction (SS 304/316 Grade)</li>
                  <li className="flex items-center"><span className="text-blue-600 mr-2">•</span> Automated Operation</li>
                  <li className="flex items-center"><span className="text-blue-600 mr-2">•</span> High Efficiency (60-70% Water Recovery)</li>
                </ul>
                <ul className="space-y-2">
                  <li className="flex items-center"><span className="text-blue-600 mr-2">•</span> Cost Effective Low Operating Expenses</li>
                  <li className="flex items-center"><span className="text-blue-600 mr-2">•</span> Quality Assurance (TDS Output &lt;50 ppm)</li>
                  <li className="flex items-center"><span className="text-blue-600 mr-2">•</span> Customizable</li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-bold text-gray-900 mb-3">Ideal Applications:</h4>
                <div className="flex flex-wrap gap-2">
                  {['Schools & Colleges', 'Hospitals & Clinics', 'Hotels & Resorts', 'Restaurants & Cafes', 'Corporate Offices', 'Gyms & Clubs'].map((app, index) => (
                    <span key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">{app}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Industrial RO Plants */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16" data-aos="fade-up" data-aos-delay="200">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Industrial RO Plants</h3>
              <p className="text-gray-600 mb-6">500-10,000+ LPH, Manufacturing</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <ul className="space-y-2">
                  <li className="flex items-center"><span className="text-blue-600 mr-2">•</span> Capacity (500 to 10,000+ LPH)</li>
                  <li className="flex items-center"><span className="text-blue-600 mr-2">•</span> High Recovery (75-85%)</li>
                  <li className="flex items-center"><span className="text-blue-600 mr-2">•</span> Premium Membranes (Dow/Hydranautics/Pentair)</li>
                  <li className="flex items-center"><span className="text-blue-600 mr-2">•</span> Full Automation (PLC-based)</li>
                </ul>
                <ul className="space-y-2">
                  <li className="flex items-center"><span className="text-blue-600 mr-2">•</span> CIP System (Clean-in-place)</li>
                  <li className="flex items-center"><span className="text-blue-600 mr-2">•</span> Remote Monitoring (IoT-enabled)</li>
                  <li className="flex items-center"><span className="text-blue-600 mr-2">•</span> Reuse Systems (Water Recycling)</li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-bold text-gray-900 mb-3">Industrial Applications:</h4>
                <div className="flex flex-wrap gap-2">
                  {['Process Water', 'Boiler Feed', 'Pharmaceutical', 'Electronics', 'Automotive', 'Textile'].map((app, index) => (
                    <span key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">{app}</span>
                  ))}
                </div>
              </div>
            </div>
            <div className="bg-gray-100 rounded-lg p-4 flex items-center justify-center">
              <div className="text-6xl">🔬</div>
            </div>
          </div>

          {/* ETP/STP/ZLD Systems */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12" data-aos="fade-up" data-aos-delay="300">
            <div className="bg-gray-100 rounded-lg p-4 flex items-center justify-center">
              <div className="text-6xl">💧</div>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">ETP/STP/ZLD Systems</h3>
              <p className="text-gray-600 mb-6">1,000-50,000 LPD, Wastewater Treatment</p>
              <p className="text-gray-700 mb-6">Complete effluent treatment, sewage treatment, and zero liquid discharge systems for environmental compliance and water recycling.</p>
              
              <ul className="space-y-2 mb-6">
                <li className="flex items-center"><span className="text-blue-600 mr-2">•</span> ETP, STP, ZLD (Zero Liquid Discharge)</li>
                <li className="flex items-center"><span className="text-blue-600 mr-2">•</span> MBBR Technology (Moving Bed Biofilm Reactor)</li>
                <li className="flex items-center"><span className="text-blue-600 mr-2">•</span> Full Automation (PLC-based Controls)</li>
                <li className="flex items-center"><span className="text-blue-600 mr-2">•</span> Remote Monitoring</li>
                <li className="flex items-center"><span className="text-blue-600 mr-2">•</span> Reuse Systems (Water Recycling Solutions)</li>
              </ul>
              
              <div>
                <h4 className="font-bold text-gray-900 mb-3">Industry Segments:</h4>
                <div className="flex flex-wrap gap-2">
                  {['Textile', 'Chemical', 'Pharmaceutical', 'Food Processing', 'Automotive', 'Manufacturing'].map((app, index) => (
                    <span key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">{app}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Advanced Technology & Standards */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Advanced Technology & Standards</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {[
              { title: "Multi-Stage Filtration", desc: "RO + UV + UF + TDS controller for comprehensive purification", icon: "💎" },
              { title: "Smart Automation", desc: "Auto-flush, auto-on/off, and intelligent monitoring systems", icon: "🔧" },
              { title: "Energy Efficient", desc: "Low power consumption with eco-friendly design", icon: "🌿" },
              { title: "Premium Materials", desc: "Food-grade plastics and SS 304/316 construction", icon: "🏆" },
              { title: "High Recovery", desc: "Up to 50% water recovery with minimal wastage", icon: "♻️" },
              { title: "Long Warranty", desc: "Up to 5 years warranty on all products", icon: "📅" }
            ].map((feature, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg text-center" data-aos="fade-up" data-aos-delay={`${(index + 1) * 100}`}>
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h4 className="font-bold text-gray-900 mb-2">{feature.title}</h4>
                <p className="text-gray-600 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
          
          {/* Certifications Banner */}
          <div className="bg-gradient-to-r from-blue-600 to-teal-500 text-white rounded-2xl p-8 text-center" data-aos="fade-up" data-aos-delay="700">
            <h3 className="text-2xl font-bold mb-4">Certified Quality Standards</h3>
            <p className="mb-6">All products certified by BIS, WHO, ISO, and NSF</p>
            <div className="flex flex-wrap justify-center gap-4">
              {['BIS Certified', 'WHO Standards', 'ISO 9001:2015', 'NSF Approved'].map((cert, index) => (
                <div key={index} className="flex items-center bg-white/20 px-4 py-2 rounded-full">
                  <span className="text-green-300 mr-2">✓</span>
                  <span>{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Comprehensive Water Treatment Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16" data-aos="fade-up">
            <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold mb-4 inline-block">What We Offer</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Comprehensive Water Treatment Services</h2>
            <p className="text-lg text-gray-600">End-to-end solutions for all your water treatment needs</p>
          </div>
          
          {/* Service Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Water Quality Testing Card */}
            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300" data-aos="fade-up" data-aos-delay="100">
              <div className="w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Water Quality Testing</h3>
              <p className="text-gray-600 mb-6">Comprehensive analysis of your water quality with detailed reports</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-gray-700">NABL certified testing</span>
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-gray-700">Detailed analysis report</span>
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-gray-700">Same-day results</span>
                </li>
              </ul>
              <button className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center">
                Request Testing
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
                </svg>
              </button>
            </div>
            
            {/* Custom Design Card */}
            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300" data-aos="fade-up" data-aos-delay="200">
              <div className="w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12,2A3,3 0 0,1 15,5V11A3,3 0 0,1 12,14A3,3 0 0,1 9,11V5A3,3 0 0,1 12,2M19,11C19,14.53 16.39,17.44 13,17.93V21H11V17.93C7.61,17.44 5,14.53 5,11H7A5,5 0 0,0 12,16A5,5 0 0,0 17,11H19Z"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Custom Design</h3>
              <p className="text-gray-600 mb-6">Tailored water treatment solutions designed for your specific needs</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-gray-700">Custom system design</span>
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-gray-700">Technical drawings</span>
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-gray-700">3D visualization</span>
                </li>
              </ul>
              <button className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center">
                Book Consultation
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
                </svg>
              </button>
            </div>
            
            {/* Installation Card */}
            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300" data-aos="fade-up" data-aos-delay="300">
              <div className="w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Installation</h3>
              <p className="text-gray-600 mb-6">Professional installation by certified technicians with quality assurance</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-gray-700">Certified technicians</span>
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-gray-700">Quality assurance</span>
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-gray-700">User training</span>
                </li>
              </ul>
              <button className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center">
                Schedule Install
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-teal-500 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center" data-aos="fade-up">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Need a Custom Solution?</h2>
          <p className="text-lg text-blue-100 mb-8">Our experts can design a water treatment system tailored to your specific requirements</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors">
              Request Consultation
            </button>
            <a href="tel:+91-8148653159" className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-blue-600 transition-colors">
              Call: +91-8148653159
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div>
              <h3 className="text-xl font-bold mb-4">Aqua Technologies</h3>
              <p className="text-gray-400 text-sm">Trusted home & industrial water solutions</p>
            </div>
            
            {/* Navigation */}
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
            
            {/* Solutions */}
            <div>
              <h4 className="font-semibold mb-4">Solutions</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Domestic Solutions</li>
                <li>Commercial Systems</li>
                <li>Industrial Plants</li>
              </ul>
            </div>
            
            {/* Contact Information */}
            <div>
              <h4 className="font-semibold mb-4">Contact Information</h4>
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