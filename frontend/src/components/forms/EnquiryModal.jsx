import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { X, CheckCircle, AlertCircle, Send, MessageCircle } from 'lucide-react';
import { createEnquiry } from '../../api/client';
import siteConfig from '../../config/siteConfig';

const enquirySchema = z.object({
  name: z.string().min(2, "Full name is required"),
  phone: z.string().min(7, "Valid phone/WhatsApp number is required"),
  email: z.string().email("Valid email address is required"),
  message: z.string().min(5, "Please enter a message (minimum 5 characters)"),
  website: z.string().optional(), // Honeypot spam trap
});

export default function EnquiryModal({ puppy, isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [apiError, setApiError] = useState(null);

  // Close on Escape key press for keyboard accessibility
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      message: puppy 
        ? `Hello ${siteConfig.businessName}, I would love to enquire about adopting ${puppy.name} (${puppy.breed_name || ''}). Please share details on scheduling a private viewing.`
        : `Hello ${siteConfig.businessName}, I am inquiring about adopting a puppy.`,
      website: '',
    },
  });

  if (!isOpen) return null;

  const onSubmit = async (values) => {
    setApiError(null);
    try {
      await createEnquiry({
        ...values,
        puppy: puppy ? puppy.id : null,
        breed_interest: puppy ? puppy.breed_name : '',
        source: 'modal',
      });
      setSubmitted(true);
      reset();
    } catch (err) {
      console.error(err);
      if (err.response?.status === 429) {
        setApiError("Too many enquiries sent from your IP. Please contact us via WhatsApp directly.");
      } else {
        setApiError("Error submitting adoption enquiry. Please message us on WhatsApp or call us directly.");
      }
    }
  };

  const handleWhatsAppDirect = () => {
    const text = encodeURIComponent(
      `Hello ${siteConfig.businessName}! I am interested in adopting ${puppy?.name || 'a puppy'} (AED ${puppy?.price_aed || ''}).`
    );
    window.open(`https://wa.me/${siteConfig.whatsappNumber}?text=${text}`, '_blank');
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brown-900/60 backdrop-blur-sm animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="bg-cream-100 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-brown-200 relative animate-scaleUp">
        
        {/* Modal Header */}
        <div className="bg-brown-900 text-cream-100 px-6 py-4 flex items-center justify-between">
          <div>
            <h3 id="modal-title" className="font-serif text-lg font-bold text-white">
              Adoption Enquiry {puppy ? `for ${puppy.name}` : ''}
            </h3>
            <p className="text-xs text-apricot-300">
              {puppy ? `${puppy.breed_name} • AED ${Number(puppy.price_aed).toLocaleString()}` : `${siteConfig.businessName} Adoption Concierge`}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-cream-400 hover:text-white hover:bg-brown-800 transition-colors focus:outline-none focus:ring-2 focus:ring-cta-500"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          {submitted ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h4 className="font-serif text-2xl font-bold text-brown-900">Enquiry Received!</h4>
              <p className="text-xs text-brown-600 max-w-sm mx-auto leading-relaxed">
                Thank you for your interest. A senior adoption counselor from our Al Quoz sanctuary will review your request and reach out promptly.
              </p>
              <div className="pt-2 flex flex-col gap-2">
                <button
                  onClick={handleWhatsAppDirect}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" /> Continue Instantly on WhatsApp
                </button>
                <button
                  onClick={() => { setSubmitted(false); onClose(); }}
                  className="bg-cream-200 hover:bg-cream-300 text-brown-800 text-xs font-semibold py-2.5 px-4 rounded-xl transition-colors"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
              {apiError && (
                <div className="p-3 bg-red-50 text-red-700 text-xs rounded-xl flex items-center gap-2 border border-red-200">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{apiError}</span>
                </div>
              )}

              {/* Hidden Honeypot Field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Leave this field blank</label>
                <input
                  id="website"
                  type="text"
                  tabIndex="-1"
                  autoComplete="off"
                  {...register('website')}
                />
              </div>

              <div>
                <label htmlFor="enquiry-name" className="block text-xs font-semibold text-brown-800 mb-1">
                  Full Name *
                </label>
                <input
                  id="enquiry-name"
                  type="text"
                  placeholder="e.g. Tariq Mansoor"
                  {...register('name')}
                  className={`w-full text-xs px-3.5 py-2.5 rounded-xl border ${
                    errors.name ? 'border-red-400 focus:ring-red-400' : 'border-brown-200 focus:ring-cta-500'
                  } bg-white focus:outline-none focus:ring-2`}
                />
                {errors.name && <p className="text-[11px] text-red-600 mt-1">{errors.name.message}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="enquiry-email" className="block text-xs font-semibold text-brown-800 mb-1">
                    Email Address *
                  </label>
                  <input
                    id="enquiry-email"
                    type="email"
                    placeholder="name@domain.ae"
                    {...register('email')}
                    className={`w-full text-xs px-3.5 py-2.5 rounded-xl border ${
                      errors.email ? 'border-red-400 focus:ring-red-400' : 'border-brown-200 focus:ring-cta-500'
                    } bg-white focus:outline-none focus:ring-2`}
                  />
                  {errors.email && <p className="text-[11px] text-red-600 mt-1">{errors.email.message}</p>}
                </div>
                <div>
                  <label htmlFor="enquiry-phone" className="block text-xs font-semibold text-brown-800 mb-1">
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="enquiry-phone"
                    type="tel"
                    placeholder="+971 50 123 4567"
                    {...register('phone')}
                    className={`w-full text-xs px-3.5 py-2.5 rounded-xl border ${
                      errors.phone ? 'border-red-400 focus:ring-red-400' : 'border-brown-200 focus:ring-cta-500'
                    } bg-white focus:outline-none focus:ring-2`}
                  />
                  {errors.phone && <p className="text-[11px] text-red-600 mt-1">{errors.phone.message}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="enquiry-message" className="block text-xs font-semibold text-brown-800 mb-1">
                  Adoption Note / Viewing Request *
                </label>
                <textarea
                  id="enquiry-message"
                  rows={3}
                  {...register('message')}
                  className={`w-full text-xs px-3.5 py-2.5 rounded-xl border ${
                    errors.message ? 'border-red-400 focus:ring-red-400' : 'border-brown-200 focus:ring-cta-500'
                  } bg-white focus:outline-none focus:ring-2`}
                />
                {errors.message && <p className="text-[11px] text-red-600 mt-1">{errors.message.message}</p>}
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-cta-500 hover:bg-cta-600 text-white font-bold py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 text-xs disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Submitting Application...' : 'Send Adoption Enquiry'}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
