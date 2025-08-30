import React from 'react';
import { Award, Shield, Users, Globe } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="pt-20 min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-20 px-4 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-playfair font-bold mb-6">
            About LUXURA
          </h1>
          <p className="text-xl max-w-3xl mx-auto opacity-90">
            For over three decades, we have been the definitive destination for authentic luxury fashion, 
            curating the world's finest pieces for discerning clientele who appreciate extraordinary quality.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-playfair font-bold text-gray-900 mb-8">
                Our Story
              </h2>
              <div className="space-y-6 text-lg leading-relaxed text-gray-700">
                <p>
                  Founded in 1990 by visionary curator Elena Marchetti, LUXURA began as a small boutique 
                  in the heart of Milan's fashion district. Elena's passion for authentic luxury and her 
                  keen eye for exceptional craftsmanship quickly established the boutique as a destination 
                  for fashion connoisseurs.
                </p>
                <p>
                  What started as a single location has evolved into a global luxury platform, yet we've 
                  never lost sight of our founding principles: authenticity, quality, and personalized service. 
                  Every piece in our collection is hand-selected by our team of expert curators who travel 
                  the world to discover the finest examples of luxury craftsmanship.
                </p>
                <p>
                  Today, LUXURA serves clients in over 50 countries, but we maintain the intimate, 
                  personalized approach that has been our hallmark for over three decades. Each client 
                  receives the same level of attention and expertise that Elena provided to her first customers.
                </p>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/1040424/pexels-photo-1040424.jpeg"
                alt="LUXURA founder"
                className="w-full rounded-lg shadow-xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-gold-400 text-black p-6 rounded-lg">
                <div className="text-2xl font-bold">30+</div>
                <div className="text-sm font-semibold">Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-playfair font-bold text-gray-900 mb-4">
              Our Values
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full mb-6 shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                <Shield className="w-8 h-8 text-gold-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Authenticity</h3>
              <p className="text-gray-600 leading-relaxed">
                Every item is rigorously authenticated by our team of experts using advanced verification techniques.
              </p>
            </div>

            <div className="text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full mb-6 shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                <Award className="w-8 h-8 text-gold-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Excellence</h3>
              <p className="text-gray-600 leading-relaxed">
                We maintain the highest standards in everything we do, from curation to customer service.
              </p>
            </div>

            <div className="text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full mb-6 shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                <Users className="w-8 h-8 text-gold-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Personal Service</h3>
              <p className="text-gray-600 leading-relaxed">
                Each client receives personalized attention from our dedicated team of luxury specialists.
              </p>
            </div>

            <div className="text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full mb-6 shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                <Globe className="w-8 h-8 text-gold-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Global Reach</h3>
              <p className="text-gray-600 leading-relaxed">
                Serving discerning clients worldwide while maintaining our boutique-level personal touch.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-playfair font-bold text-gray-900 mb-4">
              Our Expert Team
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Meet the passionate professionals who ensure every LUXURA experience exceeds expectations
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="relative mb-6">
                <img 
                  src=""
                  alt="Elena Marchetti"
                  className="w-48 h-48 rounded-full mx-auto object-cover shadow-lg group-hover:shadow-xl transition-shadow duration-300"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Elena Marchetti</h3>
              <p className="text-gold-600 font-semibold mb-3">Founder & Creative Director</p>
              <p className="text-gray-600 leading-relaxed">
                With over 30 years in luxury fashion, Elena's vision and expertise continue to guide LUXURA's curation philosophy.
              </p>
            </div>

            <div className="text-center group">
              <div className="relative mb-6">
                <img 
                  src=""
                  alt="Marcus Chen"
                  className="w-48 h-48 rounded-full mx-auto object-cover shadow-lg group-hover:shadow-xl transition-shadow duration-300"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Marcus Chen</h3>
              <p className="text-gold-600 font-semibold mb-3">Head of Authentication</p>
              <p className="text-gray-600 leading-relaxed">
                Marcus leads our authentication team with expertise in luxury goods verification and forensic analysis.
              </p>
            </div>

            <div className="text-center group">
              <div className="relative mb-6">
                <img 
                  src=""
                  alt="Isabella Rodriguez"
                  className="w-48 h-48 rounded-full mx-auto object-cover shadow-lg group-hover:shadow-xl transition-shadow duration-300"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Isabella Rodriguez</h3>
              <p className="text-gold-600 font-semibold mb-3">Client Relations Director</p>
              <p className="text-gray-600 leading-relaxed">
                Isabella ensures every client receives the personalized service and attention that defines the LUXURA experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 px-4 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-gold-400 mb-2">50,000+</div>
              <div className="text-gray-300">Satisfied Clients</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-gold-400 mb-2">100%</div>
              <div className="text-gray-300">Authenticity Guaranteed</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-gold-400 mb-2">50+</div>
              <div className="text-gray-300">Countries Served</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-gold-400 mb-2">30+</div>
              <div className="text-gray-300">Years of Excellence</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;