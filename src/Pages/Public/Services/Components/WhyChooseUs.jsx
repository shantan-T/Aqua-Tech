import React from 'react';

export default function WhyChooseUs() {
  const benefits = [
    { title: "Expert Team", desc: "Skilled professionals with proven track record" },
    { title: "Quality Assurance", desc: "Rigorous testing and quality control processes" },
    { title: "Timely Delivery", desc: "On-time project completion guaranteed" },
    { title: "Ongoing Support", desc: "Continuous support and maintenance services" }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Why Choose Our Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-blue-600 text-2xl">✓</span>
              </div>
              <h3 className="text-lg font-semibold mb-3">{benefit.title}</h3>
              <p className="text-gray-600">{benefit.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}