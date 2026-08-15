'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown } from 'lucide-react';
import ImageWithFallback from './ImageWithFallback';
import { schoolInfo, schoolImages } from '@/data/schoolData';

const navigation = [
  { name: 'Home', href: '/' },
  {
    name: 'About',
    href: '/about',
    submenu: [
      { name: 'Introduction', href: '/about' },
      { name: "Principal's Message", href: '/about/principal' },
      { name: 'Mission & Vision', href: '/about/mission-vision' },
      { name: 'Our Team', href: '/about/team' }
    ]
  },
  {
    name: 'Academics',
    href: '/academics',
    submenu: [
      { name: 'School Level', href: '/academics/school' },
      { name: '+2 Programs', href: '/academics/plus-two' }
    ]
  },
  { name: 'Admissions', href: '/admissions', highlighted: true },
  { name: 'Facilities', href: '/facilities' },
  {
    name: 'Activities',
    href: '/activities',
    submenu: [
      { name: 'All Activities', href: '/activities' },
      { name: 'ECA', href: '/activities#eca' },
      { name: 'Sports', href: '/activities#sports' },
      { name: 'Events', href: '/activities#events' }
    ]
  },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Contact', href: '/contact' }
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveSubmenu(null);
  }, [pathname]);

  const isActive = (href) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Top Utility Bar */}
      <div className="bg-[#004D20] text-white text-sm py-2 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-6">
              <a href={`tel:${schoolInfo.contact.phones[0]}`} className="hover:text-[#FFD500] transition-colors">
                📞 {schoolInfo.contact.phones[0]}
              </a>
              <a href={`mailto:${schoolInfo.contact.emails[0]}`} className="hover:text-[#FFD500] transition-colors">
                ✉️ {schoolInfo.contact.emails[0]}
              </a>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/admissions" className="hover:text-[#FFD500] transition-colors">
                📋 Admissions Open
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md' : 'bg-white/95 backdrop-blur-sm'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3">
              <div className="relative w-14 h-14">
                <ImageWithFallback
                  src={schoolImages.logo}
                  alt={`${schoolInfo.name} Logo`}
                  width={56}
                  height={56}
                  className="object-contain"
                  priority
                />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-bold text-[#006B2D]">{schoolInfo.name}</h1>
                <p className="text-xs text-gray-600">{schoolInfo.tagline}</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navigation.map((item) => (
                <div key={item.name} className="relative group">
                  {item.submenu ? (
                    <>
                      <button className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-1 ${
                        isActive(item.href) 
                          ? 'text-[#006B2D] bg-green-50' 
                          : 'text-gray-700 hover:text-[#006B2D] hover:bg-gray-50'
                      }`}>
                        {item.name}
                        <ChevronDown className="w-4 h-4" />
                      </button>
                      <div className="absolute top-full left-0 mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                        {item.submenu.map((subitem) => (
                          <Link
                            key={subitem.name}
                            href={subitem.href}
                            className="block px-4 py-3 text-gray-700 hover:bg-green-50 hover:text-[#006B2D] transition-colors first:rounded-t-lg last:rounded-b-lg"
                          >
                            {subitem.name}
                          </Link>
                        ))}
                      </div>
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      className={`px-4 py-2 rounded-lg font-medium transition-all ${
                        item.highlighted
                          ? 'bg-[#006B2D] text-white hover:bg-[#004D20] shadow-md'
                          : isActive(item.href)
                          ? 'text-[#006B2D] bg-green-50'
                          : 'text-gray-700 hover:text-[#006B2D] hover:bg-gray-50'
                      }`}
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-200 bg-white">
            <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
              {navigation.map((item) => (
                <div key={item.name}>
                  {item.submenu ? (
                    <>
                      <button
                        onClick={() => setActiveSubmenu(activeSubmenu === item.name ? null : item.name)}
                        className="w-full flex items-center justify-between px-4 py-3 rounded-lg text-left font-medium text-gray-700 hover:bg-gray-50"
                      >
                        {item.name}
                        <ChevronDown className={`w-4 h-4 transition-transform ${
                          activeSubmenu === item.name ? 'rotate-180' : ''
                        }`} />
                      </button>
                      {activeSubmenu === item.name && (
                        <div className="ml-4 mt-1 space-y-1">
                          {item.submenu.map((subitem) => (
                            <Link
                              key={subitem.name}
                              href={subitem.href}
                              className="block px-4 py-2 rounded-lg text-gray-600 hover:bg-green-50 hover:text-[#006B2D]"
                            >
                              {subitem.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      className={`block px-4 py-3 rounded-lg font-medium transition-colors ${
                        item.highlighted
                          ? 'bg-[#006B2D] text-white text-center'
                          : isActive(item.href)
                          ? 'text-[#006B2D] bg-green-50'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
