import React from 'react';

const reviews = [
  {
    quote:
      'Capzant built our clinic website in just 4 days under ₹5,000. Page speed jumped immediately and patient appointment inquiries doubled.',
    author: 'Dr. Ananya Sen',
    role: 'Founder, CarePlus Dental',
  },
  {
    quote:
      'Their Google and Meta ad setup paid for itself within three weeks. Clear reporting, zero fluff, and real qualified leads every single day.',
    author: 'Rohan Malhotra',
    role: 'Director, UrbanNest Interiors',
  },
  {
    quote:
      'The new React storefront and clear ad strategy increased conversions in the very first month. Their UI/UX sense exceeded our expectations.',
    author: 'Meera Krishnan',
    role: 'Co-Founder, Aura Botanics',
  },
  {
    quote:
      'Whenever we need quick updates, bug fixes, or Instagram campaign creatives, their IT and social media team responds within minutes.',
    author: 'Vikramaditya Bose',
    role: 'Managing Partner, Apex Logistics',
  },
  {
    quote:
      'Affordable starter pricing without compromising design quality. Our international clients constantly compliment how modern our site looks.',
    author: 'Sneha Chatterjee',
    role: 'CEO, StudioKraft Global',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative overflow-hidden bg-[#F5F8FC] pt-12 pb-24 lg:pt-16 lg:pb-32">
      {/* Soft Trust Blue & Aqua Ambient Wave Graphic Behind Cards */}
      <div
        className="pointer-events-none absolute right-10 bottom-6 w-[560px] h-[340px] rounded-full opacity-45 blur-[95px]"
        style={{
          background: 'radial-gradient(circle, #1D92D2 0%, #1AA0CD 45%, transparent 75%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        {/* Left-Aligned Section Title */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] leading-[1.12] text-[#05235A] max-w-md">
          What our <span className="text-[#1D92D2]">clients say</span> about us
        </h2>

        {/* Horizontal Row of Glassmorphic Review Cards */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {reviews.map((item, idx) => (
            <div
              key={idx}
              className="rounded-3xl bg-white/80 backdrop-blur-xl border border-[#05235A]/8 p-6 shadow-[0_16px_40px_rgba(5,35,90,0.06)] hover:-translate-y-1 transition-transform duration-300 flex flex-col justify-between"
            >
              <div>
                <span className="text-2xl font-extrabold text-[#1D92D2] leading-none">“</span>
                <p className="mt-2 text-xs sm:text-[13px] text-[#05235A]/80 leading-relaxed font-medium">
                  {item.quote}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#05235A]/8">
                <p className="text-xs font-bold text-[#05235A]">{item.author}</p>
                <p className="text-[11px] text-[#0A2A66]/65 mt-0.5">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}