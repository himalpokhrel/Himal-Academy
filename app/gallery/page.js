'use client';

import { useState } from 'react';
import ImageWithFallback from '@/components/common/ImageWithFallback';
import Lightbox from '@/components/gallery/Lightbox';
import { galleryCategories, galleryImages, getImagesByCategory } from '@/data/galleryData';

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const filteredImages = getImagesByCategory(activeCategory);

  const openLightbox = (index) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <main>
      {/* Page Header */}
      <section className="relative bg-gradient-to-br from-[#006B2D] to-[#004D20] py-20 md:py-28">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#FFD500] rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-[#FFD500]/20 backdrop-blur-sm text-[#FFD500] px-4 py-2 rounded-full mb-6">
            <span className="text-sm font-semibold uppercase tracking-wider">
              Campus Life
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Photo <span className="text-[#FFD500]">Gallery</span>
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Glimpses of life, learning, and memorable moments at Himal Academy
          </p>
        </div>
      </section>

      {/* Category Filters */}
      <section className="py-8 bg-white border-b-2 border-gray-100 sticky top-20 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            {galleryCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-2 rounded-lg font-medium transition-all ${
                  activeCategory === category.id
                    ? 'bg-[#006B2D] text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 md:py-20 bg-[#F7FAF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredImages.map((image, index) => (
              <div 
                key={image.id}
                className="group relative aspect-square overflow-hidden rounded-xl cursor-pointer bg-gray-200"
                onClick={() => openLightbox(index)}
              >
                <ImageWithFallback
                  src={image.src}
                  alt={image.alt}
                  width={400}
                  height={400}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="text-white font-semibold text-sm">{image.title}</p>
                    <p className="text-white/80 text-xs capitalize">{image.category}</p>
                  </div>
                </div>

                {/* Category Badge */}
                <div className="absolute top-2 left-2 bg-[#006B2D]/90 backdrop-blur-sm text-white text-xs px-2 py-1 rounded capitalize">
                  {image.category}
                </div>
              </div>
            ))}
          </div>

          {filteredImages.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No images in this category yet.</p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {lightboxOpen && (
        <Lightbox
          images={filteredImages}
          initialIndex={lightboxIndex}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </main>
  );
}
