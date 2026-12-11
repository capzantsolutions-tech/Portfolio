import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Pricing from './components/Pricing';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import ContactFooter from './components/ContactFooter';

export default function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.reveal');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#111115]">
      <Navbar />
      <main>
        <Hero />
        <div className="reveal">
          <Services />
        </div>
        <div className="reveal">
          <Pricing />
        </div>
        <div className="reveal">
          <Portfolio />
        </div>
        <div className="reveal">
          <Testimonials />
        </div>
      </main>
      <ContactFooter />
    </div>
  );
}