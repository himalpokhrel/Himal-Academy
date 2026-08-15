import Button from '@/components/common/Button';
import ImageWithFallback from '@/components/common/ImageWithFallback';
import * as Icons from 'lucide-react';
import { schoolInfo } from '@/data/schoolData';
import { facilities, transportation } from '@/data/facilitiesData';

export const metadata = {
  title: `Facilities - ${schoolInfo.name}`,
  description: 'Modern facilities and infrastructure supporting comprehensive learning at Himal Academy',
};

export default function FacilitiesPage() {
  return (
    <main>
      {/* Page Header */}
      <section className="relative bg-gradient-to-br from-[#006B2D] to-[#004D20] py-20 md:py-28">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#FFD500] rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FFD500] rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-[#FFD500]/20 backdrop-blur-sm text-[#FFD500] px-4 py-2 rounded-full mb-6">
            <span className="text-sm font-semibold uppercase tracking-wider">
              Our Campus
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            World-Class <span className="text-[#FFD500]">Facilities</span>
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Modern infrastructure designed to support comprehensive learning and development
          </p>
        </div>
      </section>

      {/* Facilities Grid */}
      <section className="py-16 md:py-20 lg:py-24 bg-[#F7FAF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {facilities.map((facility, index) => {
              const Icon = Icons[facility.icon] || Icons.Building;
              const isLarge = index % 3 === 0;
              
              return (
                <div 
                  key={facility.id}
                  className={`group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden ${
                    isLarge ? 'md:col-span-2' : ''
                  }`}
                >
                  <div className={`grid ${isLarge ? 'md:grid-cols-2' : 'grid-cols-1'} gap-0`}>
                    {/* Image */}
                    <div className={`relative overflow-hidden ${isLarge ? 'h-full' : 'h-64'}`}>
                      <ImageWithFallback
                        src={facility.image}
                        alt={facility.title}
                        width={600}
                        height={400}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      
                      {/* Icon Badge */}
                      <div className="absolute top-6 left-6 w-14 h-14 bg-[#006B2D] rounded-xl flex items-center justify-center shadow-lg">
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-8">
                      <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-[#006B2D] transition-colors">
                        {facility.title}
                      </h3>
                      <p className="text-gray-600 mb-6 leading-relaxed">
                        {facility.description}
                      </p>

                      {/* Features */}
                      <ul className="space-y-2">
                        {facility.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <Icons.CheckCircle className="w-5 h-5 text-[#006B2D] flex-shrink-0 mt-0.5" />
                            <span className="text-gray-700 text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Transportation Section */}
      <section className="py-16 md:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left - Content */}
            <div>
              <div className="inline-flex items-center gap-2 mb-4">
                <span className="w-12 h-1 bg-[#FFD500] rounded"></span>
                <span className="text-sm font-semibold text-[#006B2D] uppercase tracking-wider">
                  Student Transportation
                </span>
              </div>

              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                {transportation.title}
              </h2>
              
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                {transportation.description}
              </p>

              {/* Features */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {transportation.features.map((feature, index) => {
                  const Icon = Icons[feature.icon] || Icons.Circle;
                  return (
                    <div 
                      key={index}
                      className="flex items-start gap-3 p-4 bg-[#F7FAF8] rounded-xl"
                    >
                      <div className="flex-shrink-0">
                        <Icon className="w-6 h-6 text-[#006B2D]" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-1">{feature.title}</h4>
                        <p className="text-sm text-gray-600">{feature.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <p className="text-sm text-gray-600 mb-6">
                {transportation.note}
              </p>

              {/* App CTA */}
              <div className="bg-gradient-to-br from-[#006B2D] to-[#004D20] rounded-xl p-6 text-white">
                <div className="flex items-start gap-4">
                  <Icons.Smartphone className="w-12 h-12 text-[#FFD500] flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-xl mb-2">{transportation.appInfo.title}</h4>
                    <p className="text-white/90 mb-4 text-sm">
                      {transportation.appInfo.description}
                    </p>
                    <Button 
                      href={transportation.appInfo.playStoreUrl}
                      variant="accent"
                      external
                      icon="Download"
                      className="inline-flex"
                    >
                      Download School App
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Image/Visual */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src={transportation.image}
                  alt="School Transportation"
                  width={600}
                  height={700}
                  className="w-full h-[500px] object-cover"
                />
              </div>

              {/* Floating Card */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-6 max-w-xs">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-[#FFD500] rounded-full flex items-center justify-center">
                    <Icons.Bus className="w-8 h-8 text-[#006B2D]" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Transportation</p>
                    <p className="font-bold text-gray-900">Safe & Reliable</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Our Facilities Matter */}
      <section className="py-16 md:py-20 bg-[#F7FAF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Our <span className="text-[#006B2D]">Facilities</span> Matter
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Quality infrastructure that supports learning, safety, and growth
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: 'Lightbulb',
                title: 'Enhanced Learning',
                description: 'Modern facilities create an environment conducive to effective learning and skill development'
              },
              {
                icon: 'Shield',
                title: 'Safety & Security',
                description: 'Well-maintained infrastructure ensures the safety and well-being of all students'
              },
              {
                icon: 'Users',
                title: 'Holistic Development',
                description: 'Diverse facilities support academic, physical, and creative growth'
              }
            ].map((benefit, index) => {
              const Icon = Icons[benefit.icon] || Icons.Circle;
              return (
                <div 
                  key={index}
                  className="bg-white rounded-xl p-8 text-center hover:shadow-lg transition-shadow"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-[#006B2D] to-[#004D20] rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-[#006B2D] to-[#004D20]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Experience Our Campus
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Schedule a visit to see our facilities and learn more about what Himal Academy offers
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/contact" variant="accent" showArrow>
              Schedule a Campus Visit
            </Button>
            <Button href="/admissions" variant="secondary">
              Admission Information
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
