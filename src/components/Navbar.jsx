import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import capzantLogo from '../assets/logo2-nobg.png';

const CapzantLogo = () => (
  <a href="/" className="flex items-center gap-2.5 group focus:outline-none">
    <img
      src={capzantLogo}
      alt="Capzant Logo"
      className="h-26 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
    />
  </a>
);

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Work', href: '#work' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4 sm:px-8">
      <div className="max-w-9xl mx-auto px-5 sm:px-8 h-17 flex items-center justify-between rounded-4xl bg-white/30 backdrop-blur-md border border-white/40 shadow-[0_8px_32px_0_rgba(5,35,90,0.06)] transition-all duration-300">
        {/* Left: Brand Logo */}
        <CapzantLogo />

        {/* Center: Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-bold text-[#05235A]/80 hover:text-[#13a3dd] transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right: Pill Contact */}
        <div className="hidden md:flex items-center gap-5">
          <a
            href="#contact"
            className="bg-[#05235A] hover:bg-[#1D92D2] text-white text-sm font-medium px-6 py-3 rounded-full transition-all duration-300 shadow-sm"
          >
            Get a Free Quote
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 rounded-lg text-[#05235A] hover:bg-[#1D92D2]/10 transition-colors"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="md:hidden max-w-7xl mx-auto mt-2 rounded-2xl bg-white/60 backdrop-blur-xl border border-white/50 px-6 py-6 space-y-4 shadow-[0_8px_32px_0_rgba(5,35,90,0.08)]">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block text-base font-semibold text-[#05235A] hover:text-[#1D92D2]"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 border-t border-[#05235A]/10 flex items-center justify-center">
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="bg-[#05235A] hover:bg-[#1D92D2] text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors"
            >
              Get a Free Quote
            </a>
          </div>
        </div>
      )}
    </header>
  );
}