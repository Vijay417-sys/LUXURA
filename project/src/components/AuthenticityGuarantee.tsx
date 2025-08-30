import React from 'react';
import { Shield, Award, Truck, RefreshCw } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Authenticity Guaranteed',
    description: 'Every item is verified by our team of expert authenticators using advanced techniques and decades of experience.'
  },
  {
    icon: Award,
    title: 'Certified Quality',
    description: 'All products come with certificates of authenticity and detailed provenance documentation.'
  },
  {
    icon: Truck,
    title: 'Secure Delivery',
    description: 'Complimentary white-glove delivery service with full insurance coverage and signature confirmation.'
  },
  {
    icon: RefreshCw,
    title: 'Lifetime Support',
    description: 'Comprehensive after-sale support including maintenance services and authenticity re-verification.'
  }
];

const AuthenticityGuarantee: React.FC = () => {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-gray-900 mb-4">
            The LUXURA Promise
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Our commitment to excellence extends beyond the products we offer. Experience unparalleled service 
            and complete peace of mind with every purchase.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="text-center group hover:bg-gray-50 p-6 rounded-lg transition-colors duration-300"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-6 group-hover:bg-gold-100 transition-colors duration-300">
                <feature.icon className="w-8 h-8 text-gray-700 group-hover:text-gold-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gray-50 rounded-2xl p-8 md:p-12">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-playfair font-bold text-gray-900 mb-6">
                Authenticity You Can Trust
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Our rigorous authentication process combines traditional expertise with cutting-edge technology. 
                Each item undergoes comprehensive verification by certified specialists who examine every detail, 
                from materials and construction to hardware and serial numbers.
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <Shield className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">100% Authenticity Guarantee</div>
                  <div className="text-sm text-gray-600">Money-back guarantee if authenticity is ever questioned</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/5650026/pexels-photo-5650026.jpeg"
                alt="Authentication process"
                className="w-full rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AuthenticityGuarantee;