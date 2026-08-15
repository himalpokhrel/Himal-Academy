import Button from '../common/Button';
import ImageWithFallback from '../common/ImageWithFallback';
import * as Icons from 'lucide-react';
import { facilities } from '@/data/facilitiesData';

export default function FacilitiesPreview() {
  // Show first 6 facilities
  const previewFacilities = facilities.slice(0, 6);

  return (
    <section className="py-16 md:py-20 lg:py-24 bg-[#F7FAF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-sm font-semibold text-[#006B2D] uppercase tracking-wider">
            Our Campus
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-3 mb-4">
            World-Class <span className="text-[#006B2D]">Facilities</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Modern infrastructure and resources designed to support comprehensive learning and development.
          </p>
        </div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {previewFacilities.map((facility, index) => {
            const Icon = Icons[facility.icon] || Icons.Building;
            
            return (
              <div 
                key={facility.id}
                className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <ImageWithFallback
                    src={facility.image}
                    alt={facility.title}
                    width={400}
                    height={250}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                  
                  {/* Icon Badge */}
                  <div className="absolute top-4 left-4 w-12 h-12 bg-[#006B2D] rounded-lg flex items-center justify-center shadow-lg">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-[#006B2D] transition-colors">
                    {facility.title}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-2 mb-4">
                    {facility.description}
                  </p>

                  {/* Features List */}
                  <ul className="space-y-1">
                    {facility.features.slice(0, 2).map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-gray-500">
                        <span className="w-1.5 h-1.5 bg-[#FFD500] rounded-full"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button href="/facilities" variant="primary" showArrow>
            Explore All Facilities
          </Button>
        </div>
      </div>
    </section>
  );
}
