import SectionTitle from '@/components/common/SectionTitle';
import Button from '@/components/common/Button';
import ImageWithFallback from '@/components/common/ImageWithFallback';
import { CheckCircle, Award, Users, Target } from 'lucide-react';
import { schoolInfo, schoolImages } from '@/data/schoolData';

export const metadata = {
  title: `About Us - ${schoolInfo.name}`,
  description: schoolInfo.description.full,
};

export default function AboutPage() {
  const highlights = [
    {
      icon: Award,
      title: "Excellence in Education",
      description: "Committed to providing quality education from ECD to +2 level"
    },
    {
      icon: Users,
      title: "Experienced Faculty",
      description: "Dedicated teachers passionate about student development"
    },
    {
      icon: Target,
      title: "Holistic Development",
      description: "Focus on academic, physical, and character growth"
    }
  ];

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
              About Us
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Welcome to <span className="text-[#FFD500]">Himal Academy</span>
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            {schoolInfo.description.short}
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 md:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <SectionTitle
                subtitle="Our Story"
                title="About Himal Academy"
                accentLine
              />
              
              <div className="prose prose-lg max-w-none text-gray-600 space-y-4">
                <p className="leading-relaxed">
                  {schoolInfo.description.full}
                </p>
                
                <p className="leading-relaxed">
                  Located in the heart of {schoolInfo.location.ward}, {schoolInfo.location.district}, 
                  we have been serving the educational needs of our community since {schoolInfo.established}. 
                  Our campus provides a safe, nurturing, and stimulating environment where students can 
                  explore their interests, develop their talents, and build the skills they need for success.
                </p>

                <div className="bg-[#F7FAF8] border-l-4 border-[#006B2D] p-6 rounded-r-lg my-6">
                  <p className="text-[#006B2D] font-semibold mb-2">Our Commitment</p>
                  <p className="text-gray-700">
                    We are committed to providing an educational experience that goes beyond textbooks, 
                    fostering critical thinking, creativity, and strong moral values in every student.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src={schoolImages.building}
                  alt="Himal Academy Building"
                  width={600}
                  height={700}
                  className="w-full h-[500px] object-cover"
                />
              </div>

              {/* Floating Stats */}
              <div className="absolute -bottom-8 -left-8 bg-white rounded-xl shadow-xl p-6 max-w-xs">
                <div className="text-center">
                  <p className="text-4xl font-bold text-[#006B2D] mb-1">
                    {schoolInfo.established.split(' ')[0]}
                  </p>
                  <p className="text-sm text-gray-600">
                    Established in {schoolInfo.established}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Highlights */}
      <section className="py-16 md:py-20 lg:py-24 bg-[#F7FAF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            subtitle="Why Choose Us"
            title="What Makes Us Different"
            centered
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {highlights.map((highlight, index) => {
              const Icon = highlight.icon;
              return (
                <div 
                  key={index}
                  className="bg-white rounded-2xl p-8 text-center hover:shadow-xl transition-shadow"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-[#006B2D] to-[#004D20] rounded-xl flex items-center justify-center mx-auto mb-6">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {highlight.title}
                  </h3>
                  <p className="text-gray-600">
                    {highlight.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            subtitle="Our Foundation"
            title="Core Values & Principles"
            centered
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {[
              'Academic Excellence',
              'Integrity & Honesty',
              'Discipline & Dedication',
              'Innovation & Creativity',
              'Community Service',
              'Respect & Responsibility'
            ].map((value, index) => (
              <div 
                key={index}
                className="flex items-center gap-4 bg-gray-50 rounded-xl p-6 hover:bg-[#F7FAF8] transition-colors"
              >
                <CheckCircle className="w-6 h-6 text-[#006B2D] flex-shrink-0" />
                <span className="font-semibold text-gray-900">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 lg:py-24 bg-gradient-to-br from-[#006B2D] to-[#004D20]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Learn More About Us
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Discover our leadership, mission, and the dedicated team that makes Himal Academy special.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/about/principal" variant="accent" showArrow>
              Principal's Message
            </Button>
            <Button href="/about/mission-vision" variant="secondary">
              Mission & Vision
            </Button>
            <Button href="/about/team" variant="secondary">
              Our Team
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
