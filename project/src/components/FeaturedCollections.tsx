import React from 'react';

const collections = [
  {
    id: 1,
    title: 'Summer Essentials',
    description: 'Curated pieces for the sophisticated season',
    image: 'https://images.pexels.com/photos/1381556/pexels-photo-1381556.jpeg',
    count: '24 pieces'
  },
  {
    id: 2,
    title: 'Evening Wear',
    description: 'Elegant attire for special occasions',
    image: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg',
    count: '18 pieces'
  },
  {
    id: 3,
    title: 'Casual Luxury',
    description: 'Refined comfort for everyday wear',
    image: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg',
    count: '32 pieces'
  }
];

const FeaturedCollections: React.FC = () => {
  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-gray-900 mb-4">
            Featured Collections
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Handpicked selections that embody our commitment to exceptional craftsmanship and timeless design
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {collections.map((collection) => (
            <div 
              key={collection.id}
              className="group relative overflow-hidden bg-white rounded-lg shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
            >
              <div className="relative h-80 overflow-hidden">
                <img 
                  src={collection.image}
                  alt={collection.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300"></div>
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium text-gray-800">
                  {collection.count}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-gold-600 transition-colors duration-300">
                  {collection.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {collection.description}
                </p>
                <button className="text-black font-semibold hover:text-gold-600 transition-colors duration-300 flex items-center">
                  View Collection
                  <span className="ml-2 transform group-hover:translate-x-1 transition-transform duration-300">→</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCollections;