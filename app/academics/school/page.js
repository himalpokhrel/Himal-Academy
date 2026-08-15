import Button from '@/components/common/Button';
import ImageWithFallback from '@/components/common/ImageWithFallback';
import * as Icons from 'lucide-react';
import { schoolInfo, schoolImages } from '@/data/schoolData';
import { academicLevels } from '@/data/academicData';

export const metadata = {
  title: `School Level Education - ${schoolInfo.name}`,
  description: 'Comprehensive education from Early Childhood Development through Secondary Level (ECD to Grade 10)',
};

export default function SchoolLevelPage() {
  return (
    <main>
      {/* Page Header */}
      <section className="relative bg-gradient-to-br from-[#006B2D] to-[#004D20] py-20 md:py-28">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#FFD500] rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Button 
            href="/academics" 
            variant="ghost" 
            icon="ArrowLeft"
            className="text-white mb-8 hover:bg-white/10"
          >
            Back to Academics
          </Button>
          
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-[#FFD500]/20 backdrop-blur-sm text-[#FFD500] px-4 py-2 rounded-full mb-6">
              <span className="text-sm font-semibold uppercase tracking-wider">
                School Level
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Education from <span className="text-[#FFD500]">ECD to Grade 10</span>
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Building strong foundations for lifelong learning and success
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Comprehensive School <span className="text-[#006B2D]">Education</span>
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  At Himal Academy, we provide comprehensive education from early childhood through 
                  secondary level, ensuring that each student receives the support, guidance, and 
                  resources they need to excel academically and personally.
                </p>
                <p>
                  Our curriculum is designed to build strong foundations in core subjects while 
                  nurturing creativity, critical thinking, and character development. We follow 
                  the national curriculum standards while incorporating modern teaching methodologies 
                  and technology-enabled learning.
                </p>
                <p>
                  With experienced teachers, well-equipped facilities, and a supportive learning 
                  environment, we prepare students not just for examinations, but for life beyond school.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src={schoolImages.classroom}
                  alt="Classroom at Himal Academy"
                  width={600}
                  height={400}
                  className="w-full h-[400px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Academic Levels Detailed */}
      <section className="py-16 md:py-20 bg-[#F7FAF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our <span className="text-[#006B2D]">Academic Levels</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Structured progression from early childhood through secondary education
            </p>
          </div>

          <div className="space-y-12">
            {academicLevels.map((level, index) => {
              const Icon = Icons[level.icon] || Icons.BookOpen;
              
              return (
                <div 
                  key={level.id}
                  id={level.id}
                  className="bg-white rounded-2xl shadow-lg p-8 md:p-10 scroll-mt-24"
                >
                  {/* Header */}
                  <div className="flex items-start gap-6 mb-6 pb-6 border-b-2 border-gray-100">
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 bg-gradient-to-br from-[#006B2D] to-[#004D20] rounded-xl flex items-center justify-center">
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                        {level.title}
                      </h3>
                      <p className="text-lg text-[#006B2D] font-semibold mb-3">
                        {level.subtitle}
                      </p>
                      <p className="text-gray-600 leading-relaxed">
                        {level.description}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Grades */}
                    <div>
                      <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <Icons.Calendar className="w-5 h-5 text-[#006B2D]" />
                        Grades Covered
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {level.grades.map((grade, idx) => (
                          <span 
                            key={idx}
                            className="px-4 py-2 bg-[#F7FAF8] border-2 border-[#006B2D] text-[#006B2D] rounded-lg font-semibold"
                          >
                            {grade}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Key Features */}
                    <div>
                      <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <Icons.Star className="w-5 h-5 text-[#FFD500]" />
                        Key Features
                      </h4>
                      <ul className="space-y-3">
                        {level.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <Icons.CheckCircle className="w-5 h-5 text-[#006B2D] flex-shrink-0 mt-0.5" />
                            <span className="text-gray-700">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Teaching Approach */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Teaching <span className="text-[#006B2D]">Approach</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: 'Users',
                title: 'Student-Centered',
                description: 'Learning experiences tailored to individual needs and abilities'
              },
              {
                icon: 'Lightbulb',
                title: 'Interactive Learning',
                description: 'Engaging activities that make learning enjoyable and effective'
              },
              {
                icon: 'Monitor',
                title: 'Technology-Enabled',
                description: 'Modern teaching tools and digital resources'
              },
              {
                icon: 'Award',
                title: 'Continuous Assessment',
                description: 'Regular evaluation to track progress and provide support'
              }
            ].map((approach, index) => {
              const Icon = Icons[approach.icon] || Icons.Circle;
              return (
                <div 
                  key={index}
                  className="bg-[#F7FAF8] rounded-xl p-6 text-center hover:shadow-lg transition-shadow"
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-[#006B2D] to-[#004D20] rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{approach.title}</h3>
                  <p className="text-sm text-gray-600">{approach.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-[#006B2D] to-[#004D20]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Enroll Your Child?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join Himal Academy and give your child a strong foundation for success
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/admissions" variant="accent" showArrow>
              Admission Information
            </Button>
            <Button href="/contact" variant="secondary">
              Schedule a Visit
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
