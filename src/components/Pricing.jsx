import React, { useState } from 'react';
import { Check, ArrowUpRight, Globe, Layers } from 'lucide-react';

const addOnPlans = [
  {
    title: 'Social Media Management',
    price: '₹2,000 – ₹3,000',
    unit: '/ month',
    tag: 'Content & Reach',
    description: 'Consistent posts, brand templates, captions, and profile upkeep across key channels.',
    features: [
      'Monthly content calendar & post designs',
      'Instagram, Facebook & LinkedIn updates',
      'Caption writing & audience engagement',
    ],
  },
  {
    title: 'Basic Digital Marketing',
    price: '₹4,000 – ₹8,000',
    unit: '/ month',
    tag: 'Leads & Ads',
    description: 'Starter ad campaign setup and lead-focused optimization for local and growing brands.',
    features: [
      'Google or Meta starter ad campaign setup',
      'Audience targeting & inquiry tracking',
      'Performance check-ins & refinement',
    ],
  },
  {
    title: 'Basic IT Support',
    price: '₹4,000 – ₹9,000',
    unit: '/ month',
    tag: 'Uptime & Care',
    description: 'Dependable website care, technical troubleshooting, backups, and routine maintenance.',
    features: [
      'Website bug fixes, updates & backups',
      'Hosting, domain & SSL assistance',
      'Priority email & WhatsApp tech help',
    ],
  },
];

export default function Pricing() {
  const [region, setRegion] = useState('IN'); // 'IN' for INR starter packages, 'GLOBAL' for international quote

  return (
    <section id="pricing" className="bg-[#F5F8FC] pt-20 pb-10 lg:pt-28 lg:pb-14">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header + Currency/Scope Toggle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#1D92D2] mb-2">
              Transparent Starter Packages
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] text-[#05235A]">
              Launch fast without <span className="text-[#1D92D2]">agency bloat</span>
            </h2>
          </div>

          {/* Toggle Switch: India Starter vs Custom Global */}
          <div className="inline-flex items-center p-1.5 rounded-full bg-white border border-[#05235A]/10 shadow-sm self-start">
            <button
              onClick={() => setRegion('IN')}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                region === 'IN'
                  ? 'bg-[#05235A] text-white shadow'
                  : 'text-[#0A2A66]/70 hover:text-[#05235A]'
              }`}
            >
              Starter Plans (INR ₹)
            </button>
            <button
              onClick={() => setRegion('GLOBAL')}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                region === 'GLOBAL'
                  ? 'bg-[#1D92D2] text-white shadow'
                  : 'text-[#0A2A66]/70 hover:text-[#05235A]'
              }`}
            >
              Custom & International
            </button>
          </div>
        </div>

        {/* Pricing Strip Cards */}
        {region === 'IN' ? (
          <div className="space-y-8 mt-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Package 1: Starter Business Website */}
              <div className="rounded-3xl bg-white border border-[#05235A]/10 p-8 shadow-[0_12px_36px_rgba(5,35,90,0.04)] hover:border-[#1D92D2]/50 transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="px-3 py-1 rounded-full bg-[#1D92D2]/10 text-[#1257A6] text-xs font-bold">
                      Best for New Businesses
                    </span>
                    <span className="text-xs font-semibold text-[#0A2A66]/55">3–5 Days Delivery</span>
                  </div>

                  <h3 className="mt-5 text-2xl font-bold text-[#05235A]">
                    Starter Business Website
                  </h3>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-3xl sm:text-4xl font-extrabold text-[#1D92D2]">
                      Under ₹3,000
                    </span>
                    <span className="text-xs text-[#0A2A66]/60 font-medium">/ one-time build</span>
                  </div>

                  <p className="mt-3 text-sm text-[#0A2A66]/75">
                    Clean, responsive single-page or starter site with mobile optimization and direct lead capture.
                  </p>

                  <ul className="mt-6 space-y-3 text-sm text-[#05235A]/85">
                    {[
                      '100% Mobile-Responsive Modern Layout',
                      'Direct WhatsApp & Contact Form Integration',
                      'Fast-Loading Clean HTML/CSS/React Build',
                      'Basic Deployment & Domain Connection Support',
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-2.5">
                        <Check className="w-4 h-4 text-[#19A8B5] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#contact"
                  className="mt-8 w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#05235A] hover:bg-[#1D92D2] text-white text-sm font-semibold transition-colors"
                >
                  <span>Choose Starter Plan</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>

              {/* Package 2: Growth Business Website */}
              <div className="relative rounded-3xl bg-white border-2 border-[#1D92D2] p-8 shadow-[0_20px_50px_rgba(29,146,210,0.14)] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="px-3 py-1 rounded-full bg-[#1D92D2]/15 text-[#1257A6] text-xs font-bold">
                      Most Popular
                    </span>
                    <span className="text-xs font-semibold text-[#0A2A66]/55">5–7 Days Delivery</span>
                  </div>

                  <h3 className="mt-5 text-2xl font-bold text-[#05235A]">
                    Growth Business Website
                  </h3>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-3xl sm:text-4xl font-extrabold text-[#05235A]">
                      Under ₹5,000
                    </span>
                    <span className="text-xs text-[#0A2A66]/60 font-medium">/ one-time build</span>
                  </div>

                  <p className="mt-3 text-sm text-[#0A2A66]/75">
                    Multi-page custom frontend website with foundational SEO, ultra-fast load speeds, and social media integration.
                  </p>

                  <ul className="mt-6 space-y-3 text-sm text-[#05235A]/85">
                    {[
                      'Multi-Page Custom Frontend Website (Up to 5 Pages)',
                      'On-Page Basic SEO Setup & Meta Tags',
                      'Sub-2-Second Speed Optimization',
                      'Social Media, Google Maps & WhatsApp Integration',
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-2.5">
                        <Check className="w-4 h-4 text-[#19A8B5] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#contact"
                  className="mt-8 w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#1D92D2] hover:bg-[#05235A] text-white text-sm font-semibold transition-colors"
                >
                  <span>Choose Growth Plan</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Service & Support Starter Pricing Strip */}
            <div className="rounded-3xl bg-white border border-[#05235A]/10 p-6 sm:p-8 shadow-[0_12px_36px_rgba(5,35,90,0.04)]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-6 border-b border-[#05235A]/10">
                <div className="flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-xl bg-[#1D92D2]/12 text-[#1257A6] flex items-center justify-center">
                    <Layers className="w-4 h-4" />
                  </span>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#05235A]">
                      Marketing, Social &amp; IT Support Packages
                    </h3>
                    <p className="text-xs text-[#0A2A66]/65">
                      Flexible add-ons or standalone starter plans to pair with your website
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
                {addOnPlans.map((plan) => (
                  <div
                    key={plan.title}
                    className="rounded-2xl bg-[#F5F8FC] border border-[#05235A]/8 p-6 flex flex-col justify-between"
                  >
                    <div>
                      <span className="inline-block px-2.5 py-1 rounded-full bg-[#1D92D2]/12 text-[#1257A6] text-[11px] font-bold">
                        {plan.tag}
                      </span>
                      <h4 className="mt-4 text-lg font-bold text-[#05235A]">{plan.title}</h4>
                      <div className="mt-1.5 flex items-baseline gap-1.5">
                        <span className="text-2xl font-extrabold text-[#1D92D2]">
                          {plan.price}
                        </span>
                        <span className="text-xs text-[#0A2A66]/60 font-medium">{plan.unit}</span>
                      </div>
                      <p className="mt-2.5 text-xs sm:text-sm text-[#0A2A66]/75 leading-relaxed">
                        {plan.description}
                      </p>

                      <ul className="mt-4 space-y-2 text-xs sm:text-sm text-[#05235A]/85">
                        {plan.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2">
                            <Check className="w-4 h-4 text-[#19A8B5] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href="#contact"
                      className="mt-6 w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-[#05235A] hover:bg-[#1D92D2] text-white text-xs sm:text-sm font-semibold transition-colors"
                    >
                      <span>Inquire Now</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* Custom Enterprise & International Card */
          <div className="mt-10 rounded-3xl bg-[#051536] text-white p-8 sm:p-10 border border-white/10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1D92D2]/20 text-[#1AA0CD] text-xs font-bold">
                <Globe className="w-3.5 h-3.5" />
                Global & Enterprise Solutions
              </div>
              <h3 className="mt-4 text-2xl sm:text-3xl font-bold">
                Custom Web Apps, Full-Funnel Ads & Retainers
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                Need a custom React web application, e-commerce store, or monthly Google & Meta ad management billed in USD/EUR/GBP? We tailor transparent milestone quotes to your exact scope.
              </p>
            </div>
            <a
              href="#contact"
              className="shrink-0 inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#1D92D2] hover:bg-[#19A8B5] text-white text-sm font-bold transition-colors"
            >
              <span>Request Custom Quote</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        )}

        {/* Footnote */}
        <p className="mt-5 text-center text-xs text-[#0A2A66]/65">
          * Custom enterprise builds, e-commerce setups, and international quotes (USD/GBP/EUR) are also available upon request.
        </p>
      </div>
    </section>
  );
}