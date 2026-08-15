import Button from '../common/Button';
import ImageWithFallback from '../common/ImageWithFallback';
import * as Icons from 'lucide-react';
import { ecaActivities, sportsActivities } from '@/data/activitiesData';

export default function ActivitiesPreview() {
  const allActivities = [
    ...ecaActivities.slice(0, 2),
    ...sportsActivities.slice(0, 2)
  ];

  return (
    <section className="py-16 md:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="w-12 h-1 bg-[#FFD500] rounded"></span>
            <span className="text-sm font-semibold text-[#006B2D] uppercase tracking-wider">
              Beyond Academics
            </span>
            <span className="w-12 h-1 bg-[#FFD500] rounded"></span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Student <span className="text-[#006B2D]">Activities</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive extracurricular programs nurturing creativity, leadership, teamwork, and physical development.
          </p>
        </div>

        {/* Activities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {allActivities.map((activity, index) => {
            const Icon = Icons[activity.icon] || Icons.Activity;
            const colors = [
              'from-purple-500 to-purple-600',
              'from-pink-500 to-pink-600',
              'from-orange-500 to-orange-600',
              'from-teal-500 to-teal-600'
            ];
            
            return (
              <div 
                key={activity.id}
                className="group relative bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                {/* Image Background */}
                <div className="relative h-64">
                  <ImageWithFallback
                    src={activity.image}
                    alt={activity.title}
                    width={300}
                    height={400}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                  
                  {/* Content Overlay */}
                  <div className="absolute inset-0 p-6 flex flex-col justify-end">
                    <div className={`w-14 h-14 bg-gradient-to-br ${colors[index]} rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform shadow-lg`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">
                      {activity.title}
                    </h3>
                    <p className="text-white/90 text-sm line-clamp-2">
                      {activity.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Categories Info */}
        <div className="bg-gradient-to-br from-[#006B2D] to-[#004D20] rounded-2xl p-8 md:p-10 text-white mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#FFD500] rounded-full flex items-center justify-center mx-auto mb-4">
                <Icons.Palette className="w-8 h-8 text-[#006B2D]" />
              </div>
              <h3 className="text-xl font-bold mb-2">Creative Arts</h3>
              <p className="text-white/80 text-sm">
                Music, dance, art, and drama programs to nurture artistic talents
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#FFD500] rounded-full flex items-center justify-center mx-auto mb-4">
                <Icons.Trophy className="w-8 h-8 text-[#006B2D]" />
              </div>
              <h3 className="text-xl font-bold mb-2">Sports & Athletics</h3>
              <p className="text-white/80 text-sm">
                Various sports activities promoting fitness and teamwork
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#FFD500] rounded-full flex items-center justify-center mx-auto mb-4">
                <Icons.Users className="w-8 h-8 text-[#006B2D]" />
              </div>
              <h3 className="text-xl font-bold mb-2">Leadership & Clubs</h3>
              <p className="text-white/80 text-sm">
                Student-led clubs and leadership development opportunities
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button href="/activities" variant="primary" showArrow>
            Explore All Activities
          </Button>
        </div>
      </div>
    </section>
  );
}
