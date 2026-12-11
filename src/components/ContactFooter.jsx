import React, { useState } from 'react';
import { ArrowUpRight, Mail, Phone, CheckCircle2 } from 'lucide-react';
import capzantLogo from '../assets/logo2.png';

function WhatsAppIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.031 2c-5.516 0-9.969 4.38-9.969 9.766 0 1.723.457 3.404 1.325 4.885L2 22l5.502-1.418c1.432.771 3.014 1.178 4.529 1.184h.004c5.514 0 9.967-4.38 9.967-9.766 0-2.609-1.036-5.061-2.917-6.905C17.098 3.251 14.644 2 12.031 2zm5.829 13.863c-.244.674-1.417 1.292-1.953 1.367-.524.075-1.186.106-1.915-.121-.441-.137-1.008-.32-1.735-.627-3.052-1.29-5.044-4.316-5.197-4.515-.153-.199-1.249-1.628-1.249-3.105 0-1.477.791-2.203 1.072-2.504.281-.301.613-.376.817-.376.204 0 .408.002.587.011.189.01.441-.07.69.512.255.596.867 2.071.943 2.222.076.151.127.326.025.524-.102.199-.153.323-.306.498-.153.175-.321.391-.459.525-.153.149-.312.311-.134.61.178.299.79 1.275 1.696 2.063 1.166 1.015 2.149 1.33 2.455 1.48.306.15.485.125.663-.075.178-.199.765-.874.969-1.174.204-.3.408-.25.689-.15.281.1 1.785.824 2.091.974.306.15.51.224.587.349.076.125.076.723-.168 1.397z" />
    </svg>
  );
}

export default function ContactFooter() {
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    service: 'Frontend Development',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: 'f20b3d46-d018-454e-810a-ed553951e261', // <-- Web3Forms key
          subject: `New Inquiry: ${formData.service} from ${formData.name}`,
          from_name: 'Capzant Solutions Website',
          name: formData.name,
          contact: formData.contact,
          service: formData.service,
          message: formData.message,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setSubmitted(true);
        setFormData({
          name: '',
          contact: '',
          service: 'Frontend Development',
          message: '',
        });
        setTimeout(() => setSubmitted(false), 5000);
      } else {
        alert('Something went wrong. Please try again or message us on WhatsApp.');
      }
    } catch (error) {
      alert('Network error. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <footer
        id="contact"
        className="relative overflow-hidden bg-gradient-to-b from-[#071D49] via-[#051536] to-[#030D22] text-white pt-20 pb-12 lg:pt-28"
      >
        {/* Left Trust Blue Ambient Glow */}
        <div
          className="pointer-events-none absolute -left-24 top-1/3 w-[460px] h-[460px] rounded-full opacity-25 blur-[130px]"
          style={{ background: 'radial-gradient(circle, #1D92D2 0%, transparent 70%)' }}
        />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Agency Stats & Direct Contact Info */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] leading-tight">
                  Ready to grow your digital presence?
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                  Tell us about your website or marketing goals. One of our specialists will respond within 24 hours with a clear action plan.
                </p>
              </div>

              {/* Clean Stats Strip */}
              <div className="grid grid-cols-3 gap-4 py-6 border-y border-white/10">
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-white">10+</p>
                  <p className="text-xs text-slate-400 mt-1">Industries served</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-[#1AA0CD]">&lt;2s</p>
                  <p className="text-xs text-slate-400 mt-1">Avg load speed</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-white">24h</p>
                  <p className="text-xs text-slate-400 mt-1">Fast turnaround</p>
                </div>
              </div>

              {/* Direct Clickable Contact Details */}
              <div className="space-y-4">
                <a
                  href="mailto:capzantsolutions@gmail.com"
                  className="flex items-center gap-3.5 text-sm sm:text-base text-slate-200 hover:text-[#1AA0CD] transition-colors"
                >
                  <span className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-[#ffffff]" />
                  </span>
                  <span>capzantsolutions@gmail.com</span>
                </a>

                <a
                  href="https://wa.me/919477974501"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 text-sm sm:text-base text-slate-200 hover:text-[#1AA0CD] transition-colors"
                >
                  <span className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                    <WhatsAppIcon className="w-6 h-6 text-[#ffffff]" />
                  </span>
                  <span>+91 9477974501</span>
                </a>

                <a
                  href="tel:+919477974501"
                  className="flex items-center gap-3.5 text-sm sm:text-base text-slate-200 hover:text-[#1AA0CD] transition-colors"
                >
                  <span className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-[#ffffff]" />
                  </span>
                  <span>+91 9477974501</span>
                </a>
              </div>
            </div>

            {/* Right Column: Minimalist Lead Capture Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl bg-white/[0.04] border border-white/10 p-7 sm:p-10 backdrop-blur-md">
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
                  Submit a request for collaboration
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-400">
                  Fill out the quick form below and we&apos;ll get back to you promptly.
                </p>

                {submitted ? (
                  <div className="mt-8 p-6 rounded-2xl bg-[#19A8B5]/15 border border-[#19A8B5]/40 flex items-center gap-3 text-[#1AA0CD]">
                    <CheckCircle2 className="w-6 h-6 shrink-0" />
                    <p className="text-sm font-medium">
                      Thank you! Your inquiry has been received by Capzant Solutions. We will contact you shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Your full name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="mt-1 w-full bg-transparent border-b border-white/20 focus:border-[#1D92D2] py-3 text-sm text-white placeholder-slate-500 focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                          Email or Phone / WhatsApp
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="you@company.com or +91..."
                          value={formData.contact}
                          onChange={(e) => setFormData({ ...formData, name: formData.name, contact: e.target.value })}
                          className="mt-1 w-full bg-transparent border-b border-white/20 focus:border-[#1D92D2] py-3 text-sm text-white placeholder-slate-500 focus:outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                          Service Needed
                        </label>
                        <select
                          value={formData.service}
                          onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                          className="mt-1 w-full bg-[#0A2A66] border-b border-white/20 focus:border-[#1D92D2] py-3 text-sm text-white focus:outline-none transition-colors"
                        >
                          <option value="Frontend Development">Frontend Development</option>
                          <option value="Digital Marketing">Digital Marketing</option>
                          <option value="Social Media Management">Social Media Management</option>
                          <option value="IT Support">IT Support</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Message
                      </label>
                      <textarea
                        rows={3}
                        required
                        placeholder="Tell us about your project, timeline, or budget..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="mt-1 w-full bg-transparent border-b border-white/20 focus:border-[#1D92D2] py-3 text-sm text-white placeholder-slate-500 focus:outline-none transition-colors resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="group inline-flex items-center gap-3 bg-[#1D92D2] hover:bg-[#1AA0CD] disabled:opacity-60 text-white font-semibold text-sm pl-7 pr-3 py-3 rounded-full transition-all duration-300 shadow-[0_10px_30px_rgba(29,146,210,0.35)]"
                    >
                      <span>{loading ? 'Sending...' : 'Schedule a Consultation'}</span>
                      <span className="w-8 h-8 rounded-full bg-black/20 flex items-center justify-center">
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Bottom Footer Bar */}
          <div className="mt-20 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
            {/* Brand Wordmark */}
            <div className="flex items-center gap-2.5">
              <img
                src={capzantLogo}
                alt="Capzant Solutions Logo"
                className="h-15 w-auto object-contain"
              />
              
            </div>

            {/* Quick Links */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
              <a href="#services" className="hover:text-white transition-colors">Services</a>
              <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
              <a href="#work" className="hover:text-white transition-colors">Work</a>
              <a href="#testimonials" className="hover:text-white transition-colors">Testimonials</a>
            </div>

            {/* Social Links (Replace # with your official Capzant Solutions profile URLs) */}
            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/capzantsolutions?avpt=b2RmNjJwZzk0NXV5"
                aria-label="Capzant Solutions Instagram"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#1D92D2] border border-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>

              <a
                href="https://www.linkedin.com/company/capzantsolutions/"
                aria-label="Capzant Solutions LinkedIn"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#1D92D2] border border-white/10 flex items-center justify-center text-neutral-300 hover:text-white transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>

              <a
                href="https://www.facebook.com/profile.php?id=61597103800127"
                aria-label="Capzant Solutions Facebook"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#1D92D2] border border-white/10 flex items-center justify-center text-neutral-300 hover:text-white transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
                </svg>
              </a>
            </div>
          </div>

          <p className="mt-8 text-center text-[11px] text-slate-500">
            © {new Date().getFullYear()} Capzant Solutions. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Floating WhatsApp Quick-Inquiry Button (Bottom-Right) */}
      <a
        href="https://wa.me/919477974501?text=Hi%20Capzant%20Solutions%2C%20I%27d%20like%20to%20discuss%20a%20project!"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 group flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1EBE5D] text-white px-4 py-3.5 rounded-full shadow-[0_12px_30px_rgba(37,211,102,0.4)] transition-all duration-300 hover:scale-105"
      >
        <WhatsAppIcon className="w-6 h-6 text-white" />
        <span className="hidden sm:inline text-xs font-bold pr-1">Chat on WhatsApp</span>
      </a>
    </>
  );
}