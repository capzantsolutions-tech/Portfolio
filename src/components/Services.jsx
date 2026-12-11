import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import capzantLogo from '../assets/c-logo2-nobg.png';

const servicesData = [
  {
    num: '01',
    title: 'Frontend Development',
    description:
      'Custom, mobile-first, fast-loading business websites built with modern tech stacks (React, HTML, CSS).',
    badge: 'Sub-2s Speed',
  },
  {
    num: '02',
    title: 'Digital Marketing',
    description:
      'ROI-focused Google and Meta ad campaigns designed to generate qualified leads and sales.',
    badge: 'High ROAS',
  },
  {
    num: '03',
    title: 'Social Media Management',
    description:
      'Strategic content creation, page growth, and brand storytelling across Instagram, LinkedIn, and Facebook.',
    badge: 'Brand Growth',
  },
  {
    num: '04',
    title: 'IT Support',
    description:
      'Reliable website maintenance, bug fixes, hosting setup, and ongoing technical support.',
    badge: '24/7 Care',
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-gradient-to-b from-[#051536] via-[#0A2A66] to-[#051536] text-white py-20 lg:py-28"
    >
      {/* Subtle Trust Blue & Aqua Ambient Glow in Top-Right */}
      <div
        className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[520px] rounded-full opacity-25 blur-[130px]"
        style={{ background: 'radial-gradient(circle, #1D92D2 0%, transparent 70%)' }}
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Standalone Logo & Bottom CTA */}
          <div className="lg:col-span-4 flex flex-col justify-between h-full space-y-10">
            <img
              src={capzantLogo}
              alt="Capzant Solutions Logo"
              className="h-40 w-auto object-contain self-start"
            />

            <div className="hidden lg:block pt-32">
              <a
                href="#pricing"
                className="group inline-flex items-center gap-3 px-6 py-3.5 rounded-full border border-white/20 hover:border-[#1D92D2] bg-white/5 hover:bg-[#1D92D2] text-sm font-semibold text-white transition-all duration-300"
              >
                <span>Explore Services</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Section Header + 4-Card Bento Grid */}
          <div className="lg:col-span-8">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] leading-[1.12]">
              Capzant Solutions&apos; main areas of work
            </h2>
            <p className="mt-4 text-slate-300 text-base sm:text-lg max-w-xl leading-relaxed">
              From affordable, high-speed websites to full-funnel digital growth, we provide tailored solutions for your business.
            </p>

            {/* 4-Card Bento Grid */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {servicesData.map((service) => (
                <div
                  key={service.num}
                  className="group relative rounded-3xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-[#1AA0CD]/50 p-7 transition-all duration-300"
                >
                  <div className="flex items-center justify-between">
                    {/* Numbered Trust Blue Circle Badge */}
                    <span className="w-10 h-10 rounded-full bg-[#1D92D2] text-white text-xs font-extrabold flex items-center justify-center shadow-[0_0_20px_rgba(29,146,210,0.45)]">
                      {service.num}
                    </span>
                    <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-white/5 text-[#1AA0CD] border border-white/10">
                      {service.badge}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-white group-hover:text-[#1AA0CD] transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Mobile CTA */}
            <div className="mt-8 lg:hidden">
              <a
                href="#pricing"
                className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full border border-white/20 bg-white/5 text-sm font-semibold text-white"
              >
                <span>Explore Services</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}