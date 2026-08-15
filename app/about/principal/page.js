import SectionTitle from '@/components/common/SectionTitle';
import ImageWithFallback from '@/components/common/ImageWithFallback';
import Button from '@/components/common/Button';
import { Quote, Mail } from 'lucide-react';
import { principalMessage } from '@/data/teamData';
import { schoolInfo } from '@/data/schoolData';

export const metadata = {
  title: `Principal's Message - ${schoolInfo.name}`,
  description: `Message from ${principalMessage.name}, ${principalMessage.position} of ${schoolInfo.name}`,
};

export default function PrincipalPage() {
  return (
    <main>
      {/* Page Header */}
      <section className="relative bg-gradient-to-br from-[#006B2D] to-[#004D20] py-20 md:py-28">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#FFD500] rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Button 
            href="/about" 
            variant="ghost" 
            icon="ArrowLeft"
            className="text-white mb-8 hover:bg-white/10"
          >
            Back to About
          </Button>
          
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-[#FFD500]/20 backdrop-blur-sm text-[#FFD500] px-4 py-2 rounded-full mb-6">
              <span className="text-sm font-semibold uppercase tracking-wider">
                Leadership
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
              Principal's <span className="text-[#FFD500]">Message</span>
            </h1>
          </div>
        </div>
      </section>

      {/* Principal Info & Message */}
      <section className="py-16 md:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left - Principal Image and Info */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl mb-6">
                  <ImageWithFallback
                    src={principalMessage.image}
                    alt={principalMessage.name}
                    width={400}
                    height={500}
                    className="w-full h-[500px] object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                    <h2 className="text-2xl font-bold text-white mb-1">
                      {principalMessage.name}
                    </h2>
                    <p className="text-white/90 text-lg">
                      {principalMessage.position}
                    </p>
                  </div>
                </div>

                {/* Contact Card */}
                <div className="bg-[#F7FAF8] rounded-xl p-6">
                  <h3 className="font-semibold text-gray-900 mb-4">Contact</h3>
                  <div className="space-y-3">
                    <a 
                      href={`mailto:${schoolInfo.contact.emails[1]}`}
                      className="flex items-center gap-3 text-gray-600 hover:text-[#006B2D] transition-colors"
                    >
                      <Mail className="w-5 h-5" />
                      <span className="text-sm">{schoolInfo.contact.emails[1]}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Message Content */}
            <div className="lg:col-span-2">
              <div className="relative">
                {/* Large Decorative Quote */}
                <Quote className="absolute -top-8 -left-4 w-20 h-20 text-[#FFD500] opacity-20" />
                
                <div className="relative">
                  <div className="prose prose-lg max-w-none">
                    {principalMessage.message.split('\n\n').map((paragraph, index) => (
                      <p key={index} className="text-gray-700 leading-relaxed mb-6">
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  {/* Signature */}
                  <div className="mt-12 pt-8 border-t-2 border-gray-200">
                    <p className="text-gray-600 mb-2">Warm regards,</p>
                    <div className="relative inline-block">
                      <p className="text-2xl font-bold text-[#006B2D]">
                        {principalMessage.signature}
                      </p>
                      <div className="h-1 w-24 bg-[#FFD500] mt-2"></div>
                    </div>
                    <p className="text-gray-600 mt-2">{principalMessage.position}</p>
                    <p className="text-gray-600">{schoolInfo.name}</p>
                  </div>
                </div>
              </div>

              {/* Vision Statement */}
              <div className="mt-12 bg-gradient-to-br from-[#006B2D] to-[#004D20] rounded-2xl p-8 md:p-10 text-white">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-[#FFD500] rounded-lg flex items-center justify-center">
                      <Quote className="w-6 h-6 text-[#006B2D]" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-3">Our Educational Philosophy</h3>
                    <p className="text-white/90 leading-relaxed">
                      At Himal Academy, we believe that education is the foundation for a brighter future. 
                      Our approach combines academic rigor with character development, ensuring that every 
                      student leaves us not just with knowledge, but with the values, skills, and confidence 
                      to make a positive impact in the world.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#F7FAF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Meet Our Leadership Team
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Learn more about the dedicated individuals who guide Himal Academy's vision and operations.
          </p>
          <Button href="/about/team" variant="primary" showArrow>
            View Our Team
          </Button>
        </div>
      </section>
    </main>
  );
}
