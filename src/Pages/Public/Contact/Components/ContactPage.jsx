import React, { useState } from 'react';
import '../../../../animations.css';
import FloatingContactButtons from './FloatingContactButtons';
import Navbar from '../../../../components/layout/Navbar';
import useScrollAnimation from '../../../../components/utils/useScrollAnimation';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    category: '',
    description: '',
    requirements: '',
    agreeToContact: false
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const categories = [
    'Water Quality Testing',
    'Custom Design',
    'Installation',
    'Maintenance & AMC',
    'System Upgrades',
    'General Inquiry'
  ];

  const [heroRef, heroVisible] = useScrollAnimation();
  const [contactRef, contactVisible] = useScrollAnimation();
  const [formRef, formVisible] = useScrollAnimation();
  const [mapRef, mapVisible] = useScrollAnimation();
  const [whyRef, whyVisible] = useScrollAnimation();
  const [hoursRef, hoursVisible] = useScrollAnimation();

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          timestamp: new Date().toISOString(),
          status: 'new'
        })
      });

      if (response.ok) {
        setSubmitMessage('Thank you! Your message has been sent successfully. We will get back to you within 24 hours.');
        setFormData({
          fullName: '',
          email: '',
          phone: '',
          category: '',
          description: '',
          requirements: '',
          agreeToContact: false
        });
      } else {
        throw new Error('Failed to submit');
      }
    } catch (error) {
      const existingInquiries = JSON.parse(localStorage.getItem('contactInquiries') || '[]');
      const newInquiry = {
        ...formData,
        id: Date.now(),
        timestamp: new Date().toISOString(),
        status: 'new'
      };
      
      existingInquiries.push(newInquiry);
      localStorage.setItem('contactInquiries', JSON.stringify(existingInquiries));
      
      setSubmitMessage('Thank you! Your message has been saved. We will get back to you within 24 hours.');
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        category: '',
        description: '',
        requirements: '',
        agreeToContact: false
      });
    }

    setIsSubmitting(false);
    setTimeout(() => setSubmitMessage(''), 5000);
  };

  return (
    <>
      <Navbar />
      <FloatingContactButtons />
      
      {/* Get In Touch Banner */}
      <section className="bg-gradient-to-br from-blue-600 to-teal-500 text-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          <nav ref={heroRef} className={`text-sm mb-8 opacity-90 scroll-animate ${heroVisible ? 'visible' : ''}`}>
            <span>Home &gt; Contact</span>
          </nav>
          <div className="text-center">
            <h1 className={`text-5xl md:text-6xl font-bold mb-6 scroll-animate scroll-animate-delay-1 ${heroVisible ? 'visible' : ''}`}>Get In Touch</h1>
            <p className={`text-xl text-blue-100 mb-8 scroll-animate scroll-animate-delay-2 ${heroVisible ? 'visible' : ''}`}>We're here to help with all your water treatment needs</p>
          </div>
        </div>
      </section>

      {/* Contact Information Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div ref={contactRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Visit Our Office */}
            <div className={`bg-white rounded-2xl p-8 shadow-lg border hover:shadow-xl hover:scale-105 transition-all duration-300 scroll-animate scroll-animate-delay-1 ${contactVisible ? 'visible' : ''}`}>
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Visit Our Office</h3>
              <p className="text-gray-600 mb-4">#105/2, Arcot Main Road, Vellore - 9, Tamil Nadu, India</p>
              <a href="#" className="text-blue-600 hover:text-blue-700 font-semibold">Get Directions →</a>
            </div>

            {/* Call Us */}
            <div className={`bg-white rounded-2xl p-8 shadow-lg border hover:shadow-xl hover:scale-105 transition-all duration-300 scroll-animate scroll-animate-delay-2 ${contactVisible ? 'visible' : ''}`}>
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Call Us</h3>
              <p className="text-gray-600 mb-2">+91-8148653159</p>
              <p className="text-gray-600 mb-2">+91-8148653159</p>
              <p className="text-sm text-green-600 mb-4">Available 24/7</p>
              <a href="tel:+91-8148653159" className="text-blue-600 hover:text-blue-700 font-semibold">Call Now →</a>
            </div>

            {/* Email Us */}
            <div className={`bg-white rounded-2xl p-8 shadow-lg border hover:shadow-xl hover:scale-105 transition-all duration-300 scroll-animate scroll-animate-delay-3 ${contactVisible ? 'visible' : ''}`}>
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.89 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Email Us</h3>
              <p className="text-gray-600 mb-2">csudhakar80@gmail.com</p>
              <p className="text-sm text-green-600 mb-1">24/7 Email Support</p>
              <p className="text-sm text-green-600 mb-4">Quick Response Time</p>
              <a href="mailto:csudhakar80@gmail.com" className="text-blue-600 hover:text-blue-700 font-semibold">Send Email →</a>
            </div>

            {/* Website */}
            <div className={`bg-white rounded-2xl p-8 shadow-lg border hover:shadow-xl hover:scale-105 transition-all duration-300 scroll-animate scroll-animate-delay-4 ${contactVisible ? 'visible' : ''}`}>
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Website</h3>
              <p className="text-gray-600 mb-2">www.ionglobal.com</p>
              <p className="text-sm text-green-600 mb-1">Complete Product Catalog</p>
              <p className="text-sm text-green-600 mb-4">Online Support</p>
              <a href="http://www.ionexchangeglobal.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700 font-semibold">Visit Website →</a>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div ref={mapRef} className={`text-center mb-12 scroll-animate ${mapVisible ? 'visible' : ''}`}>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Find Us Here</h2>
            <p className="text-lg text-gray-600">Visit our office for personalized consultation</p>
          </div>
          <div className={`bg-white rounded-2xl shadow-lg overflow-hidden scroll-animate scroll-animate-delay-1 ${mapVisible ? 'visible' : ''}`}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.0123456789!2d79.1234567!3d12.9234567!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU1JzI0LjQiTiA3OcKwMDcnMjQuNCJF!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Aqua Technologies Location"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div ref={formRef} className={`scroll-animate-left ${formVisible ? 'visible' : ''}`}>
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Connect With Us</h3>
                <div className="space-y-4 mb-8">
                  <div className="flex items-start">
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-1">
                      <svg className="w-3 h-3 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Expert Consultation</h4>
                      <p className="text-gray-600">Get expert advice on water treatment solutions.</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-3 mt-1">
                      <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Free Site Survey</h4>
                      <p className="text-gray-600">Complimentary water quality assessment at your location.</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center mr-3 mt-1">
                      <svg className="w-3 h-3 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">24/7 Support</h4>
                      <p className="text-gray-600">Round-the-clock technical support and emergency service.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className={`scroll-animate-right ${formVisible ? 'visible' : ''}`}>
              <div className="text-center mb-8">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Send Us a Message</h2>
                <p className="text-lg text-gray-600">Fill out the form and our team will get back to you within 24 hours.</p>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <input
                    type="text"
                    name="fullName"
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+91 XXXXX XXXXX"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                    required
                  >
                    <option value="">Select category</option>
                    {categories.map((category, index) => (
                      <option key={index} value={category}>{category}</option>
                    ))}
                  </select>
                </div>
                
                <input
                  type="text"
                  name="description"
                  placeholder="Brief description of your inquiry"
                  value={formData.description}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
                
                <textarea
                  name="requirements"
                  rows="5"
                  placeholder="Tell us more about your requirements..."
                  value={formData.requirements}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-vertical"
                ></textarea>
                
                <div className="flex items-start">
                  <input
                    type="checkbox"
                    name="agreeToContact"
                    checked={formData.agreeToContact}
                    onChange={handleInputChange}
                    className="mt-1 mr-3 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    required
                  />
                  <label className="text-gray-600">I agree to receive communication from Aqua Technologies</label>
                </div>
                
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-blue-400 transition-colors flex items-center justify-center"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
                
                {submitMessage && (
                  <div className="p-4 rounded-lg text-center bg-green-100 text-green-700">
                    {submitMessage}
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Business Hours */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div ref={hoursRef} className={`text-center mb-12 scroll-animate ${hoursVisible ? 'visible' : ''}`}>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Business Hours</h2>
            <p className="text-lg text-gray-600">We're here when you need us</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className={`bg-white rounded-2xl p-8 shadow-lg border text-center hover:shadow-xl hover:bg-blue-50 transition-all duration-300 scroll-animate scroll-animate-delay-1 ${hoursVisible ? 'visible' : ''}`}>
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M16.2,16.2L11,13V7H12.5V12.2L17,14.9L16.2,16.2Z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Office Hours</h3>
              <div className="space-y-2 text-gray-600">
                <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                <p>Saturday: 9:00 AM - 4:00 PM</p>
                <p>Sunday: Closed</p>
              </div>
            </div>
            <div className={`bg-white rounded-2xl p-8 shadow-lg border text-center hover:shadow-xl hover:bg-green-50 transition-all duration-300 scroll-animate scroll-animate-delay-2 ${hoursVisible ? 'visible' : ''}`}>
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Emergency Support</h3>
              <div className="space-y-2 text-gray-600">
                <p>24/7 Emergency Service</p>
                <p>Quick Response Time</p>
                <p className="text-green-600 font-semibold">Always Available</p>
              </div>
            </div>
            <div className={`bg-white rounded-2xl p-8 shadow-lg border text-center hover:shadow-xl hover:bg-purple-50 transition-all duration-300 scroll-animate scroll-animate-delay-3 ${hoursVisible ? 'visible' : ''}`}>
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.89 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Email Response</h3>
              <div className="space-y-2 text-gray-600">
                <p>Within 2 hours during business hours</p>
                <p>Within 24 hours on weekends</p>
                <p className="text-purple-600 font-semibold">Fast & Reliable</p>
              </div>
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