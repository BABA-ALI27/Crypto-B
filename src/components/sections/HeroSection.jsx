import React from 'react';
import Button from '../common/Button';

const HeroSection = () => {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              The future of finance is here.
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Trade crypto and more on a platform you can trust. Explore, invest, and manage hundreds of cryptocurrencies with confidence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="primary" size="lg" className="px-8">
                Sign Up
              </Button>
              <Button variant="outline" size="lg" className="px-8">
                Explore Assets
              </Button>
            </div>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl p-12 flex items-center justify-center h-96">
            <div className="text-center">
              <div className="w-32 h-32 bg-blue-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-5xl">₿</span>
              </div>
              <p className="text-gray-600 text-lg font-medium">Crypto Portfolio</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;