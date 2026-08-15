import Button from '../common/Button';
import ImageWithFallback from '../common/ImageWithFallback';
import { galleryImages } from '@/data/galleryData';

export default function GalleryPreview() {
  // Get a selection of images from different categories
  const previewImages = galleryImages.slice(0, 6);

  return (
    <section className="py-16 md:py-20 lg:py-24 bg-[#F7FAF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-sm font-semibold text-[#006B2D] uppercase tracking-wider">
            Campus Life
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-3 mb-4">
            Glimpses of <span className="text-[#006B2D]">Himal Academy</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Experience the vibrant life at our campus through moments captured in time.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
          {previewImages.map((image, index) => {
            // Create varied heights for visual interest
            const heights = ['h-64', 'h-80', 'h-64', 'h-80', 'h-72', 'h-72'];
            
            return (
              <div 
                key={image.id}
                className={`relative group overflow-hidden rounded-xl ${heights[index]} ${
                  index === 1 || index === 3 ? 'md:row-span-2' : ''
                }`}
              >
                <ImageWithFallback
                  src={image.src}
                  alt={image.alt}
                  width={400}
                  height={500}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                
                {/* Overlay with title */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="text-white font-semibold">{image.title}</p>
                    <p className="text-white/80 text-sm capitalize">{image.category}</p>
                  </div>
                </div>

                {/* Category Badge */}
                <div className="absolute top-4 left-4 bg-[#006B2D]/90 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full capitalize">
                  {image.category}
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button href="/gallery" variant="primary" showArrow>
            View Full Gallery
          </Button>
        </div>
      </div>
    </section>
  );
}
