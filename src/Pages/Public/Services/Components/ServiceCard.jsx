import React from 'react';

export default function ServiceCard({ service }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative">
        <div className="h-48 bg-gray-200 flex items-center justify-center">
          <span className="text-4xl">{service.icon}</span>
        </div>
        {service.popular && (
          <span className="absolute top-3 right-3 bg-orange-500 text-white text-xs px-2 py-1 rounded">
            Popular
          </span>
        )}
        <div className="absolute bottom-3 right-3 bg-white rounded px-2 py-1 text-xs text-gray-600">
          {service.category}
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-2 text-gray-800">{service.title}</h3>
        <p className="text-gray-600 mb-4 text-sm">{service.description}</p>
        
        <div className="flex justify-between items-center mb-4">
          <div className="text-blue-600 font-bold text-lg">{service.price}</div>
          <div className="text-gray-500 text-sm">{service.duration}</div>
        </div>
        
        <div className="space-y-2 mb-6">
          {service.features.map((feature, index) => (
            <div key={index} className="flex items-center text-sm text-gray-600">
              <span className="text-green-500 mr-2">✓</span>
              {feature}
            </div>
          ))}
          {service.moreCount && (
            <div className="text-blue-600 text-sm">+{service.moreCount} more</div>
          )}
        </div>
        
        <div className="flex gap-3">
          <button className="flex-1 border border-blue-600 text-blue-600 py-2 px-4 rounded hover:bg-blue-50 transition-colors">
            View Details
          </button>
          <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition-colors">
            Get Quote
          </button>
        </div>
      </div>
    </div>
  );
}