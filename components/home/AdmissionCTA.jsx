import Button from '../common/Button';
import { GraduationCap, Phone, Mail } from 'lucide-react';
import { schoolInfo } from '@/data/schoolData';

export default function AdmissionCTA() {
  return (
    <section className="py-16 md:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-gradient-to-br from-[#006B2D] via-[#005528] to-[#004D20] rounded-3xl overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#FFD500] rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FFD500] rounded-full blur-3xl"></div>
          </div>

          {/* Content */}
          <div className="relative z-10 px-8 md:px-12 py-12 md:py-16">
            <div className="max-w-4xl mx-auto text-center">
              {/* Icon */}
              <div className="inline-flex items-center justify-center w-20 h-20 bg-[#FFD500] rounded-full mb-6 animate-pulse">
                <GraduationCap className="w-10 h-10 text-[#006B2D]" />
              </div>

              {/* Heading */}
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
                Begin Your Journey at <span className="text-[#FFD500]">Himal Academy</span>
              </h2>

              {/* Description */}
              <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                Join our community of learners and discover your potential. Learn about our admission process, academic programs, and how to become part of the Himal Academy family.
              </p>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
                <Button 
                  href="/admissions" 
                  variant="accent"
                  icon="ArrowRight"
                >
                  Admission Information
                </Button>
                <Button 
                  href="/contact" 
                  variant="secondary"
                >
                  Contact School Office
                </Button>
              </div>

              {/* Quick Contact */}
              <div className="border-t border-white/20 pt-8">
                <p className="text-white/80 text-sm mb-4">For admission inquiries, reach us directly:</p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-white">
                  <a 
                    href={`tel:${schoolInfo.contact.phones[0]}`}
                    className="flex items-center gap-2 hover:text-[#FFD500] transition-colors group"
                  >
                    <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-[#FFD500] group-hover:text-[#006B2D] transition-colors">
                      <Phone className="w-5 h-5" />
                    </div>
                    <span className="font-semibold">{schoolInfo.contact.phones[0]}</span>
                  </a>
                  
                  <span className="hidden sm:block text-white/40">|</span>
                  
                  <a 
                    href={`mailto:${schoolInfo.contact.emails[0]}`}
                    className="flex items-center gap-2 hover:text-[#FFD500] transition-colors group"
                  >
                    <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-[#FFD500] group-hover:text-[#006B2D] transition-colors">
                      <Mail className="w-5 h-5" />
                    </div>
                    <span className="font-semibold">{schoolInfo.contact.emails[0]}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
