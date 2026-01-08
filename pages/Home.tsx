
import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-500">
      {/* Hero Section */}
      <section className="relative bg-white pt-16 pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-center">
            <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left">
              <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
                <span className="block xl:inline">Drive Your Business</span>{' '}
                <span className="block text-blue-600 xl:inline">Forward with Ease</span>
              </h1>
              <p className="mt-3 text-base text-gray-500 sm:mt-5 sm:text-xl lg:text-lg xl:text-xl leading-relaxed">
                Strategic consulting and implementation to help your company scale. We combine data-driven insights with creative problem-solving to deliver measurable results.
              </p>
              <div className="mt-10 sm:flex sm:justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
                <Link
                  to="/services"
                  className="flex items-center justify-center px-8 py-3 border border-transparent text-base font-semibold rounded-md text-white bg-blue-600 hover:bg-blue-700 md:py-4 md:text-lg md:px-10 shadow-lg"
                >
                  Our Services
                </Link>
                <Link
                  to="/contact"
                  className="flex items-center justify-center px-8 py-3 border border-gray-300 text-base font-semibold rounded-md text-gray-700 bg-gray-50 hover:bg-gray-100 md:py-4 md:text-lg md:px-10"
                >
                  Get a Quote
                </Link>
              </div>
            </div>
            <div className="mt-12 relative sm:max-w-lg sm:mx-auto lg:mt-0 lg:max-w-none lg:mx-0 lg:col-span-6 lg:flex lg:items-center">
              <div className="relative mx-auto w-full rounded-2xl shadow-2xl overflow-hidden">
                <img
                  className="w-full h-full object-cover"
                  src="https://picsum.photos/800/600?random=1"
                  alt="Modern Office"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-blue-600 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-3xl font-bold text-white">500+</p>
              <p className="text-blue-100 text-sm">Clients Served</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">98%</p>
              <p className="text-blue-100 text-sm">Satisfaction Rate</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">15+</p>
              <p className="text-blue-100 text-sm">Years Experience</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">24/7</p>
              <p className="text-blue-100 text-sm">Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Service Preview */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">Why Choose Us?</h2>
            <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
              We provide comprehensive business solutions tailored to your unique needs.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 flex items-center justify-center rounded-lg mb-6 text-xl">
                <i className="fa-solid fa-chart-line"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Strategic Planning</h3>
              <p className="text-gray-600 leading-relaxed">
                Expert guidance to navigate complex market dynamics and reach your long-term goals.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 flex items-center justify-center rounded-lg mb-6 text-xl">
                <i className="fa-solid fa-laptop-code"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Digital Innovation</h3>
              <p className="text-gray-600 leading-relaxed">
                Harnessing the power of technology to optimize workflows and enhance customer experience.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 flex items-center justify-center rounded-lg mb-6 text-xl">
                <i className="fa-solid fa-users"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Team Empowerment</h3>
              <p className="text-gray-600 leading-relaxed">
                Training and tools to ensure your most valuable asset—your people—can perform at their best.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-blue-600 rounded-2xl p-8 md:p-16 shadow-xl text-white">
            <h2 className="text-3xl font-bold mb-4">Ready to transform your business?</h2>
            <p className="text-blue-100 mb-8 text-lg">
              Contact us today for a free consultation and let's discuss your next project.
            </p>
            <Link
              to="/contact"
              className="inline-block bg-white text-blue-600 font-bold px-8 py-4 rounded-full hover:bg-gray-100 transition-colors"
            >
              Contact Us Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
