import React from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Container from '../components/common/Container';
import LearnCard from '../components/common/LearnCard';
const Learn = () => {
  const articles = [
    {
      title: 'What is Cryptocurrency?',
      description: 'Learn the fundamentals of cryptocurrency and how blockchain technology powers the digital economy.',
      category: 'Basics',
      readTime: 5,
      difficulty: 'beginner',
      image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400&h=250&fit=crop',
      link: '/learn/crypto-basics',
    },
    {
      title: 'How to Buy Bitcoin',
      description: 'Step-by-step guide to purchasing your first Bitcoin safely and securely on Coinbase.',
      category: 'Trading',
      readTime: 8,
      difficulty: 'beginner',
      image: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=400&h=250&fit=crop',
      link: '/learn/buy-bitcoin',
    },
    {
      title: 'Understanding Blockchain',
      description: 'Explore the revolutionary technology behind cryptocurrencies and its real-world applications.',
      category: 'Technology',
      readTime: 12,
      difficulty: 'intermediate',
      image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=400&h=250&fit=crop',
      link: '/learn/blockchain',
      featured: true,
    },
    {
      title: 'Crypto Security Best Practices',
      description: 'Keep your digital assets safe with essential security tips and best practices.',
      category: 'Security',
      readTime: 10,
      difficulty: 'intermediate',
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=250&fit=crop',
      link: '/learn/security',
    },
    {
      title: 'Dollar-Cost Averaging Strategy',
      description: 'Learn how to reduce volatility risk by investing fixed amounts regularly.',
      category: 'Strategy',
      readTime: 7,
      difficulty: 'intermediate',
      image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&h=250&fit=crop',
      link: '/learn/dca-strategy',
    },
    {
      title: 'DeFi Explained',
      description: 'Understanding decentralized finance and how it differs from traditional banking.',
      category: 'DeFi',
      readTime: 15,
      difficulty: 'advanced',
      image: 'https://images.unsplash.com/photo-1639762681057-4085b8a1c77c?w=400&h=250&fit=crop',
      link: '/learn/defi',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-12">
        <Container>
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Learn About Crypto
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Educational resources to help you understand cryptocurrency and blockchain technology.
              From beginner basics to advanced concepts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {articles.map((article, index) => (
              <LearnCard key={index} {...article} />
            ))}
          </div>

          {/* Newsletter Signup */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Stay Updated
            </h3>
            <p className="text-gray-600 mb-6 max-w-md mx-auto">
              Get weekly crypto insights and market analysis delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
              <button className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </Container>
      </main>
      <Footer />
    </div>
  );
};

export default Learn;