import React from 'react';
import ServiceCard from './ServiceCard';

export default function ServicesGrid() {
  const services = [
    {
      title: "Complete Home Interiors",
      description: "Transform your entire home with our comprehensive interior design services.",
      price: "₹8-15 Lakhs",
      duration: "45-60 days",
      category: "home",
      icon: "🏠",
      popular: true,
      features: [
        "3D Design Visualization",
        "Complete Project Management", 
        "Premium Material Selection"
      ],
      moreCount: 2
    },
    {
      title: "Commercial Interior Design",
      description: "Enhance your business space with professional commercial interior designs.",
      price: "₹15-50 Lakhs", 
      duration: "30-90 days",
      category: "commercial",
      icon: "🏢",
      features: [
        "Office Space Planning",
        "Reception Area Design",
        "Meeting Room Setup"
      ],
      moreCount: 2
    },
    {
      title: "Kitchen Design",
      description: "Modern and functional kitchen designs tailored to your lifestyle.",
      price: "₹2-8 Lakhs",
      duration: "15-30 days", 
      category: "kitchen",
      icon: "🍳",
      features: [
        "Modular Kitchen Design",
        "Storage Optimization",
        "Appliance Integration"
      ],
      moreCount: 1
    },
    {
      title: "Bedroom Design",
      description: "Create your perfect sanctuary with our bedroom interior solutions.",
      price: "₹1-5 Lakhs",
      duration: "10-20 days",
      category: "bedroom", 
      icon: "🛏️",
      features: [
        "Custom Wardrobe Design",
        "Lighting Solutions",
        "Space Optimization"
      ],
      moreCount: 2
    }
  ];

  return (
    <section className="py-8 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}