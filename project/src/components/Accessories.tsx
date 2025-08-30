import React from 'react';
import { Heart, ShoppingCart, Star } from 'lucide-react';

const accessoryProducts = [
  {
    id: 1,
    name: 'Diamond Watch',
    price: '$12,500',
    originalPrice: null,
    image: 'https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg',
    category: 'Timepieces',
    rating: 5,
    isNew: true,
    isFavorite: false
  },
  {
    id: 2,
    name: 'Leather Handbag',
    price: '$3,800',
    originalPrice: '$4,200',
    image: 'https://images.pexels.com/photos/2783873/pexels-photo-2783873.jpeg',
    category: 'Bags',
    rating: 5,
    isNew: false,
    isFavorite: true
  },
  {
    id: 3,
    name: 'Silk Scarf',
    price: '$650',
    originalPrice: null,
    image: 'https://images.pexels.com/photos/1381556/pexels-photo-1381556.jpeg',
    category: 'Scarves',
    rating: 4,
    isNew: true,
    isFavorite: false
  },
  {
    id: 4,
    name: 'Designer Sunglasses',
    price: '$890',
    originalPrice: null,
    image: 'https://images.pexels.com/photos/1040424/pexels-photo-1040424.jpeg',
    category: 'Eyewear',
    rating: 5,
    isNew: false,
    isFavorite: true
  },
  {
    id: 5,
    name: 'Pearl Necklace',
    price: '$2,450',
    originalPrice: null,
    image: 'https://images.pexels.com/photos/1464625/pexels-photo-1464625.jpeg',
    category: 'Jewelry',
    rating: 5,
    isNew: true,
    isFavorite: false
  },
  {
    id: 6,
    name: 'Leather Belt',
    price: '$450',
    originalPrice: '$550',
    image: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg',
    category: 'Belts',
    rating: 4,
    isNew: false,
    isFavorite: true
  }
];

const Accessories: React.FC = () => {
  return (
    <div className="pt-20 min-h-screen bg-white">
      {/* Header */}
      <section className="py-16 px-4 bg-gradient-to-r from-amber-50 to-orange-50">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-playfair font-bold text-gray-900 mb-6">
            Luxury Accessories
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            The perfect finishing touches that transform an outfit into a statement. Discover our curated selection of premium accessories that embody sophistication and style.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="py-8 px-4 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-4">
          <button className="px-6 py-2 bg-black text-white font-semibold rounded-full hover:bg-gray-800 transition-colors duration-300">
            All Accessories
          </button>
          <button className="px-6 py-2 bg-gray-100 text-gray-700 font-semibold rounded-full hover:bg-gray-200 transition-colors duration-300">
            Bags
          </button>
          <button className="px-6 py-2 bg-gray-100 text-gray-700 font-semibold rounded-full hover:bg-gray-200 transition-colors duration-300">
            Jewelry
          </button>
          <button className="px-6 py-2 bg-gray-100 text-gray-700 font-semibold rounded-full hover:bg-gray-200 transition-colors duration-300">
            Timepieces
          </button>
          <button className="px-6 py-2 bg-gray-100 text-gray-700 font-semibold rounded-full hover:bg-gray-200 transition-colors duration-300">
            Eyewear
          </button>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {accessoryProducts.map((product) => (
              <div 
                key={product.id}
                className="group relative bg-white overflow-hidden hover:shadow-xl transition-all duration-300 rounded-lg"
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={product.image}
                    alt={product.name}
                    className="w-full h-96 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  
                  {/* Badges */}
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    {product.isNew && (
                      <span className="bg-black text-white px-3 py-1 text-xs font-semibold tracking-wide">NEW</span>
                    )}
                    {product.originalPrice && (
                      <span className="bg-red-500 text-white px-3 py-1 text-xs font-semibold tracking-wide">SALE</span>
                    )}
                  </div>

                  {/* Action buttons */}
                  <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className={`p-2 rounded-full backdrop-blur-sm border transition-colors duration-300 ${
                      product.isFavorite 
                        ? 'bg-red-500 text-white border-red-500' 
                        : 'bg-white/80 text-gray-700 border-white hover:bg-red-500 hover:text-white hover:border-red-500'
                    }`}>
                      <Heart size={16} fill={product.isFavorite ? 'white' : 'none'} />
                    </button>
                    <button className="p-2 rounded-full bg-white/80 backdrop-blur-sm text-gray-700 border border-white hover:bg-black hover:text-white transition-colors duration-300">
                      <ShoppingCart size={16} />
                    </button>
                  </div>

                  {/* Quick add overlay */}
                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 to-transparent transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <button className="w-full bg-white text-black py-2 px-4 font-semibold hover:bg-gray-100 transition-colors duration-300">
                      Quick Add to Cart
                    </button>
                  </div>
                </div>

                {/* Product info */}
                <div className="p-6">
                  <div className="text-sm text-gray-500 mb-2">{product.category}</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-gold-600 transition-colors duration-300">
                    {product.name}
                  </h3>
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        size={14} 
                        className={`${i < product.rating ? 'text-gold-400 fill-current' : 'text-gray-300'}`} 
                      />
                    ))}
                    <span className="text-sm text-gray-500 ml-2">({product.rating}.0)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold text-black">{product.price}</span>
                    {product.originalPrice && (
                      <span className="text-sm text-gray-500 line-through">{product.originalPrice}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Accessories Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-playfair font-bold text-gray-900 mb-4">
              Signature Pieces
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Exclusive accessories that define luxury and sophistication
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg"
                alt="Luxury timepiece"
                className="w-full rounded-lg shadow-lg"
              />
            </div>
            <div>
              <h3 className="text-3xl font-playfair font-bold text-gray-900 mb-6">
                Timeless Elegance
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Our timepiece collection represents the pinnacle of horological craftsmanship. Each watch is a masterpiece of precision engineering and artistic design, created by the world's most prestigious manufacturers.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                From classic dress watches to contemporary sports models, every piece in our collection is authenticated and comes with a lifetime guarantee of authenticity.
              </p>
              <button className="bg-black text-white px-8 py-3 font-semibold tracking-wide hover:bg-gray-800 transition-colors duration-300">
                EXPLORE TIMEPIECES
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Accessories;