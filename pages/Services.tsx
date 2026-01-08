
import React from 'react';
import { Service } from '../types';

const Services: React.FC = () => {
  const services: Service[] = [
    {
      id: 1,
      title: 'Strategic Consulting',
      description: 'Business analysis, market research, and long-term planning to ensure your business remains competitive and profitable.',
      icon: 'fa-solid fa-compass',
    },
    {
      id: 2,
      title: 'Digital Marketing',
      description: 'Comprehensive SEO, SEM, and social media strategies designed to increase your online presence and drive lead generation.',
      icon: 'fa-solid fa-bullhorn',
    },
    {
      id: 3,
      title: 'Cloud Solutions',
      description: 'Secure, scalable cloud infrastructure design and migration services to improve collaboration and reduce IT costs.',
      icon: 'fa-solid fa-cloud',
    },
    {
      id: 4,
      title: 'Product Development',
      description: 'From concept to launch, we help you build user-centric digital products that solve real-world problems.',
      icon: 'fa-solid fa-code',
    },
    {
      id: 5,
      title: 'Data Analytics',
      description: 'Turning raw data into actionable insights through advanced visualization and predictive modeling techniques.',
      icon: 'fa-solid fa-chart-pie',
    },
    {
      id: 6,
      title: 'Change Management',
      description: 'Guidance and tools to manage organizational transitions effectively while minimizing disruption and maximizing buy-in.',
      icon: 'fa-solid fa-shuffle',
    },
  ];

  return (
    <div className="animate-in fade-in duration-500">
      <section className="bg-blue-600 py-20 text-white text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold sm:text-5xl">Our Expertise</h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-blue-100">
            Tailored solutions designed to help you thrive in an ever-changing landscape.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {services.map((service) => (
              <div
                key={service.id}
                className="group p-8 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="w-14 h-14 bg-blue-50 text-blue-600 flex items-center justify-center rounded-xl mb-6 text-2xl group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <i className={service.icon}></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {service.description}
                </p>
                <a href="#" className="text-blue-600 font-semibold inline-flex items-center hover:text-blue-700">
                  Learn more <i className="fa-solid fa-arrow-right ml-2 text-sm"></i>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Client Quote */}
      <section className="bg-gray-900 py-24 text-white">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <i className="fa-solid fa-quote-left text-5xl text-blue-500 mb-8 opacity-50"></i>
          <p className="text-2xl md:text-3xl font-medium leading-relaxed mb-10 italic">
            "Modern Business Solutions didn't just give us a strategy; they walked with us every step of the implementation. Our efficiency has increased by 40% in just six months."
          </p>
          <div className="flex flex-col items-center">
            <img src="https://picsum.photos/100/100?random=3" alt="Client" className="w-16 h-16 rounded-full mb-4 border-2 border-blue-500" />
            <h4 className="font-bold text-lg">Sarah Jenkins</h4>
            <p className="text-gray-400">CEO, TechFrontiers Inc.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
