import React from 'react';
import { ArrowRight, Filter } from 'lucide-react';

const collections = [
  {
    id: 1,
    title: 'Spring/Summer 2024',
    subtitle: 'Fresh Elegance',
    description: 'Light fabrics meet sophisticated cuts in our latest seasonal collection',
    image: 'https://images.pexels.com/photos/1381556/pexels-photo-1381556.jpeg',
    itemCount: 45,
    featured: true
  },
  {
    id: 2,
    title: 'Timeless Classics',
    subtitle: 'Forever Elegant',
    description: 'Iconic pieces that transcend seasons and trends',
    image: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg',
    itemCount: 32,
    featured: false
  },
  {
    id: 3,
    title: 'Evening Glamour',
    subtitle: 'Red Carpet Ready',
    description: 'Stunning pieces for your most important moments',
    image: 'https://images.pexels.com/photos/1464625/pexels-photo-1464625.jpeg',
    itemCount: 28,
    featured: true
  },
  {
    id: 4,
    title: 'Business Elite',
    subtitle: 'Power Dressing',
    description: 'Professional attire that commands respect',
    image: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg',
    itemCount: 38,
    featured: false
  },
  {
    id: 5,
    title: 'Weekend Luxury',
    subtitle: 'Casual Sophistication',
    description: 'Relaxed elegance for your leisure time',
    image: 'https://images.pexels.com/photos/1040424/pexels-photo-1040424.jpeg',
    itemCount: 25,
    featured: false
  },
  {
    id: 6,
    title: 'Exclusive Limited',
    subtitle: 'Rare Finds',
    description: 'Limited edition pieces for the discerning collector',
    image: 'https://images.pexels.com/photos/2783873/pexels-photo-2783873.jpeg',
    itemCount: 12,
    featured: true
  }
];

const Collections: React.FC = () => {
  return (
    <div className="pt-20 min-h-screen bg-white">
      {/* Header */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-playfair font-bold text-gray-900 mb-6">
            Our Collections
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Curated selections that represent the pinnacle of luxury fashion, each collection tells a unique story of craftsmanship and elegance
          </p>
          <div className="flex justify-center">
            <button className="flex items-center gap-2 bg-black text-white px-6 py-3 font-semibold hover:bg-gray-800 transition-colors duration-300">
              <Filter size={18} />
              Filter Collections
            </button>
          </div>
        </div>
      </section>

      {/* Collections Grid */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {collections.map((collection) => (
              <div 
                key={collection.id}
                className={`group relative overflow-hidden bg-white rounded-lg shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 ${
                  collection.featured ? 'lg:col-span-2' : ''
                }`}
              >
                <div className={`relative overflow-hidden ${collection.featured ? 'h-96' : 'h-80'}`}>
                  <img 
                    src={collection.image}
                    alt={collection.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                  
                  {collection.featured && (
                    <div className="absolute top-4 left-4 bg-gold-400 text-black px-3 py-1 text-xs font-bold tracking-wide">
                      FEATURED
                    </div>
                  )}
                  
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium text-gray-800">
                    {collection.itemCount} pieces
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <div className="text-sm text-gold-400 font-semibold mb-2 tracking-wide">
                      {collection.subtitle}
                    </div>
                    <h3 className="text-2xl font-playfair font-bold mb-3">
                      {collection.title}
                    </h3>
                    <p className="text-gray-200 mb-4 leading-relaxed">
                      {collection.description}
                    </p>
                    <button className="flex items-center gap-2 text-white font-semibold hover:text-gold-400 transition-colors duration-300 group">
                      Explore Collection
                      <ArrowRight size={18} className="transform group-hover:translate-x-1 transition-transform duration-300" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Collections;