import Button from '@/components/common/Button';
import * as Icons from 'lucide-react';
import { schoolInfo } from '@/data/schoolData';
import { plusTwoPrograms } from '@/data/academicData';

export const metadata = {
  title: `+2 Programs - ${schoolInfo.name}`,
  description: 'Higher Secondary Education: Science, Management, and Law programs preparing students for university and careers',
};

export default function PlusTwoPage() {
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
                Higher Secondary Education
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              +2 <span className="text-[#FFD500]">Programs</span>
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Choose your path: Science, Management, or Law
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Preparing for <span className="text-[#006B2D]">Higher Education</span>
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              Our +2 programs are designed to prepare students for university education and professional careers. 
              With experienced faculty, comprehensive curriculum, and modern facilities, we provide the foundation 
              students need to excel in their chosen fields.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Students can choose from three distinct streams based on their interests and career aspirations: 
              Science for those interested in medicine, engineering, and technology; Management for business 
              and economics; and Law for legal studies and civil services.
            </p>
          </div>
        </div>
      </section>

      {/* Programs Detailed */}
      <section className="py-16 md:py-20 bg-[#F7FAF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {plusTwoPrograms.map((program, index) => {
              const Icon = Icons[program.icon] || Icons.BookOpen;
              const gradients = [
                { bg: 'from-blue-500 to-blue-600', light: 'bg-blue-50', text: 'text-blue-700' },
                { bg: 'from-green-500 to-green-600', light: 'bg-green-50', text: 'text-green-700' },
                { bg: 'from-amber-500 to-amber-600', light: 'bg-amber-50', text: 'text-amber-700' }
              ];
              const isEven = index % 2 === 0;
              
              return (
                <div 
                  key={program.id}
                  id={program.id}
                  className="scroll-mt-24"
                >
                  <div className={`bg-white rounded-3xl shadow-xl overflow-hidden ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  } flex flex-col md:flex`}>
                    {/* Header Section */}
                    <div className={`flex-1 bg-gradient-to-br ${gradients[index].bg} p-10 md:p-12 text-white relative overflow-hidden`}>
                      <div className="relative z-10">
                        <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-6">
                          <Icon className="w-10 h-10 text-white" />
                        </div>
                        
                        <h3 className="text-3xl md:text-4xl font-bold mb-3">
                          {program.title}
                        </h3>
                        <p className="text-xl text-white/90 mb-6">
                          {program.subtitle}
                        </p>
                        <p className="text-white/90 leading-relaxed">
                          {program.description}
                        </p>
                      </div>
                      
                      {/* Decorative Elements */}
                      <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-white/10 rounded-full"></div>
                      <div className="absolute -top-20 -left-20 w-64 h-64 bg-white/5 rounded-full"></div>
                    </div>

                    {/* Content Section */}
                    <div className="flex-1 p-10 md:p-12">
                      {/* Core Subjects */}
                      <div className="mb-8">
                        <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                          <Icons.BookOpen className="w-6 h-6 text-[#006B2D]" />
                          Core Subjects
                        </h4>
                        <div className="grid grid-cols-2 gap-3">
                          {program.subjects.map((subject, idx) => (
                            <div 
                              key={idx}
                              className={`${gradients[index].light} px-4 py-2 rounded-lg font-medium ${gradients[index].text}`}
                            >
                              {subject}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Features */}
                      <div className="mb-8">
                        <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                          <Icons.Star className="w-6 h-6 text-[#FFD500]" />
                          Program Features
                        </h4>
                        <ul className="space-y-3">
                          {program.features.map((feature, idx) => (
                            <li key={idx} className="flex items-start gap-3">
                              <Icons.CheckCircle className="w-5 h-5 text-[#006B2D] flex-shrink-0 mt-0.5" />
                              <span className="text-gray-700">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Career Paths */}
                      <div>
                        <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                          <Icons.TrendingUp className="w-6 h-6 text-[#006B2D]" />
                          Career Opportunities
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {program.careers.map((career, idx) => (
                            <span 
                              key={idx}
                              className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium"
                            >
                              {career}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose +2 at Himal Academy */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose <span className="text-[#006B2D]">Our +2 Programs</span>?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: 'Users',
                title: 'Experienced Faculty',
                description: 'Learn from qualified teachers with subject expertise'
              },
              {
                icon: 'FlaskConical',
                title: 'Modern Facilities',
                description: 'Well-equipped labs and learning resources'
              },
              {
                icon: 'Target',
                title: 'Exam Preparation',
                description: 'Comprehensive preparation for board and entrance exams'
              },
              {
                icon: 'Award',
                title: 'Career Guidance',
                description: 'Support for university applications and career planning'
              }
            ].map((benefit, index) => {
              const Icon = Icons[benefit.icon] || Icons.Circle;
              return (
                <div 
                  key={index}
                  className="bg-[#F7FAF8] rounded-xl p-6 text-center hover:shadow-lg transition-all group"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-[#006B2D] to-[#004D20] rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2 text-lg">{benefit.title}</h3>
                  <p className="text-sm text-gray-600">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Admission Requirements */}
      <section className="py-16 md:py-20 bg-[#F7FAF8]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-10">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 text-center">
              Admission Requirements
            </h2>
            <div className="space-y-4 text-gray-700">
              <p className="leading-relaxed">
                Students seeking admission to our +2 programs should have successfully completed their 
                SEE (Secondary Education Examination) or equivalent. Admission is based on academic 
                performance and entrance evaluation results.
              </p>
              <div className="bg-[#F7FAF8] rounded-xl p-6">
                <h3 className="font-bold text-gray-900 mb-3">Documents Required:</h3>
                <ul className="space-y-2">
                  {[
                    'SEE marksheet and character certificate',
                    'Birth certificate',
                    'Transfer certificate (where applicable)',
                    'Passport-size photographs',
                    'Parent/guardian identification'
                  ].map((doc, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <Icons.CheckCircle className="w-5 h-5 text-[#006B2D] flex-shrink-0" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="text-sm text-gray-600 mt-4">
                * Requirements may vary. Please contact the school for current admission information.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-[#006B2D] to-[#004D20]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Begin Your Journey?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Choose your stream and start your path to higher education at Himal Academy
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/admissions" variant="accent" showArrow>
              Apply for Admission
            </Button>
            <Button href="/contact" variant="secondary">
              Contact for Guidance
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
