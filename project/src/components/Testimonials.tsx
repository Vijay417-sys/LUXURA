import React from 'react';
import { Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Sophie Richardson',
    role: 'Fashion Director',
    image: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg',
    rating: 5,
    text: 'LUXURA has been my trusted source for authentic luxury pieces for years. Their curation is impeccable, and the authenticity guarantee gives me complete confidence in every purchase.'
  },
  {
    id: 2,
    name: 'Marcus Chen',
    role: 'Art Collector',
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg',
    rating: 5,
    text: 'The attention to detail and personal service at LUXURA is unmatched. They understand luxury beyond just brands – they understand the artistry and craftsmanship that makes each piece special.'
  },
  {
    id: 3,
    name: 'Isabella Martinez',
    role: 'Style Consultant',
    image: 'https://images.pexels.com/photos/3201694/pexels-photo-3201694.jpeg',
    rating: 5,
    text: 'As someone who works in fashion, authenticity is everything. LUXURA\'s expertise and guarantee have made them my go-to for both personal purchases and client recommendations.'
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-gray-900 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Trusted by discerning clients worldwide who value authenticity, quality, and exceptional service
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div 
              key={testimonial.id}
              className="bg-white rounded-lg p-8 shadow-sm hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-gold-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </p>
              <div className="flex items-center">
                <img 
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center gap-2 text-gray-600">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-gold-400 fill-current" />
              ))}
            </div>
            <span className="font-semibold">4.9/5</span>
            <span>Based on 2,847+ reviews</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;