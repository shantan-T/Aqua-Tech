import React from 'react';

export default function PricingSection() {
  const plans = [
    { name: "Basic", price: "$99", features: ["Basic Support", "1 Project", "Email Support"] },
    { name: "Pro", price: "$299", features: ["Priority Support", "5 Projects", "Phone Support"] },
    { name: "Enterprise", price: "$599", features: ["24/7 Support", "Unlimited Projects", "Dedicated Manager"] }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Pricing Plans</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div key={index} className="bg-white p-8 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold mb-4">{plan.name}</h3>
              <div className="text-3xl font-bold text-blue-600 mb-6">{plan.price}<span className="text-sm text-gray-600">/month</span></div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="text-gray-600">✓ {feature}</li>
                ))}
              </ul>
              <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors">
                Choose Plan
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}