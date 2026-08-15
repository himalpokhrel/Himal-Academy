'use client';

import Link from 'next/link';
import * as Icons from 'lucide-react';

/**
 * Reusable button component with multiple variants
 * Accepts icon names as strings to avoid Server → Client component serialization issues
 */
export default function Button({ 
  children, 
  href, 
  variant = 'primary', 
  icon,  // String name of icon (e.g., "Phone", "Mail", "Download")
  showArrow = false,
  className = '',
  onClick,
  type = 'button',
  disabled = false,
  external = false
}) {
  const baseClasses = 'inline-flex items-center justify-center gap-2 font-semibold px-6 py-3 rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-[#006B2D] hover:bg-[#004D20] text-white shadow-md hover:shadow-lg',
    secondary: 'bg-white hover:bg-gray-50 text-[#006B2D] border-2 border-[#006B2D]',
    accent: 'bg-[#FFD500] hover:bg-[#E6C000] text-gray-900 shadow-md hover:shadow-lg',
    outline: 'bg-transparent hover:bg-gray-50 text-gray-700 border-2 border-gray-300 hover:border-gray-400',
    ghost: 'bg-transparent hover:bg-gray-100 text-gray-700'
  };

  const classes = `${baseClasses} ${variants[variant]} ${className}`;

  // Resolve icon component from string name
  const IconComponent = icon && Icons[icon] ? Icons[icon] : null;

  const content = (
    <>
      {IconComponent && <IconComponent className="w-5 h-5" />}
      {children}
      {showArrow && <Icons.ArrowRight className="w-5 h-5" />}
    </>
  );

  if (href) {
    if (external) {
      return (
        <a 
          href={href} 
          className={classes}
          target="_blank"
          rel="noopener noreferrer"
        >
          {content}
        </a>
      );
    }
    
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button 
      type={type} 
      className={classes} 
      onClick={onClick}
      disabled={disabled}
    >
      {content}
    </button>
  );
}
