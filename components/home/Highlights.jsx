import * as Icons from 'lucide-react';
import { quickHighlights } from '@/data/schoolData';

export default function Highlights() {
  return (
    <section className="py-12 md:py-16 bg-white relative -mt-8 z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickHighlights.map((highlight, index) => {
            const Icon = Icons[highlight.icon] || Icons.Circle;
            
            return (
              <div 
                key={index}
                className="bg-white rounded-xl border-2 border-gray-100 p-6 hover:border-[#006B2D] hover:shadow-lg transition-all duration-300 group"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#006B2D] to-[#004D20] rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-600 mb-1">{highlight.label}</p>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{highlight.value}</h3>
                    <p className="text-sm text-gray-500">{highlight.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
