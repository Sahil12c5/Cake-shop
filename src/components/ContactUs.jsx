import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { SHOP_INFO } from '../data/shopData';

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Please provide your name';
    if (!formData.phone.trim()) {
      newErrors.phone = 'Please provide your phone number';
    } else if (!/^[0-9+() -]{7,18}$/.test(formData.phone.trim())) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Please provide your email address';
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email format';
    }
    if (!formData.message.trim()) newErrors.message = 'Please enter your message';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      try {
        confetti({
          particleCount: 70,
          spread: 60,
          origin: { y: 0.6 },
          colors: ['#3b2219', '#f5b335', '#fb7185']
        });
      } catch (err) {}
    }, 500);
  };

  return (
    <section id="contact" className="py-16 bg-white border-t border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-10 text-center max-w-xl mx-auto">
          <h2 className="font-handwriting text-4xl sm:text-5xl font-bold text-zinc-900 tracking-wide">
            Store Locator & Contact Us
          </h2>
          <p className="text-zinc-600 text-sm mt-2">
            Reach out for party orders, custom 3D cakes, or visit any of our neighborhood outlets.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Form */}
          <div className="lg:col-span-7 bg-[#faf7f2] p-8 rounded-3xl border border-zinc-200 shadow-sm">
            {isSubmitted ? (
              <div className="py-10 text-center flex flex-col items-center">
                <CheckCircle2 className="w-14 h-14 text-emerald-600 mb-3" />
                <h3 className="font-handwriting text-3xl font-bold text-zinc-900">
                  Thank You, {formData.name}!
                </h3>
                <p className="text-zinc-600 text-sm mt-1 max-w-md">
                  We have received your cake inquiry. Our team will contact you shortly on your phone/email.
                </p>
                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({ name: '', phone: '', email: '', message: '' });
                  }}
                  className="mt-6 px-6 py-2 rounded-full bg-[#3b2219] text-white text-xs font-bold uppercase tracking-wider"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-zinc-300 text-zinc-900 text-sm focus:outline-none focus:border-[#3b2219]"
                    />
                    {errors.name && <p className="text-xs text-rose-500 mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g. +91 98200 12345"
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-zinc-300 text-zinc-900 text-sm focus:outline-none focus:border-[#3b2219]"
                    />
                    {errors.phone && <p className="text-xs text-rose-500 mt-1">{errors.phone}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. rahul@example.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-zinc-300 text-zinc-900 text-sm focus:outline-none focus:border-[#3b2219]"
                  />
                  {errors.email && <p className="text-xs text-rose-500 mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1.5">
                    Your Message / Cake Requirement *
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about the occasion, date, delivery address, or 3D theme..."
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-zinc-300 text-zinc-900 text-sm focus:outline-none focus:border-[#3b2219]"
                  />
                  {errors.message && <p className="text-xs text-rose-500 mt-1">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-xl bg-brownie-yellow hover:bg-brownie-yellowHover text-brownie-header font-bold text-sm tracking-wide uppercase shadow-sm transition-all cursor-pointer"
                >
                  {isSubmitting ? 'Sending...' : 'Submit Inquiry'}
                </button>
              </form>
            )}
          </div>

          {/* Details & Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#faf7f2] p-6 rounded-3xl border border-zinc-200 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brownie-header shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-zinc-900 uppercase tracking-wider">Main Flagship Store</h4>
                  <p className="text-sm text-zinc-700 mt-0.5">{SHOP_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-brownie-header shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-zinc-900 uppercase tracking-wider">Call Directly</h4>
                  <a href={`tel:${SHOP_INFO.phoneDial}`} className="text-sm font-semibold text-zinc-900 hover:text-amber-800">
                    {SHOP_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-brownie-header shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-zinc-900 uppercase tracking-wider">Store Timings</h4>
                  <p className="text-xs text-zinc-700">{SHOP_INFO.hours.weekdays}</p>
                  <p className="text-xs text-zinc-700">{SHOP_INFO.hours.weekends}</p>
                </div>
              </div>
            </div>

            {/* Embedded Google Map Placeholder */}
            <div className="rounded-3xl overflow-hidden border border-zinc-200 h-64 bg-zinc-100 shadow-sm">
              <iframe
                title="Brownie Point Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.441484252656!2d72.8336!3d19.0601!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c91130392c07%3A0x8670860882e3794!2sBandra%20West%2C%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1650000000000!5m2!1sen!2sin"
                className="w-full h-full border-0"
                loading="lazy"
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
