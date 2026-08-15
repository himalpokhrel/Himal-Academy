import Button from '../common/Button';
import ImageWithFallback from '../common/ImageWithFallback';
import { Phone } from 'lucide-react';
import { schoolInfo, schoolImages } from '@/data/schoolData';

export default function Hero() {
  return (
    <section className="relative h-[600px] md:h-[700px] lg:h-[800px] flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src={schoolImages.hero}
          alt="Himal Academy Campus"
          fill
          priority
          className="object-cover"
        />
        {/* Dark Overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          {/* Label */}
          <div className="inline-flex items-center gap-2 bg-[#FFD500]/90 text-gray-900 px-4 py-2 rounded-full mb-6 animate-fade-in">
            <span className="w-2 h-2 bg-[#006B2D] rounded-full animate-pulse"></span>
            <span className="text-sm font-semibold uppercase tracking-wide">
              Welcome to {schoolInfo.name}
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-6 animate-slide-up leading-tight">
            Inspiring Minds,
            <br />
            <span className="text-[#FFD500]">Building Futures</span>
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-gray-200 mb-8 leading-relaxed animate-slide-up">
            {schoolInfo.description.short}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 animate-slide-up">
            <Button 
              href="/about" 
              variant="accent"
              showArrow
            >
              Explore Our School
            </Button>
            <Button 
              href="/admissions" 
              variant="secondary"
              icon="ArrowRight"
            >
              Admissions Information
            </Button>
          </div>

          {/* Quick Contact */}
          <div className="mt-8 flex items-center gap-4 text-white animate-fade-in">
            <Phone className="w-5 h-5 text-[#FFD500]" />
            <div>
              <p className="text-sm text-gray-300">Call us now</p>
              <a 
                href={`tel:${schoolInfo.contact.phones[0]}`}
                className="text-lg font-semibold hover:text-[#FFD500] transition-colors"
              >
                {schoolInfo.contact.phones[0]}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wave Decoration */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <svg 
          className="w-full h-12 md:h-16 lg:h-20 fill-white" 
          viewBox="0 0 1200 120" 
          preserveAspectRatio="none"
        >
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
        </svg>
      </div>
    </section>
  );
}
