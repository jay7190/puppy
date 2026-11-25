import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { 
  MapPin, Phone, Mail, Clock, MessageCircle, Send, CheckCircle2, AlertCircle 
} from 'lucide-react';
import { createEnquiry } from '../api/client';
import siteConfig from '../config/siteConfig';
import SEOHead from '../components/common/SEOHead';

const contactSchema = z.object({
  name: z.string().min(2, "Full name is required"),
  phone: z.string().min(7, "Valid phone/WhatsApp number is required"),
  email: z.string().email("Valid email address is required"),
  breed_interest: z.string().optional(),
  message: z.string().min(5, "Please enter your message (min 5 characters)"),
  website: z.string().optional(), // Honeypot spam trap
});

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [apiError, setApiError] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      breed_interest: '',
      message: '',
      website: '',
    },
  });

  const onSubmit = async (data) => {
    setApiError(null);
    try {
      await createEnquiry({
        ...data,
        source: 'website_form',
      });
      setSubmitted(true);
      reset();
    } catch (err) {
      console.error(err);
      if (err.response?.status === 429) {
        setApiError("Too many inquiries sent from your IP. Please message us on WhatsApp directly.");
      } else {
        setApiError("Error submitting inquiry. Please call us or reach out via WhatsApp.");
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <SEOHead
        title="Contact & Showroom Location"
        description="Book a private viewing at our Al Quoz showroom in Dubai or get in touch with our pet adoption counselors via WhatsApp."
      />

      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-cta-500">
          Get in Touch
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-brown-900">
          Visit Our Dubai Sanctuary or Speak with Concierge
        </h1>
        <p className="text-brown-600 text-xs sm:text-sm leading-relaxed">
          We welcome families 7 days a week by appointment at our private viewing lounge in Al Quoz, Dubai.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Contact Info (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-brown-900 text-white p-8 rounded-3xl border border-brown-800 space-y-6">
            <h3 className="font-serif text-2xl font-bold text-white">Sanctuary Details</h3>
            
            <ul className="space-y-4 text-xs text-cream-300">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-apricot-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block mb-0.5">Physical Sanctuary Lounge</strong>
                  <span>{siteConfig.address}</span>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-apricot-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block mb-0.5">Telephone Concierge</strong>
                  <span>{siteConfig.phone} (Landline)</span>
                  <span className="block">{siteConfig.whatsappDisplay} (Mobile / WhatsApp)</span>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-apricot-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block mb-0.5">Email Inquiries</strong>
                  <span>{siteConfig.email}</span>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-apricot-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block mb-0.5">Visiting Hours</strong>
                  <span>{siteConfig.openingHours}</span>
                </div>
              </li>
            </ul>

            <div className="pt-4 border-t border-brown-800">
              <a
                href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent("Hello PawNest Dubai, I would like to book a private viewing.")}`}
                target="_blank"
                rel="noreferrer"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-4 rounded-xl flex items-center justify-center gap-2 text-xs transition-colors shadow-sm"
              >
                <MessageCircle className="w-4 h-4" /> Message on WhatsApp Now
              </a>
            </div>
          </div>

          {/* Interactive Map Embed */}
          <div className="bg-white rounded-3xl overflow-hidden border border-brown-100 shadow-soft p-2">
            <iframe
              title="PawNest Dubai Showroom Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115582.43632940259!2d55.15410123555239!3d25.132800049449033!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f6a55b382103f%3A0xe5ebfb566373b5d1!2sAl%20Quoz%20-%20Dubai!5e0!3m2!1sen!2sae!4v1700000000000!5m2!1sen!2sae"
              width="100%"
              height="200"
              style={{ border: 0, borderRadius: '1rem' }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>

        {/* Enquiry Form (7 cols) */}
        <div className="lg:col-span-7">
          <div className="bg-white p-8 rounded-3xl border border-brown-100 shadow-soft">
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-brown-900">Message Received</h3>
                <p className="text-xs text-brown-600 max-w-sm mx-auto">
                  Thank you for contacting PawNest Dubai. Our adoption concierge will get back to you shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-xs font-bold text-cta-500 underline"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
                <h3 className="font-serif text-2xl font-bold text-brown-900 mb-2">
                  Send Us a Direct Message
                </h3>

                {apiError && (
                  <div className="p-3 bg-red-50 text-red-700 text-xs rounded-xl flex items-center gap-2 border border-red-200">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{apiError}</span>
                  </div>
                )}

                {/* Honeypot */}
                <div className="hidden" aria-hidden="true">
                  <input type="text" tabIndex="-1" {...register('website')} />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-brown-800 mb-1">Full Name *</label>
                  <input
                    type="text"
                    placeholder="e.g. Tariq Mansoor"
                    {...register('name')}
                    className={`w-full text-xs px-3.5 py-2.5 rounded-xl border ${
                      errors.name ? 'border-red-400' : 'border-brown-200'
                    } bg-cream-50 focus:outline-none focus:ring-2 focus:ring-cta-500`}
                  />
                  {errors.name && <p className="text-[11px] text-red-600 mt-1">{errors.name.message}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-brown-800 mb-1">Email *</label>
                    <input
                      type="email"
                      placeholder="tariq@example.ae"
                      {...register('email')}
                      className={`w-full text-xs px-3.5 py-2.5 rounded-xl border ${
                        errors.email ? 'border-red-400' : 'border-brown-200'
                      } bg-cream-50 focus:outline-none focus:ring-2 focus:ring-cta-500`}
                    />
                    {errors.email && <p className="text-[11px] text-red-600 mt-1">{errors.email.message}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-brown-800 mb-1">Phone / WhatsApp *</label>
                    <input
                      type="tel"
                      placeholder="+971 50 000 0000"
                      {...register('phone')}
                      className={`w-full text-xs px-3.5 py-2.5 rounded-xl border ${
                        errors.phone ? 'border-red-400' : 'border-brown-200'
                      } bg-cream-50 focus:outline-none focus:ring-2 focus:ring-cta-500`}
                    />
                    {errors.phone && <p className="text-[11px] text-red-600 mt-1">{errors.phone.message}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-brown-800 mb-1">Breed Interest</label>
                  <input
                    type="text"
                    placeholder="e.g. French Bulldog, Maltipoo, etc."
                    {...register('breed_interest')}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-brown-200 bg-cream-50 focus:outline-none focus:ring-2 focus:ring-cta-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-brown-800 mb-1">Message / Viewing Request *</label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your home environment, questions, or preferred date to visit the Al Quoz showroom..."
                    {...register('message')}
                    className={`w-full text-xs px-3.5 py-2.5 rounded-xl border ${
                      errors.message ? 'border-red-400' : 'border-brown-200'
                    } bg-cream-50 focus:outline-none focus:ring-2 focus:ring-cta-500`}
                  />
                  {errors.message && <p className="text-[11px] text-red-600 mt-1">{errors.message.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-cta-500 hover:bg-cta-600 text-white font-bold py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 text-xs disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Sending...' : 'Send Message to Concierge'}</span>
                </button>
              </form>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
