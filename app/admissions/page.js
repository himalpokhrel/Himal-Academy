import Button from '@/components/common/Button';
import * as Icons from 'lucide-react';
import { schoolInfo } from '@/data/schoolData';
import { admissionProcess, admissionRequirements, entranceEvaluation } from '@/data/academicData';

export const metadata = {
  title: `Admissions - ${schoolInfo.name}`,
  description: 'Admission process, requirements, and information for enrolling at Himal Academy',
};

export default function AdmissionsPage() {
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
              Join Us
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            <span className="text-[#FFD500]">Admissions</span> Information
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Begin your journey at Himal Academy
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Welcome to <span className="text-[#006B2D]">Himal Academy</span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed mb-4">
            We are pleased that you are considering Himal Academy for your child's education. 
            Our admission process is designed to be straightforward and transparent, ensuring 
            that we can properly assess each student's needs and place them in an environment 
            where they can thrive.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed">
            Admissions are open for all levels from ECD through +2. Please review the information 
            below and contact our office if you have any questions.
          </p>
        </div>
      </section>

      {/* Admission Process */}
      <section className="py-16 md:py-20 bg-[#F7FAF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-[#006B2D] uppercase tracking-wider">
              How to Apply
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3 mb-4">
              Admission <span className="text-[#006B2D]">Process</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Follow these simple steps to complete your admission
            </p>
          </div>

          <div className="relative">
            {/* Connection Line */}
            <div className="hidden lg:block absolute top-24 left-0 right-0 h-1 bg-gray-200">
              <div className="h-full bg-gradient-to-r from-[#006B2D] via-[#FFD500] to-[#006B2D] w-4/5 mx-auto"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 relative">
              {admissionProcess.map((step, index) => {
                const Icon = Icons[step.icon] || Icons.Circle;
                return (
                  <div key={index} className="relative">
                    <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow h-full">
                      {/* Step Number */}
                      <div className="w-16 h-16 bg-gradient-to-br from-[#006B2D] to-[#004D20] rounded-full flex items-center justify-center mx-auto mb-4 relative z-10">
                        <span className="text-2xl font-bold text-white">{step.step}</span>
                      </div>

                      {/* Icon */}
                      <div className="w-12 h-12 bg-[#F7FAF8] rounded-lg flex items-center justify-center mx-auto mb-4">
                        <Icon className="w-6 h-6 text-[#006B2D]" />
                      </div>

                      {/* Content */}
                      <h3 className="text-lg font-bold text-gray-900 mb-2 text-center">
                        {step.title}
                      </h3>
                      <p className="text-sm text-gray-600 text-center">
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Entrance Evaluation */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-[#006B2D] to-[#004D20] rounded-3xl p-8 md:p-12 text-white">
            <div className="text-center mb-8">
              <Icons.PenTool className="w-12 h-12 text-[#FFD500] mx-auto mb-4" />
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                {entranceEvaluation.title}
              </h2>
              <p className="text-white/90 text-lg">
                {entranceEvaluation.description}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {entranceEvaluation.subjects.map((subject, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <h3 className="font-bold text-xl mb-2 text-[#FFD500]">{subject.name}</h3>
                  <p className="text-white/80 text-sm">{subject.description}</p>
                </div>
              ))}
            </div>

            <div className="bg-[#FFD500]/20 backdrop-blur-sm rounded-xl p-6 border border-[#FFD500]/30">
              <p className="text-white/90 text-sm">
                <Icons.Info className="w-5 h-5 inline mr-2" />
                {entranceEvaluation.note}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Required Documents */}
      <section className="py-16 md:py-20 bg-[#F7FAF8]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Required <span className="text-[#006B2D]">Documents</span>
            </h2>
            <p className="text-lg text-gray-600">
              Please prepare the following documents for admission
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {admissionRequirements.map((req, index) => (
                <div 
                  key={index}
                  className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl hover:bg-[#F7FAF8] transition-colors"
                >
                  <div className="flex-shrink-0">
                    {req.required ? (
                      <Icons.CheckCircle className="w-6 h-6 text-[#006B2D]" />
                    ) : (
                      <Icons.Circle className="w-6 h-6 text-gray-400" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">{req.title}</h3>
                    <p className="text-sm text-gray-600">{req.description}</p>
                    {!req.required && (
                      <span className="text-xs text-gray-500 italic">(Optional)</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 bg-amber-50 border border-amber-200 rounded-xl p-6">
              <div className="flex items-start gap-3">
                <Icons.AlertCircle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-amber-900 mb-2">Important Notice</h4>
                  <p className="text-sm text-amber-800">
                    Admission requirements may change according to grade level and academic year. 
                    Please contact the school for the latest information and to verify specific 
                    requirements for your child's grade.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact for Admissions */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-[#006B2D] to-[#004D20] rounded-3xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              {/* Left - Contact Info */}
              <div className="p-8 md:p-12 text-white">
                <h2 className="text-3xl font-bold mb-6">
                  Contact <span className="text-[#FFD500]">Admissions Office</span>
                </h2>
                <p className="text-white/90 mb-8 leading-relaxed">
                  Have questions about the admission process? Our admissions team is here to help. 
                  Contact us for personalized assistance.
                </p>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#FFD500] rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icons.Phone className="w-6 h-6 text-[#006B2D]" />
                    </div>
                    <div>
                      <p className="text-sm text-white/70 mb-1">Call Us</p>
                      {schoolInfo.contact.phones.map((phone, idx) => (
                        <a 
                          key={idx}
                          href={`tel:${phone}`}
                          className="block font-semibold text-lg hover:text-[#FFD500] transition-colors"
                        >
                          {phone}
                        </a>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#FFD500] rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icons.Mail className="w-6 h-6 text-[#006B2D]" />
                    </div>
                    <div>
                      <p className="text-sm text-white/70 mb-1">Email Us</p>
                      {schoolInfo.contact.emails.map((email, idx) => (
                        <a 
                          key={idx}
                          href={`mailto:${email}`}
                          className="block font-semibold hover:text-[#FFD500] transition-colors break-all"
                        >
                          {email}
                        </a>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#FFD500] rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icons.MapPin className="w-6 h-6 text-[#006B2D]" />
                    </div>
                    <div>
                      <p className="text-sm text-white/70 mb-1">Visit Us</p>
                      <p className="font-semibold">{schoolInfo.location.fullAddress}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right - CTA */}
              <div className="bg-[#FFD500] p-8 md:p-12 flex flex-col justify-center">
                <Icons.GraduationCap className="w-16 h-16 text-[#006B2D] mb-6" />
                <h3 className="text-3xl font-bold text-gray-900 mb-4">
                  Ready to Apply?
                </h3>
                <p className="text-gray-800 mb-8 leading-relaxed">
                  Take the first step towards your child's bright future at Himal Academy. 
                  Contact us today to start the admission process.
                </p>
                <div className="space-y-3">
                  <Button 
                    href="/contact" 
                    variant="primary"
                    showArrow
                    className="w-full justify-center"
                  >
                    Contact Admissions Office
                  </Button>
                  <Button 
                    href="/academics" 
                    variant="outline"
                    className="w-full justify-center border-[#006B2D] text-[#006B2D] hover:bg-[#006B2D] hover:text-white"
                  >
                    Explore Our Programs
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
