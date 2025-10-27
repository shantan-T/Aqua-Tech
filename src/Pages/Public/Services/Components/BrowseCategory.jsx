import React from 'react';

export default function BrowseCategory() {
  const categories = [
    { name: "All Services", active: true },
    { name: "Home Systems" },
    { name: "Industrial Solutions" },
    { name: "Commercial Units" },
    { name: "Maintenance" },
    { name: "Installation" }
  ];

  return (
    <section className="py-8 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h3 className="text-lg font-semibold mb-4 text-gray-800">Browse by Category</h3>
        <p className="text-gray-600 mb-6">Filter services by category to find exactly what you need</p>
        <div className="flex flex-wrap gap-3">
          {categories.map((category, index) => (
            <button 
              key={index} 
              className={`px-4 py-2 rounded-full border transition-colors ${
                category.active 
                  ? 'bg-blue-600 text-white border-blue-600' 
                  : 'bg-gray-50 text-gray-700 border-gray-300 hover:bg-gray-100'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}