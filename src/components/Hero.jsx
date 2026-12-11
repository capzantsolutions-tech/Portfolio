import React from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import heroBgImage from '../assets/hero3.jpg';

export default function Hero() {
  return (
    <section className="relative w-full min-h-[760px] lg:min-h-[840px] overflow-hidden bg-gradient-to-br from-[#F7FAFE] via-[#EBF3FC] to-[#DCECF9] flex flex-col justify-between pt-24 lg:pt-28 pb-10 lg:pb-14">
      {/* Ambient Brand Blue Glow Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 55% 75%, rgba(29, 146, 210, 0.22) 0%, rgba(25, 168, 181, 0.14) 45%, transparent 75%)',
        }}
      />

      {/* Full-Bleed Hero Wallpaper Background */}
      <img
        src={heroBgImage}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center z-0 select-none opacity-70"
      />

      {/* Main Content Overlay */}
      <div className="relative z-10 w-full max-w-[1380px] mx-auto px-6 sm:px-10 flex-1 flex flex-col justify-between">
        {/* Top Row: Left Headline + Right Subheadline & Connected Dual-Pill CTA */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start pt-4 lg:pt-8">
          {/* Left Headline */}
          <div className="lg:col-span-7">
            <h1 className="text-4xl sm:text-5xl lg:text-[64px] font-medium tracking-[-0.035em] leading-[1.06] text-[#05235A]">
              Websites &amp; marketing that{' '}
              <span className="text-[#ffffff] font-semibold">
                deliver measurable results,
              </span>{' '}
              not just reports
            </h1>
          </div>

          {/* Right Subheadline & Connected Dual-Pill CTA */}
          <div className="lg:col-span-5 lg:pt-2 flex flex-col items-start lg:pl-16">
            <p className="text-[13px] sm:text-[14px] text-[#0A2A66]/75 leading-[1.55] max-w-[330px]">
              <strong>We design fast, high-converting websites, run targeted digital campaigns and provide IT Support that grow your business globally.</strong>
            </p>

            {/* Connected Dual-Pill CTA */}
            <a
              href="#contact"
              className="mt-6 group inline-flex items-center focus:outline-none"
            >
              <span className="bg-[#05235A] group-hover:bg-[#0A2A66] text-white text-xs sm:text-[13px] font-medium px-8 py-4 rounded-full transition-colors duration-300 shadow-md ">
                Book a Free Strategy Call
              </span>
              <span className="-ml-1.5 w-12 h-12 rounded-full bg-[#05235A] group-hover:bg-[#1D92D2] text-white flex items-center justify-center transition-all duration-300 shadow-md">
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </span>
            </a>
          </div>
        </div>

        {/* Bottom Row: Left "Our Team" Card + Center "Our Services" Glass Pill + Right "20+ industries" */}
        <div className="mt-16 lg:mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          {/* Bottom-Left Floating Card: "Our Team" (Glassmorphism Outer Frame) */}
          <div className="lg:col-span-3 flex justify-center lg:justify-start">
            <a
              href="#work"
              className="block w-full max-w-[235px] rounded-[22px] bg-white/30 backdrop-blur-md border border-white/50 p-3 shadow-[0_18px_45px_rgba(5,35,90,0.08)] hover:bg-white/40 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative h-[112px] rounded-[14px] overflow-hidden bg-gradient-to-br from-[#05235A] via-[#1257A6] to-[#19A8B5] p-3 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded-full bg-white/15 text-white text-[9px] font-semibold tracking-wider uppercase backdrop-blur-sm">
                    Capzant Team
                  </span>
                  <span className="w-2 h-2 rounded-full bg-[#1AA0CD]" />
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  <div className="h-9 rounded-lg bg-white/15 backdrop-blur-sm flex items-center justify-center text-[10px] font-bold text-white">
                    Frontend
                  </div>
                  <div className="h-9 rounded-lg bg-white/25 backdrop-blur-sm flex items-center justify-center text-[10px] font-bold text-white">
                    Ads &amp; SEO
                  </div>
                  <div className="h-9 rounded-lg bg-white/15 backdrop-blur-sm flex items-center justify-center text-[10px] font-bold text-white">
                    IT Care
                  </div>
                </div>
              </div>

              <div className="mt-2 px-1">
                <p className="text-[13px] font-bold text-[#05235A]">Our Team</p>
                <p className="text-[11px] text-[#05235A]/80 font-medium leading-snug mt-0.5">
                  Dedicated developers &amp; marketers
                </p>
              </div>
            </a>
          </div>

          {/* Bottom-Center Light Frosted Glass Pill: "Our Services" */}
          <div className="lg:col-span-6 flex items-end justify-center pb-2">
            <a
              href="#services"
              className="inline-flex items-center gap-2.5 px-8 py-3 rounded-full bg-white/30 hover:bg-white/45 backdrop-blur-4xl border border-white/50 text-[#032b76] text-xs font-bold shadow-[0_8px_32px_rgba(5,35,90,0.08)] transition-all duration-300"
            >
              <span>Our Services</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#05235A]" />
            </a>
          </div>

          {/* Bottom-Right Trust Badge: "20+ industries" + Client Avatars */}
          <div className="lg:col-span-3 flex flex-col items-center lg:items-end text-center lg:text-right pb-1">
            <p className="text-2xl sm:text-[28px] font-medium tracking-tight text-[#05235A]">
              <span className="text-[#fafafa] font-semibold">10+</span> industries
            </p>
            <p className="text-[11px] text-[#0A2A66]/70 leading-snug mt-1 max-w-[205px]">
              <strong>
                in which we have experience: from e-commerce to real estate and B2B
              </strong>
            </p>

            <div className="mt-3 flex items-center gap-1.5">
              <span className="w-7 h-7 rounded-full bg-[#05235A] text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white">
                AK
              </span>
              <span className="w-7 h-7 rounded-full bg-[#1D92D2] text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white">
                SR
              </span>
              <span className="w-7 h-7 rounded-full bg-[#19A8B5] text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white">
                DM
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}