import { Target, Eye } from 'lucide-react';
import { schoolInfo } from '@/data/schoolData';

export default function MissionVision() {
  return (
    <section className="py-16 md:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-sm font-semibold text-[#006B2D] uppercase tracking-wider">
            Our Purpose
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-3">
            Mission & Vision
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Mission */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-[#006B2D] to-[#004D20] rounded-2xl transform group-hover:scale-105 transition-transform duration-300"></div>
            <div className="relative bg-gradient-to-br from-[#006B2D] to-[#004D20] rounded-2xl p-8 md:p-10 text-white h-full">
              {/* Icon */}
              <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-[#FFD500]" />
              </div>

              {/* Content */}
              <h3 className="text-2xl md:text-3xl font-bold mb-4 flex items-center gap-3">
                Our Mission
                <span className="flex-1 h-1 bg-[#FFD500] rounded"></span>
              </h3>
              
              <p className="text-white/90 text-lg leading-relaxed">
                {schoolInfo.mission}
              </p>

              {/* Decorative Element */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#FFD500] rounded-full opacity-10 blur-3xl"></div>
            </div>
          </div>

          {/* Vision */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-[#FFD500] to-[#E6C000] rounded-2xl transform group-hover:scale-105 transition-transform duration-300"></div>
            <div className="relative bg-gradient-to-br from-[#FFD500] to-[#E6C000] rounded-2xl p-8 md:p-10 text-gray-900 h-full">
              {/* Icon */}
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mb-6">
                <Eye className="w-8 h-8 text-[#006B2D]" />
              </div>

              {/* Content */}
              <h3 className="text-2xl md:text-3xl font-bold mb-4 flex items-center gap-3">
                Our Vision
                <span className="flex-1 h-1 bg-[#006B2D] rounded"></span>
              </h3>
              
              <p className="text-gray-900/90 text-lg leading-relaxed">
                {schoolInfo.vision}
              </p>

              {/* Decorative Element */}
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#006B2D] rounded-full opacity-10 blur-3xl"></div>
            </div>
          </div>
        </div>

        {/* Values or Additional Info */}
        <div className="mt-12 bg-gray-50 rounded-2xl p-8 md:p-10">
          <div className="text-center max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Core Values</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {['Excellence', 'Integrity', 'Discipline', 'Innovation', 'Community', 'Respect'].map((value, index) => (
                <div 
                  key={index}
                  className="bg-white px-6 py-3 rounded-full border-2 border-[#006B2D] text-[#006B2D] font-semibold hover:bg-[#006B2D] hover:text-white transition-colors"
                >
                  {value}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
