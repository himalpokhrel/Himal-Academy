import Button from '@/components/common/Button';
import ImageWithFallback from '@/components/common/ImageWithFallback';
import * as Icons from 'lucide-react';
import { schoolInfo } from '@/data/schoolData';
import { ecaActivities, sportsActivities, events } from '@/data/activitiesData';

export const metadata = {
  title: `Activities & Events - ${schoolInfo.name}`,
  description: 'Extracurricular activities, sports programs, and events at Himal Academy',
};

export default function ActivitiesPage() {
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
              Beyond Academics
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Activities & <span className="text-[#FFD500]">Events</span>
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Nurturing talents and building character through diverse extracurricular programs
          </p>
        </div>
      </section>

      {/* Navigation */}
      <section className="py-8 bg-white border-b-2 border-gray-100 sticky top-20 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            <a href="#eca" className="px-4 py-2 bg-gray-100 hover:bg-[#006B2D] hover:text-white rounded-lg font-medium transition-colors">
              ECA
            </a>
            <a href="#sports" className="px-4 py-2 bg-gray-100 hover:bg-[#006B2D] hover:text-white rounded-lg font-medium transition-colors">
              Sports
            </a>
            <a href="#events" className="px-4 py-2 bg-gray-100 hover:bg-[#006B2D] hover:text-white rounded-lg font-medium transition-colors">
              Events
            </a>
          </div>
        </div>
      </section>

      {/* ECA Activities */}
      <section id="eca" className="py-16 md:py-20 lg:py-24 bg-white scroll-mt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-[#006B2D] uppercase tracking-wider">
              Extracurricular Activities
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3 mb-4">
              Creative & Cultural <span className="text-[#006B2D]">Activities</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Developing creativity, confidence, and cultural awareness
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ecaActivities.map((activity, index) => {
              const Icon = Icons[activity.icon] || Icons.Activity;
              return (
                <div 
                  key={activity.id}
                  className="group bg-gray-50 rounded-2xl overflow-hidden hover:shadow-xl transition-all"
                >
                  <div className="relative h-56">
                    <ImageWithFallback
                      src={activity.image}
                      alt={activity.title}
                      width={400}
                      height={300}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-[#006B2D] rounded-lg flex items-center justify-center">
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-white">{activity.title}</h3>
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-gray-600 mb-4">{activity.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {activity.categories.map((category, idx) => (
                        <span 
                          key={idx}
                          className="text-xs bg-[#F7FAF8] text-[#006B2D] px-3 py-1 rounded-full font-medium"
                        >
                          {category}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sports Activities */}
      <section id="sports" className="py-16 md:py-20 lg:py-24 bg-[#F7FAF8] scroll-mt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-[#006B2D] uppercase tracking-wider">
              Physical Education
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3 mb-4">
              Sports & <span className="text-[#006B2D]">Athletics</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Building fitness, teamwork, and sportsmanship
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sportsActivities.map((sport, index) => {
              const Icon = Icons[sport.icon] || Icons.Trophy;
              return (
                <div 
                  key={sport.id}
                  className="bg-white rounded-xl p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-[#006B2D] to-[#004D20] rounded-xl flex items-center justify-center mb-4">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{sport.title}</h3>
                  <p className="text-sm text-[#006B2D] font-semibold mb-3">{sport.type}</p>
                  <p className="text-gray-600">{sport.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Events */}
      <section id="events" className="py-16 md:py-20 lg:py-24 bg-white scroll-mt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-[#006B2D] uppercase tracking-wider">
              School Calendar
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3 mb-4">
              Events & <span className="text-[#006B2D]">Celebrations</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Annual events and celebrations that bring our community together
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {events.map((event, index) => (
              <div 
                key={event.id}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all overflow-hidden"
              >
                <div className="relative h-64">
                  <ImageWithFallback
                    src={event.image}
                    alt={event.title}
                    width={600}
                    height={400}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  <div className="absolute top-4 right-4 bg-[#FFD500] text-gray-900 px-4 py-2 rounded-lg font-bold text-sm">
                    {event.category}
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-2xl font-bold text-white mb-1">{event.title}</h3>
                    <p className="text-white/90 text-sm">{event.date}</p>
                  </div>
                </div>
                
                <div className="p-6">
                  <p className="text-gray-600 mb-4">{event.description}</p>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Highlights:</h4>
                    <ul className="space-y-1">
                      {event.highlights.map((highlight, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                          <span className="w-1.5 h-1.5 bg-[#FFD500] rounded-full"></span>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-[#006B2D] to-[#004D20]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Join Our Vibrant Community
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Experience the diverse activities and events that make Himal Academy special
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/admissions" variant="accent" showArrow>
              Apply for Admission
            </Button>
            <Button href="/gallery" variant="secondary">
              View Gallery
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
