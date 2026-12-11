import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const projects = [
  {
    id: '#1',
    title: 'React E-Commerce Storefront',
    niche: 'Niche: Retail & D2C Brand',
    timeframe: 'Results after 2 months',
    metrics: [
      { value: '+62%', label: 'organic traffic growth' },
      { value: '0.9s', label: 'page load speed' },
    ],
    // Replace with your actual image path or URL
    image: 'https://images.unsplash.com/photo-1658297063569-162817482fb6?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  },
  {
    id: '#2',
    title: 'Google Ads + Landing Page',
    niche: 'Niche: Dental & Healthcare Clinic',
    timeframe: 'Results after 3 months',
    metrics: [
      { value: '+40%', label: 'increase in client inquiries' },
      { value: '3.4x', label: 'return on ad spend' },
    ],
    // Replace with your actual image path or URL
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '#3',
    title: 'Meta Ads + Social Growth',
    niche: 'Niche: Real Estate & Interiors',
    timeframe: 'Results after 6 weeks',
    metrics: [
      { value: '+115%', label: 'qualified WhatsApp leads' },
      { value: '-32%', label: 'lower cost per lead' },
    ],
    // Replace with your actual image path or URL
    image: 'https://images.unsplash.com/photo-1665799871677-f1fd17338b43?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  },
  {
    id: '#4',
    title: 'Corporate Site + IT Care',
    niche: 'Niche: B2B Logistics & Consulting',
    timeframe: 'Results after launch',
    metrics: [
      { value: '99.9%', label: 'uptime & bug-free SLA' },
      { value: '+54%', label: 'longer session duration' },
    ],
    // Replace with your actual image path or URL
    image: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=800&q=80',
  },
];

export default function Portfolio() {
  // Default active card index = 1 (second card, matching the reference screenshot's active expanded state)
  const [activeIndex, setActiveIndex] = useState(1);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === projects.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="work" className="bg-[#F5F8FC] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Centered Headline matching reference */}
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] leading-[1.12] text-[#05235A]">
            An example of the <span className="text-[#1D92D2]">results</span> of our work
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-[#0A2A66]/70">
            Hover or click any case study card to inspect real performance metrics
          </p>
        </div>

        {/* 4-Column Horizontal Card Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {projects.map((item, idx) => {
            const isActive = activeIndex === idx;

            return (
              <div
                key={item.id}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                className={`group cursor-pointer rounded-[26px] bg-white border transition-all duration-500 overflow-hidden flex flex-col justify-between ${
                  isActive
                    ? 'border-[#1D92D2]/50 shadow-[0_24px_60px_rgba(5,35,90,0.12)] -translate-y-1.5'
                    : 'border-[#05235A]/10 shadow-sm hover:shadow-md'
                }`}
              >
                {/* Top Image Preview Container (Shrinks smoothly when active to reveal stats) */}
                <div
                  className={`relative overflow-hidden p-5 text-white transition-all duration-500 flex flex-col justify-between ${
                    isActive ? 'h-32' : 'h-56'
                  }`}
                >
                  {/* Background Image with subtle zoom on active/hover */}
                  <img
                    src={item.image}
                    alt={item.title}
                    className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ${
                      isActive ? 'scale-105' : 'group-hover:scale-105'
                    }`}
                  />

                  {/* Brand-tinted Dark Overlay for text legibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#051536]/85 via-[#05235A]/35 to-[#051536]/45" />

                  {/* Foreground Badges & Wireframe */}
                  <div className="relative z-10 flex items-center justify-between text-[11px] font-semibold text-white/90">
                    <span className="px-2.5 py-0.5 rounded-full bg-white/15 backdrop-blur-md border border-white/10">
                      Case Study
                    </span>
                    <span className="drop-shadow-sm">{item.id}</span>
                  </div>

                  {/* Stylized Website Mockup Wireframe Bars */}
                  <div className="relative z-10 mt-auto pt-3">
                    <div className="rounded-xl bg-[#051536]/45 backdrop-blur-md border border-white/15 p-2.5">
                      <div className="flex items-center gap-1.5 mb-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#1AA0CD]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-white/60" />
                        <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
                      </div>
                      <div className="h-2 w-2/3 rounded bg-white/40" />
                    </div>
                  </div>
                </div>

                {/* Bottom Crisp White Info & Revealed Metrics Card */}
                <div className="p-6 flex-1 flex flex-col justify-between bg-white">
                  <div>
                    <h3 className="text-lg font-bold text-[#05235A] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#0A2A66]/65 mt-1">{item.niche}</p>
                  </div>

                  {/* Revealed Business Outcomes when Hovered/Active */}
                  <div
                    className={`transition-all duration-500 overflow-hidden ${
                      isActive ? 'max-h-40 opacity-100 mt-5 pt-4 border-t border-[#05235A]/10' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <p className="text-[11px] font-semibold text-[#1257A6] uppercase tracking-wider">
                      {item.timeframe}
                    </p>
                    <ul className="mt-2.5 space-y-1.5">
                      {item.metrics.map((m) => (
                        <li key={m.label} className="flex items-center gap-2 text-xs text-[#05235A]/80">
                          <span className="w-2 h-2 rounded-full bg-[#19A8B5] shrink-0" />
                          <span>
                            <strong className="font-extrabold text-[#05235A]">{m.value}</strong>{' '}
                            {m.label}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Navigation Arrows (Matching Reference Bottom Center) */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            onClick={handlePrev}
            aria-label="Previous project"
            className="w-10 h-10 rounded-full border border-[#05235A]/15 bg-white hover:bg-[#05235A] text-[#05235A] hover:text-white flex items-center justify-center transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            onClick={handleNext}
            aria-label="Next project"
            className="w-10 h-10 rounded-full border border-[#05235A]/15 bg-white hover:bg-[#1D92D2] text-[#05235A] hover:text-white flex items-center justify-center transition-colors"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}