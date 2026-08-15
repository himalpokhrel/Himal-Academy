import Button from '@/components/common/Button';
import ImageWithFallback from '@/components/common/ImageWithFallback';
import { Mail, Phone } from 'lucide-react';
import { leadership } from '@/data/teamData';
import { schoolInfo } from '@/data/schoolData';

export const metadata = {
  title: `Our Team - ${schoolInfo.name}`,
  description: `Meet the leadership and management team of ${schoolInfo.name}`,
};

export default function TeamPage() {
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
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Our <span className="text-[#FFD500]">Team</span>
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Meet the dedicated leaders guiding Himal Academy's vision and operations
            </p>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-16 md:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-[#006B2D] uppercase tracking-wider">
              Leadership Team
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
              Experienced & Dedicated Leaders
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {leadership.map((member) => (
              <div 
                key={member.id}
                className="group bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden"
              >
                {/* Image */}
                <div className="relative h-80 overflow-hidden">
                  <ImageWithFallback
                    src={member.image}
                    alt={member.name}
                    width={400}
                    height={500}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                  
                  {/* Name overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-2xl font-bold text-white mb-1">
                      {member.name}
                    </h3>
                    <p className="text-[#FFD500] font-semibold">
                      {member.position}
                    </p>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-gray-600 mb-6 line-clamp-3">
                    {member.bio}
                  </p>

                  {/* Contact */}
                  {member.email && (
                    <a 
                      href={`mailto:${member.email}`}
                      className="inline-flex items-center gap-2 text-[#006B2D] hover:text-[#004D20] font-semibold transition-colors"
                    >
                      <Mail className="w-5 h-5" />
                      <span className="text-sm">Contact</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Faculty Information */}
      <section className="py-16 md:py-20 lg:py-24 bg-[#F7FAF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-sm font-semibold text-[#006B2D] uppercase tracking-wider">
                Our Educators
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3 mb-6">
                Experienced & Qualified Faculty
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  At Himal Academy, our teaching staff comprises experienced educators who are passionate 
                  about student development and committed to academic excellence. Each faculty member brings 
                  expertise in their respective fields and a dedication to nurturing young minds.
                </p>
                <p>
                  Our teachers undergo continuous professional development to stay current with modern 
                  teaching methodologies and educational best practices. They work collaboratively to 
                  create engaging learning experiences that inspire curiosity and foster critical thinking.
                </p>
                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div className="bg-white rounded-xl p-4 text-center">
                    <p className="text-3xl font-bold text-[#006B2D] mb-1">Experienced</p>
                    <p className="text-sm text-gray-600">Qualified Teachers</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 text-center">
                    <p className="text-3xl font-bold text-[#006B2D] mb-1">Dedicated</p>
                    <p className="text-sm text-gray-600">Support Staff</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 md:p-10 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Faculty Qualifications
              </h3>
              <ul className="space-y-4">
                {[
                  'Qualified with relevant degrees and certifications',
                  'Experienced in their respective subject areas',
                  'Committed to student-centered teaching',
                  'Regular professional development participation',
                  'Strong communication and mentoring skills',
                  'Passionate about educational excellence'
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 bg-[#006B2D] rounded-full flex items-center justify-center text-white text-sm font-bold mt-0.5">
                      {index + 1}
                    </span>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Join Our Team CTA */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-[#006B2D] to-[#004D20]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Interested in Joining Our Team?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            We're always looking for passionate educators who share our commitment to excellence. 
            Contact us to learn about career opportunities at Himal Academy.
          </p>
          <Button href="/contact" variant="accent" showArrow>
            Get in Touch
          </Button>
        </div>
      </section>
    </main>
  );
}
