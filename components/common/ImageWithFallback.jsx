'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ImageOff } from 'lucide-react';

/**
 * Image component with fallback for missing images
 * Shows a placeholder with icon when image fails to load
 */
export default function ImageWithFallback({ 
  src, 
  alt, 
  fill = false,
  width,
  height,
  className = '',
  priority = false,
  sizes,
  fallbackIcon: FallbackIcon = ImageOff,
  fallbackText = 'Image coming soon'
}) {
  const [error, setError] = useState(false);

  if (error || !src) {
    return (
      <div className={`bg-gray-100 flex flex-col items-center justify-center ${className}`}>
        <FallbackIcon className="w-12 h-12 text-gray-400 mb-2" />
        <p className="text-sm text-gray-500">{fallbackText}</p>
      </div>
    );
  }

  const imageProps = {
    src,
    alt,
    className,
    onError: () => setError(true),
    priority,
    sizes,
  };

  if (fill) {
    return <Image {...imageProps} fill style={{ objectFit: 'cover' }} />;
  }

  return <Image {...imageProps} width={width} height={height} />;
}
