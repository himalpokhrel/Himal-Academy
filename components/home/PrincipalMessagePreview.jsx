import Button from '../common/Button';
import ImageWithFallback from '../common/ImageWithFallback';
import { Quote } from 'lucide-react';
import { principalMessage } from '@/data/teamData';

export default function PrincipalMessagePreview() {
  // Get first paragraph of the message
  const previewMessage = principalMessage.message.split('\n\n')[0];

  return (
    <section className="py-16 md:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src={principalMessage.image}
                alt={principalMessage.name}
                width={500}
                height={600}
                className="w-full h-[500px] object-cover"
              />
              {/* Gradient Overlay at bottom */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
                <h3 className="text-xl font-bold text-white">{principalMessage.name}</h3>
                <p className="text-white/90">{principalMessage.position}</p>
              </div>
            </div>

            {/* Decorative Quote Icon */}
            <div className="absolute -top-6 -left-6 w-16 h-16 bg-[#FFD500] rounded-2xl flex items-center justify-center shadow-lg">
              <Quote className="w-8 h-8 text-[#006B2D]" />
            </div>

            {/* Decorative Elements */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#006B2D] rounded-full opacity-10 blur-2xl -z-10"></div>
          </div>

          {/* Right - Content */}
          <div>
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-12 h-1 bg-[#FFD500] rounded"></span>
              <span className="text-sm font-semibold text-[#006B2D] uppercase tracking-wider">
                Leadership
              </span>
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Principal's <span className="text-[#006B2D]">Message</span>
            </h2>

            <div className="relative">
              {/* Large decorative quote */}
              <Quote className="absolute -top-4 -left-4 w-12 h-12 text-[#FFD500] opacity-20" />
              
              <div className="relative bg-gray-50 rounded-2xl p-6 md:p-8 mb-6">
                <p className="text-lg text-gray-700 leading-relaxed italic">
                  {previewMessage}
                </p>
              </div>
            </div>

            <p className="text-gray-600 mb-6">
              Learn more about our vision for student development and the educational philosophy that guides Himal Academy.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button href="/about/principal" variant="primary" showArrow>
                Read Full Message
              </Button>
              <Button href="/about/team" variant="outline">
                Meet Our Team
              </Button>
            </div>

            {/* Signature-style element */}
            <div className="mt-8 pt-6 border-t-2 border-gray-200">
              <p className="text-sm text-gray-600">Warm regards,</p>
              <p className="text-lg font-bold text-[#006B2D] mt-1">{principalMessage.signature}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
