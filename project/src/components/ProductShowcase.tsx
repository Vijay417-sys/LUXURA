import React from 'react';
import { Heart, ShoppingCart } from 'lucide-react';

const products = [
  {
    id: 1,
    name: 'Silk Evening Dress',
    price: '$2,450',
    originalPrice: null,
    image: 'https://images.pexels.com/photos/1464625/pexels-photo-1464625.jpeg',
    isNew: true,
    isFavorite: false
  },
  {
    id: 2,
    name: 'Cashmere Coat',
    price: '$1,890',
    originalPrice: '$2,100',
    image: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg',
    isNew: false,
    isFavorite: true
  },
  {
    id: 3,
    name: 'Designer Handbag',
    price: '$3,200',
    originalPrice: null,
    image: 'https://images.pexels.com/photos/2783873/pexels-photo-2783873.jpeg',
    isNew: true,
    isFavorite: false
  },
  {
    id: 4,
    name: 'Luxury Watch',
    price: '$4,750',
    originalPrice: null,
    image: 'https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg',
    isNew: false,
    isFavorite: true
  }
];

const ProductShowcase: React.FC = () => {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-gray-900 mb-4">
            New Arrivals
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            The latest additions to our exclusive collection, featuring the finest materials and impeccable attention to detail
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div 
              key={product.id}
              className="group relative bg-white overflow-hidden hover:shadow-lg transition-all duration-300"
            >
              <div className="relative overflow-hidden">
                <img 
                  src={product.image}
                  alt={product.name}
                  className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-105"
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
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-gold-600 transition-colors duration-300">
                  {product.name}
                </h3>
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

        <div className="text-center mt-12">
          <button className="bg-black text-white px-8 py-3 font-semibold tracking-wide hover:bg-gray-800 transition-colors duration-300">
            VIEW ALL PRODUCTS
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;