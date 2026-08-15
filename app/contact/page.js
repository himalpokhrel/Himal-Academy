import Button from '@/components/common/Button';
import * as Icons from 'lucide-react';
import { schoolInfo } from '@/data/schoolData';

export const metadata = {
  title: `Contact Us - ${schoolInfo.name}`,
  description: `Get in touch with ${schoolInfo.name}. Contact information, location, and inquiry form.`,
};

export default function ContactPage() {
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
              Get in Touch
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Contact <span className="text-[#FFD500]">Us</span>
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            We're here to answer your questions and provide information about Himal Academy
          </p>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <div className="lg:col-span-1 space-y-6">
              {/* Phone */}
              <div className="bg-[#F7FAF8] rounded-2xl p-6">
                <div className="w-14 h-14 bg-gradient-to-br from-[#006B2D] to-[#004D20] rounded-xl flex items-center justify-center mb-4">
                  <Icons.Phone className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-3 text-lg">Phone</h3>
                <div className="space-y-2">
                  {schoolInfo.contact.phones.map((phone, idx) => (
                    <a 
                      key={idx}
                      href={`tel:${phone}`}
                      className="block text-gray-600 hover:text-[#006B2D] transition-colors"
                    >
                      {phone}
                    </a>
                  ))}
                  {schoolInfo.contact.mobiles.map((mobile, idx) => (
                    <a 
                      key={idx}
                      href={`tel:${mobile}`}
                      className="block text-gray-600 hover:text-[#006B2D] transition-colors"
                    >
                      {mobile}
                    </a>
                  ))}
                </div>
              </div>

              {/* Email */}
              <div className="bg-[#F7FAF8] rounded-2xl p-6">
                <div className="w-14 h-14 bg-gradient-to-br from-[#006B2D] to-[#004D20] rounded-xl flex items-center justify-center mb-4">
                  <Icons.Mail className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-3 text-lg">Email</h3>
                <div className="space-y-2">
                  {schoolInfo.contact.emails.map((email, idx) => (
                    <a 
                      key={idx}
                      href={`mailto:${email}`}
                      className="block text-gray-600 hover:text-[#006B2D] transition-colors break-all"
                    >
                      {email}
                    </a>
                  ))}
                </div>
              </div>

              {/* WhatsApp */}
              <div className="bg-[#F7FAF8] rounded-2xl p-6">
                <div className="w-14 h-14 bg-gradient-to-br from-[#006B2D] to-[#004D20] rounded-xl flex items-center justify-center mb-4">
                  <Icons.MessageCircle className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-3 text-lg">WhatsApp</h3>
                <a 
                  href={`https://wa.me/${schoolInfo.contact.whatsapp.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-gray-600 hover:text-[#006B2D] transition-colors"
                >
                  <span>{schoolInfo.contact.whatsapp}</span>
                  <Icons.ExternalLink className="w-4 h-4" />
                </a>
              </div>

              {/* Address */}
              <div className="bg-[#F7FAF8] rounded-2xl p-6">
                <div className="w-14 h-14 bg-gradient-to-br from-[#006B2D] to-[#004D20] rounded-xl flex items-center justify-center mb-4">
                  <Icons.MapPin className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-3 text-lg">Address</h3>
                <p className="text-gray-600">
                  {schoolInfo.location.fullAddress}
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-[#F7FAF8] rounded-2xl p-8 md:p-10">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                  Send Us a Message
                </h2>
                
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#006B2D] focus:border-transparent"
                        placeholder="Your name"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        required
                        className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#006B2D] focus:border-transparent"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#006B2D] focus:border-transparent"
                        placeholder="+977 98XXXXXXXX"
                      />
                    </div>

                    <div>
                      <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-2">
                        Subject
                      </label>
                      <select
                        id="subject"
                        className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#006B2D] focus:border-transparent"
                      >
                        <option>General Inquiry</option>
                        <option>Admission Information</option>
                        <option>Academic Programs</option>
                        <option>Fee Information</option>
                        <option>Transportation</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={6}
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#006B2D] focus:border-transparent resize-none"
                      placeholder="How can we help you?"
                    ></textarea>
                  </div>

                  <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                    <p className="text-sm text-amber-800 flex items-start gap-2">
                      <Icons.Info className="w-5 h-5 flex-shrink-0 mt-0.5" />
                      <span>
                        This form is for demonstration purposes. For actual inquiries, please call or email us using the contact information provided.
                      </span>
                    </p>
                  </div>

                  <Button 
                    type="submit"
                    variant="primary"
                    icon="Send"
                    className="w-full md:w-auto"
                  >
                    Send Message
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 md:py-20 bg-[#F7FAF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Visit Our <span className="text-[#006B2D]">Campus</span>
            </h2>
            <p className="text-lg text-gray-600">
              Located in {schoolInfo.location.ward}, {schoolInfo.location.district}
            </p>
          </div>

          {/* Map Placeholder */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-lg">
            <div className="aspect-video bg-gray-200 flex items-center justify-center">
              <div className="text-center text-gray-500 p-8">
                <Icons.MapPin className="w-16 h-16 mx-auto mb-4 opacity-30" />
                <p className="text-lg font-semibold mb-2">Google Maps</p>
                <p className="text-sm">Map integration can be added here</p>
                <p className="text-xs text-gray-400 mt-2">
                  {schoolInfo.location.fullAddress}
                </p>
              </div>
            </div>
          </div>

          <div className="text-center mt-8">
            <Button 
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(schoolInfo.location.fullAddress)}`}
              variant="primary"
              external
              icon="Navigation"
            >
              Get Directions
            </Button>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Admissions', description: 'Learn about our admission process', href: '/admissions', icon: 'GraduationCap' },
              { title: 'Academics', description: 'Explore our academic programs', href: '/academics', icon: 'BookOpen' },
              { title: 'Campus Tour', description: 'Schedule a visit to our campus', href: '/contact', icon: 'MapPin' }
            ].map((link, index) => {
              const Icon = Icons[link.icon];
              return (
                <a 
                  key={index}
                  href={link.href}
                  className="group bg-[#F7FAF8] rounded-xl p-6 hover:bg-[#006B2D] transition-colors"
                >
                  <Icon className="w-10 h-10 text-[#006B2D] group-hover:text-[#FFD500] mb-4 transition-colors" />
                  <h3 className="font-bold text-gray-900 group-hover:text-white mb-2 transition-colors">
                    {link.title}
                  </h3>
                  <p className="text-gray-600 group-hover:text-white/90 text-sm transition-colors">
                    {link.description}
                  </p>
                </a>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
