import React from 'react';
import { Phone, Send, MessageCircle } from 'lucide-react';

export default function AquaHero() {
  return (
    <>
    <main className="min-h-screen bg-gradient-to-br from-hero-deep via-hero-mid to-hero-teal relative overflow-hidden">
      {/* Background Bubbles */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-white/5 rounded-full blur-lg"></div>
        <div className="absolute bottom-32 left-1/4 w-40 h-40 bg-white/8 rounded-full blur-2xl"></div>
        <div className="absolute bottom-20 right-10 w-28 h-28 bg-white/6 rounded-full blur-xl"></div>
      </div>

      {/* Hero Content */}
      <section className="relative z-10 flex items-center justify-center min-h-screen">
        <div className="max-w-6xl mx-auto px-6 text-center">
          
          {/* SINGLE H1 - Main Heading */}
          <h1 className="font-poppins font-bold text-4xl md:text-5xl lg:text-6xl leading-tight text-body-dark mb-6 animate-fade-in-up">
            Engineering Excellence
            <br />
            in Every Drop
          </h1>

          {/* Subtitle */}
          <p className="font-inter text-lg md:text-xl text-muted-gray mb-12 max-w-2xl mx-auto animate-fade-in-up animation-delay-300">
            Premium water purification systems designed for modern homes and businesses
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 animate-fade-in-up animation-delay-600">
            <a
              href="#"
              className="bg-gradient-to-r from-cta-start to-cta-end text-white px-8 py-4 rounded-lg font-inter font-semibold text-lg shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-offset-2 flex items-center space-x-2"
              aria-label="Explore our water purification products"
            >
              <span>Explore Products</span>
              <span>→</span>
            </a>
            
            <a
              href="#"
              className="bg-white text-body-dark px-8 py-4 rounded-full font-inter font-semibold text-lg border-2 border-white/20 hover:bg-gray-50 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-offset-2 flex items-center space-x-2"
              aria-label="Get a quote for water purification system"
            >
              <Send className="w-5 h-5" />
              <span>Get Quote</span>
            </a>
          </div>

          {/* Scroll Indicator */}
          <div className="flex flex-col items-center animate-bounce">
            <svg 
              className="w-6 h-10 text-white/70 mb-2" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
            <span className="font-inter text-sm text-white/70">Scroll Down</span>
          </div>
        </div>
      </section>

      {/* Floating Contact Buttons */}
      <div className="fixed bottom-6 right-6 flex flex-col space-y-3 z-50">
        <a
          href="https://wa.me/918148653159"
          className="w-14 h-14 bg-whatsapp text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-green-300 focus:ring-offset-2"
          aria-label="Contact us on WhatsApp"
        >
          <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488z"/>
          </svg>
        </a>
        
        <a
          href="tel:+918148653159"
          className="w-14 h-14 bg-floating-call text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-offset-2"
          aria-label="Call us now"
        >
          <Phone className="w-6 h-6" />
        </a>
      </div>
    </main>







    {/* Metric Cards Section */}
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* 4 Metric Cards Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          
          {/* Card 1: Years Excellence */}
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center border border-gray-100 hover:shadow-xl hover:scale-105 transition-all duration-300 animate-fade-in-up animation-delay-200">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>
              </svg>
            </div>
            <div className="text-4xl font-bold text-gray-900 mb-2 animate-bounce">15+</div>
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">YEARS EXCELLENCE</h3>
          </div>

          {/* Card 2: Industrial Installations */}
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center border border-gray-100 hover:shadow-xl hover:scale-105 transition-all duration-300 animate-fade-in-up animation-delay-400">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                <path d="M9 11H7v6h2v-6zm4 0h-2v6h2v-6zm4 0h-2v6h2v-6z"/>
              </svg>
            </div>
            <div className="text-4xl font-bold text-gray-900 mb-2 animate-bounce">1200+</div>
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">INDUSTRIAL INSTALLATIONS</h3>
          </div>

          {/* Card 3: Happy Families */}
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center border border-gray-100 hover:shadow-xl hover:scale-105 transition-all duration-300 animate-fade-in-up animation-delay-600">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
              </svg>
            </div>
            <div className="text-4xl font-bold text-gray-900 mb-2 animate-bounce">7500+</div>
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">HAPPY FAMILIES</h3>
          </div>

          {/* Card 4: States Served */}
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center border border-gray-100 hover:shadow-xl hover:scale-105 transition-all duration-300 animate-fade-in-up animation-delay-800">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
            </div>
            <div className="text-4xl font-bold text-gray-900 mb-2 animate-bounce">30+</div>
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">STATES SERVED</h3>
          </div>
        </div>


      </div>
    </section>



    {/* Scroll to Top Button */}
    <button 
      onClick={() => window.scrollTo(0, 0)}
      className="fixed bottom-24 right-6 w-12 h-12 bg-gray-800 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 z-40"
      aria-label="Scroll to top of page"
      title="Scroll to top"
    >
      <span className="text-lg">↑</span>
    </button>
    </>
  );
}