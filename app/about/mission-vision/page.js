import Button from '@/components/common/Button';
import { Target, Eye, CheckCircle, Lightbulb, Heart, Users, Award, TrendingUp } from 'lucide-react';
import { schoolInfo } from '@/data/schoolData';

export const metadata = {
  title: `Mission & Vision - ${schoolInfo.name}`,
  description: `${schoolInfo.name}'s mission and vision for educational excellence`,
};

export default function MissionVisionPage() {
  const objectives = [
    {
      icon: Lightbulb,
      title: "Academic Excellence",
      description: "Deliver high-quality education that challenges and inspires students to reach their full academic potential"
    },
    {
      icon: Heart,
      title: "Character Development",
      description: "Foster strong moral values, integrity, and ethical behavior in every student"
    },
    {
      icon: Users,
      title: "Community Building",
      description: "Create a supportive and inclusive environment where everyone feels valued and respected"
    },
    {
      icon: Award,
      title: "Leadership Skills",
      description: "Develop confident leaders who can make positive contributions to society"
    },
    {
      icon: TrendingUp,
      title: "Continuous Growth",
      description: "Encourage lifelong learning and personal development in students and staff"
    },
    {
      icon: Target,
      title: "Holistic Education",
      description: "Balance academics with sports, arts, and extracurricular activities for well-rounded development"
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
                Our Purpose
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Mission & <span className="text-[#FFD500]">Vision</span>
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Guiding principles that drive everything we do at Himal Academy
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision Cards */}
      <section className="py-16 md:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {/* Mission Card */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-[#006B2D] to-[#004D20] rounded-3xl transform group-hover:scale-[1.02] transition-transform duration-300"></div>
              <div className="relative bg-gradient-to-br from-[#006B2D] to-[#004D20] rounded-3xl p-10 md:p-12 text-white h-full">
                {/* Icon */}
                <div className="w-20 h-20 bg-[#FFD500] rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-6 transition-transform">
                  <Target className="w-10 h-10 text-[#006B2D]" />
                </div>

                {/* Content */}
                <h2 className="text-3xl md:text-4xl font-bold mb-6 flex items-center gap-3">
                  Our Mission
                  <span className="flex-1 h-1 bg-[#FFD500] rounded"></span>
                </h2>
                
                <p className="text-white/95 text-lg leading-relaxed">
                  {schoolInfo.mission}
                </p>

                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-[#FFD500] rounded-full opacity-10 blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-white rounded-full opacity-5 blur-2xl"></div>
              </div>
            </div>

            {/* Vision Card */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-[#FFD500] to-[#E6C000] rounded-3xl transform group-hover:scale-[1.02] transition-transform duration-300"></div>
              <div className="relative bg-gradient-to-br from-[#FFD500] to-[#E6C000] rounded-3xl p-10 md:p-12 text-gray-900 h-full">
                {/* Icon */}
                <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-6 transition-transform shadow-lg">
                  <Eye className="w-10 h-10 text-[#006B2D]" />
                </div>

                {/* Content */}
                <h2 className="text-3xl md:text-4xl font-bold mb-6 flex items-center gap-3">
                  Our Vision
                  <span className="flex-1 h-1 bg-[#006B2D] rounded"></span>
                </h2>
                
                <p className="text-gray-900/95 text-lg leading-relaxed">
                  {schoolInfo.vision}
                </p>

                {/* Decorative Elements */}
                <div className="absolute bottom-0 right-0 w-40 h-40 bg-[#006B2D] rounded-full opacity-10 blur-3xl"></div>
                <div className="absolute top-0 left-0 w-32 h-32 bg-white rounded-full opacity-20 blur-2xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Objectives */}
      <section className="py-16 md:py-20 lg:py-24 bg-[#F7FAF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-[#006B2D] uppercase tracking-wider">
              Our Approach
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-3 mb-4">
              Strategic <span className="text-[#006B2D]">Objectives</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Key goals that guide our educational programs and institutional development
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {objectives.map((objective, index) => {
              const Icon = objective.icon;
              return (
                <div 
                  key={index}
                  className="bg-white rounded-xl p-6 hover:shadow-lg transition-all duration-300 group"
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-[#006B2D] to-[#004D20] rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {objective.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {objective.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 md:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-[#006B2D] uppercase tracking-wider">
              Our Foundation
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-3 mb-4">
              Core <span className="text-[#006B2D]">Values</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {['Excellence', 'Integrity', 'Discipline', 'Innovation', 'Community', 'Respect'].map((value, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-[#F7FAF8] to-white border-2 border-[#006B2D] rounded-xl p-6 text-center hover:bg-[#006B2D] hover:text-white transition-all duration-300 group"
              >
                <CheckCircle className="w-8 h-8 text-[#006B2D] group-hover:text-[#FFD500] mx-auto mb-3 transition-colors" />
                <p className="font-bold text-gray-900 group-hover:text-white transition-colors">
                  {value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-[#006B2D] to-[#004D20]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Be Part of Our Mission
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join us in creating a brighter future through quality education and character development.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/admissions" variant="accent" showArrow>
              Apply for Admission
            </Button>
            <Button href="/contact" variant="secondary">
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
