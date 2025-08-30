import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FeaturedCollections from './components/FeaturedCollections';
import ProductShowcase from './components/ProductShowcase';
import BrandStory from './components/BrandStory';
import AuthenticityGuarantee from './components/AuthenticityGuarantee';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import Collections from './components/Collections';
import Women from './components/Women';
import Men from './components/Men';
import Accessories from './components/Accessories';
import About from './components/About';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'collections':
        return <Collections />;
      case 'women':
        return <Women />;
      case 'men':
        return <Men />;
      case 'accessories':
        return <Accessories />;
      case 'about':
        return <About />;
      default:
        return (
          <>
            <Hero />
            <FeaturedCollections />
            <ProductShowcase />
            <BrandStory />
            <AuthenticityGuarantee />
            <Testimonials />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main>
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}

export default App;