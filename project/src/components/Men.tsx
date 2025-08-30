import React from 'react';
import { Heart, ShoppingCart, Star } from 'lucide-react';

const menProducts = [
  {
    id: 1,
    name: 'Tailored Suit',
    price: '$4,850',
    originalPrice: null,
    image: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg',
    category: 'Formal Wear',
    rating: 5,
    isNew: true,
    isFavorite: false
  },
  {
    id: 2,
    name: 'Cashmere Overcoat',
    price: '$3,200',
    originalPrice: '$3,800',
    image: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg',
    category: 'Outerwear',
    rating: 5,
    isNew: false,
    isFavorite: true
  },
  {
    id: 3,
    name: 'Luxury Watch',
    price: '$8,750',
    originalPrice: null,
    image: 'https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg',
    category: 'Accessories',
    rating: 5,
    isNew: true,
    isFavorite: false
  },
  {
    id: 4,
    name: 'Leather Briefcase',
    price: '$2,450',
    originalPrice: null,
    image: 'https://images.pexels.com/photos/2783873/pexels-photo-2783873.jpeg',
    category: 'Accessories',
    rating: 4,
    isNew: false,
    isFavorite: true
  },
  {
    id: 5,
    name: 'Silk Tie Collection',
    price: '$450',
    originalPrice: null,
    image: 'https://images.pexels.com/photos/1381556/pexels-photo-1381556.jpeg',
    category: 'Accessories',
    rating: 5,
    isNew: true,
    isFavorite: false
  },
  {
    id: 6,
    name: 'Premium Dress Shirt',
    price: '$890',
    originalPrice: '$1,100',
    image: 'https://images.pexels.com/photos/1040424/pexels-photo-1040424.jpeg',
    category: 'Formal Wear',
    rating: 5,
    isNew: false,
    isFavorite: true
  }
];

const Men: React.FC = () => {
  return (
    <div className="pt-20 min-h-screen bg-white">
      {/* Header with Video Background */}
      <section className="relative py-24 px-4 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <video 
            autoPlay 
            muted 
            loop 
            playsInline
            className="w-full h-full object-cover"
          >
            <source src="https://player.vimeo.com/external/434045526.sd.mp4?s=c27eecc69a27dbc4ff2b87d38afc35f1a9e7c02d&profile_id=139&oauth2_token_id=57447761" type="video/mp4" />
            <img 
              src="https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg" 
              alt="Men's Fashion" 
              className="w-full h-full object-cover"
            />
          </video>
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto text-center text-white">
          <h1 className="text-5xl md:text-6xl font-playfair font-bold mb-6">
            Men's Collection
          </h1>
          <p className="text-xl max-w-3xl mx-auto opacity-90">
            Sophisticated menswear that embodies power, elegance, and timeless style. From boardroom to black-tie events, discover pieces that define modern masculinity.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="py-8 px-4 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-4">
          <button className="px-6 py-2 bg-black text-white font-semibold rounded-full hover:bg-gray-800 transition-colors duration-300">
            All Items
          </button>
          <button className="px-6 py-2 bg-gray-100 text-gray-700 font-semibold rounded-full hover:bg-gray-200 transition-colors duration-300">
            Formal Wear
          </button>
          <button className="px-6 py-2 bg-gray-100 text-gray-700 font-semibold rounded-full hover:bg-gray-200 transition-colors duration-300">
            Outerwear
          </button>
          <button className="px-6 py-2 bg-gray-100 text-gray-700 font-semibold rounded-full hover:bg-gray-200 transition-colors duration-300">
            Accessories
          </button>
          <button className="px-6 py-2 bg-gray-100 text-gray-700 font-semibold rounded-full hover:bg-gray-200 transition-colors duration-300">
            Casual Luxury
          </button>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {menProducts.map((product) => (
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
    </div>
  );
};

export default Men;