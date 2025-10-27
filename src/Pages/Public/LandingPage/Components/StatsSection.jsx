import React from 'react';
import Counter from './Counter';

const StatsSection = () => {
  const stats = [
    { value: 15, label: 'YEARS EXCELLENCE', suffix: '+' },
    { value: 1200, label: 'INDUSTRIAL INSTALLATIONS', suffix: '+' },
    { value: 7500, label: 'HAPPY FAMILIES', suffix: '+' },
    { value: 30, label: 'STATES SERVED', suffix: '+' }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-blue-600 to-teal-500">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center text-white">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col items-center">
              <h2 className="text-4xl md:text-5xl font-bold mb-2">
                <Counter endValue={stat.value} duration={2} suffix={stat.suffix} />
              </h2>
              <p className="text-sm md:text-base font-semibold tracking-wide opacity-90">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;