import Button from '@/components/common/Button';
import * as Icons from 'lucide-react';
import { schoolInfo } from '@/data/schoolData';
import { academicLevels, plusTwoPrograms } from '@/data/academicData';

export const metadata = {
  title: `Academics - ${schoolInfo.name}`,
  description: 'Comprehensive academic programs from Early Childhood Development to Higher Secondary Education',
};

export default function AcademicsPage() {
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
              Academic Programs
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Education from <span className="text-[#FFD500]">ECD to +2</span>
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Comprehensive programs designed to nurture and challenge students at every stage of their educational journey
          </p>
        </div>
      </section>

      {/* Quick Navigation */}
      <section className="py-12 bg-white border-b-2 border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <span className="font-semibold text-gray-700">Jump to:</span>
            <div className="flex flex-wrap justify-center gap-3">
              <a 
                href="#pre-primary" 
                className="px-4 py-2 bg-gray-100 hover:bg-[#006B2D] hover:text-white rounded-lg font-medium transition-colors"
              >
                Pre-Primary
              </a>
              <a 
                href="#basic-level" 
                className="px-4 py-2 bg-gray-100 hover:bg-[#006B2D] hover:text-white rounded-lg font-medium transition-colors"
              >
                Basic Level
              </a>
              <a 
                href="#secondary" 
                className="px-4 py-2 bg-gray-100 hover:bg-[#006B2D] hover:text-white rounded-lg font-medium transition-colors"
              >
                Secondary
              </a>
              <a 
                href="#plus-two" 
                className="px-4 py-2 bg-[#FFD500] hover:bg-[#E6C000] rounded-lg font-medium transition-colors"
              >
                +2 Programs
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Academic Levels Overview */}
      <section className="py-16 md:py-20 lg:py-24 bg-[#F7FAF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-[#006B2D] uppercase tracking-wider">
              School Programs
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3 mb-4">
              Comprehensive <span className="text-[#006B2D]">School Education</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Building strong foundations from early childhood through secondary education
            </p>
          </div>

          <div className="space-y-8">
            {academicLevels.map((level, index) => {
              const Icon = Icons[level.icon] || Icons.BookOpen;
              const isEven = index % 2 === 0;
              
              return (
                <div 
                  key={level.id}
                  id={level.id}
                  className="scroll-mt-24"
                >
                  <div className={`bg-white rounded-2xl shadow-lg overflow-hidden ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  } flex flex-col md:flex`}>
                    {/* Content Side */}
                    <div className="flex-1 p-8 md:p-10 lg:p-12">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-14 h-14 bg-gradient-to-br from-[#006B2D] to-[#004D20] rounded-xl flex items-center justify-center flex-shrink-0">
                          <Icon className="w-7 h-7 text-white" />
                        </div>
                        <div>
                          <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
                            {level.title}
                          </h3>
                          <p className="text-[#006B2D] font-semibold">{level.subtitle}</p>
                        </div>
                      </div>

                      <p className="text-gray-600 leading-relaxed mb-6">
                        {level.description}
                      </p>

                      {/* Grades */}
                      <div className="mb-6">
                        <h4 className="font-semibold text-gray-900 mb-3">Grades Covered:</h4>
                        <div className="flex flex-wrap gap-2">
                          {level.grades.map((grade, idx) => (
                            <span 
                              key={idx}
                              className="px-3 py-1 bg-[#F7FAF8] border border-[#006B2D] text-[#006B2D] rounded-full text-sm font-medium"
                            >
                              {grade}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Features */}
                      <div className="space-y-2">
                        {level.features.map((feature, idx) => (
                          <div key={idx} className="flex items-start gap-3">
                            <Icons.CheckCircle className="w-5 h-5 text-[#006B2D] flex-shrink-0 mt-0.5" />
                            <span className="text-gray-700">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Image Side */}
                    <div className="w-full md:w-80 lg:w-96 h-64 md:h-auto bg-gray-200 flex items-center justify-center">
                      <div className="text-center text-gray-500 p-8">
                        <Icons.Image className="w-16 h-16 mx-auto mb-2 opacity-30" />
                        <p className="text-sm">Image placeholder</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* School Level CTA */}
          <div className="mt-12 text-center">
            <Button href="/academics/school" variant="primary" showArrow>
              Explore School Programs in Detail
            </Button>
          </div>
        </div>
      </section>

      {/* +2 Programs */}
      <section id="plus-two" className="py-16 md:py-20 lg:py-24 bg-white scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-[#006B2D] uppercase tracking-wider">
              Higher Secondary Education
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3 mb-4">
              +2 <span className="text-[#006B2D]">Programs</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Choose your path: Science, Management, or Law
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plusTwoPrograms.map((program, index) => {
              const Icon = Icons[program.icon] || Icons.BookOpen;
              const gradients = [
                'from-blue-500 to-blue-600',
                'from-green-500 to-green-600',
                'from-amber-500 to-amber-600'
              ];
              
              return (
                <div 
                  key={program.id}
                  id={program.id}
                  className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
                >
                  {/* Header */}
                  <div className={`bg-gradient-to-br ${gradients[index]} p-8 relative overflow-hidden`}>
                    <div className="relative z-10">
                      <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-2">{program.title}</h3>
                      <p className="text-white/90">{program.subtitle}</p>
                    </div>
                    <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full"></div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <p className="text-gray-600 mb-6">
                      {program.description}
                    </p>

                    {/* Subjects */}
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-900 mb-3">Core Subjects:</h4>
                      <ul className="space-y-2">
                        {program.subjects.map((subject, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                            <span className="w-1.5 h-1.5 bg-[#FFD500] rounded-full"></span>
                            {subject}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Button 
                      href={`/academics/plus-two#${program.id}`}
                      variant="outline"
                      showArrow
                      className="w-full justify-center"
                    >
                      Learn More
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* +2 CTA */}
          <div className="mt-12 text-center">
            <Button href="/academics/plus-two" variant="primary" showArrow>
              Explore +2 Programs in Detail
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Our Programs */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-[#006B2D] to-[#004D20]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Why Choose <span className="text-[#FFD500]">Himal Academy</span>?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Quality education with experienced faculty, modern facilities, and comprehensive support
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/admissions" variant="accent" showArrow>
              Apply for Admission
            </Button>
            <Button href="/contact" variant="secondary">
              Contact for Inquiries
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
