
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <section className="bg-gray-50 py-20 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 text-center sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">Our Story</h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
            Learn about who we are, what drives us, and why we do what we do.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Built on Trust and Innovation</h2>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                Founded in 2008, Modern Business Solutions started with a simple vision: to bridge the gap between complex technology and practical business needs. What began as a three-person consultancy has grown into a global team of specialists dedicated to excellence.
              </p>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                We believe that every business, regardless of size, deserves access to world-class strategy and technology. That's why we customize every solution to fit the specific goals and culture of our partners.
              </p>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="flex-shrink-0 h-6 w-6 text-blue-600">
                    <i className="fa-solid fa-check-circle"></i>
                  </div>
                  <p className="ml-3 text-gray-700 font-medium text-lg">Integrity in every interaction</p>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 h-6 w-6 text-blue-600">
                    <i className="fa-solid fa-check-circle"></i>
                  </div>
                  <p className="ml-3 text-gray-700 font-medium text-lg">Passion for client success</p>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 h-6 w-6 text-blue-600">
                    <i className="fa-solid fa-check-circle"></i>
                  </div>
                  <p className="ml-3 text-gray-700 font-medium text-lg">Continuous learning and growth</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://picsum.photos/600/700?random=2"
                alt="Our Team"
                className="rounded-2xl shadow-xl z-10 relative"
              />
              <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-blue-100 rounded-full -z-0"></div>
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-gray-100 rounded-full -z-0"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Our Core Values</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl text-center shadow-sm">
              <h3 className="text-xl font-bold mb-4">Transparency</h3>
              <p className="text-gray-600">Clear communication and honest feedback at every step of the process.</p>
            </div>
            <div className="bg-white p-8 rounded-xl text-center shadow-sm">
              <h3 className="text-xl font-bold mb-4">Agility</h3>
              <p className="text-gray-600">Quickly adapting to change and seizing new opportunities as they arise.</p>
            </div>
            <div className="bg-white p-8 rounded-xl text-center shadow-sm">
              <h3 className="text-xl font-bold mb-4">Excellence</h3>
              <p className="text-gray-600">Relentless pursuit of the highest standards in everything we deliver.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
