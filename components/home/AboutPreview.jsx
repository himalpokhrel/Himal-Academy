import Button from '../common/Button';
import ImageWithFallback from '../common/ImageWithFallback';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { schoolInfo, schoolImages } from '@/data/schoolData';

export default function AboutPreview() {
  const features = [
    "Quality education from ECD to +2 level",
    "Residential and day-school facilities",
    "Experienced and dedicated faculty",
    "Focus on character development",
    "Modern learning environment",
    "Comprehensive extracurricular programs"
  ];

  return (
    <section className="py-16 md:py-20 lg:py-24 bg-[#F7FAF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-12 h-1 bg-[#FFD500] rounded"></span>
              <span className="text-sm font-semibold text-[#006B2D] uppercase tracking-wider">
                About Us
              </span>
            </div>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              About <span className="text-[#006B2D]">Himal Academy</span>
            </h2>
            
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              {schoolInfo.description.full}
            </p>

            <div className="space-y-3 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-[#006B2D] flex-shrink-0 mt-1" />
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>

            <Button href="/about" variant="primary" showArrow>
              Learn More About Us
            </Button>
          </div>

          {/* Right Images */}
          <div className="order-1 lg:order-2 relative">
            {/* Main Image */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src={schoolImages.campus}
                alt="Himal Academy Campus"
                width={600}
                height={700}
                className="w-full h-[400px] md:h-[500px] object-cover"
              />
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-6 max-w-xs">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-[#006B2D] rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">{schoolInfo.established.split(' ')[0]}</span>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Established</p>
                  <p className="font-bold text-gray-900">{schoolInfo.established}</p>
                </div>
              </div>
            </div>

            {/* Decorative Element */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-[#FFD500] rounded-full opacity-20 blur-2xl -z-10"></div>
            <div className="absolute -bottom-12 -right-12 w-40 h-40 bg-[#006B2D] rounded-full opacity-10 blur-3xl -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
