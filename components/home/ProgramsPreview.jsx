import Button from '../common/Button';
import * as Icons from 'lucide-react';
import { plusTwoPrograms } from '@/data/academicData';

export default function ProgramsPreview() {
  return (
    <section className="py-16 md:py-20 lg:py-24 bg-[#F7FAF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="w-12 h-1 bg-[#FFD500] rounded"></span>
            <span className="text-sm font-semibold text-[#006B2D] uppercase tracking-wider">
              Academic Programs
            </span>
            <span className="w-12 h-1 bg-[#FFD500] rounded"></span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Choose Your Path to <span className="text-[#006B2D]">Success</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            From early childhood to higher secondary education, we offer comprehensive programs designed to nurture and challenge every student.
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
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
                className="group bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden"
              >
                {/* Header with Icon */}
                <div className={`bg-gradient-to-br ${gradients[index]} p-8 relative overflow-hidden`}>
                  <div className="relative z-10">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">{program.title}</h3>
                    <p className="text-white/90 text-sm">{program.subtitle}</p>
                  </div>
                  {/* Decorative circles */}
                  <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full"></div>
                  <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/10 rounded-full"></div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-gray-600 mb-6 line-clamp-3">
                    {program.description}
                  </p>

                  {/* Key Subjects */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-900 mb-3">Key Subjects:</h4>
                    <div className="flex flex-wrap gap-2">
                      {program.subjects.slice(0, 4).map((subject, idx) => (
                        <span 
                          key={idx}
                          className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full"
                        >
                          {subject}
                        </span>
                      ))}
                      {program.subjects.length > 4 && (
                        <span className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full">
                          +{program.subjects.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>

                  <Button 
                    href={`/academics/plus-two#${program.id}`}
                    variant="ghost"
                    showArrow
                    className="w-full justify-center border-2 border-gray-200 hover:border-[#006B2D] hover:text-[#006B2D]"
                  >
                    Learn More
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        {/* School Level CTA */}
        <div className="bg-white rounded-2xl shadow-md p-8 md:p-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                School Level Education (ECD to Grade 10)
              </h3>
              <p className="text-gray-600">
                Building strong foundations with comprehensive curriculum from pre-primary through secondary education.
              </p>
            </div>
            <Button href="/academics/school" variant="primary" showArrow className="flex-shrink-0">
              Explore School Programs
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
