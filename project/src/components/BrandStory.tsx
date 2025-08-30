import React from 'react';

const BrandStory: React.FC = () => {
  return (
    <section className="py-20 px-4 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-8">
              Our Legacy of Excellence
            </h2>
            <div className="space-y-6 text-lg leading-relaxed">
              <p className="text-gray-300">
                For over three decades, LUXURA has been synonymous with unparalleled craftsmanship and timeless elegance. 
                Founded on the principles of quality, authenticity, and artistic vision, we have cultivated relationships 
                with the world's most prestigious fashion houses.
              </p>
              <p className="text-gray-300">
                Each piece in our collection is carefully selected by our team of expert curators, ensuring that every 
                item meets our exacting standards for luxury and sophistication. We believe that true luxury lies not 
                just in the materials, but in the stories they tell and the emotions they evoke.
              </p>
              <p className="text-gray-300">
                From the atelier to your wardrobe, we maintain the highest standards of authenticity and quality, 
                providing our discerning clientele with pieces that transcend trends and define personal style.
              </p>
            </div>
            <div className="flex gap-8 mt-12">
              <div className="text-center">
                <div className="text-3xl font-bold text-gold-400 mb-2">30+</div>
                <div className="text-sm text-gray-400 uppercase tracking-wide">Years of Excellence</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-gold-400 mb-2">50K+</div>
                <div className="text-sm text-gray-400 uppercase tracking-wide">Satisfied Clients</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-gold-400 mb-2">100%</div>
                <div className="text-sm text-gray-400 uppercase tracking-wide">Authenticity Guaranteed</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="relative z-10">
              <img 
                src="https://images.pexels.com/photos/1040424/pexels-photo-1040424.jpeg"
                alt="Luxury craftsmanship"
                className="w-full rounded-lg shadow-2xl"
              />
            </div>
            <div className="absolute -inset-4 bg-gradient-to-r from-gold-400/20 to-gold-600/20 rounded-lg blur-lg -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandStory;