import { useState, useEffect } from 'react';
import { Phone, MessageCircle, Menu, X, Star, Sun, Moon, GraduationCap, Flame } from 'lucide-react';

interface HeaderProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  onOpenDemo: () => void;
}

export default function Header({ darkMode, setDarkMode, onOpenDemo }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="w-full z-50">
      {/* 1. Sticky/Top Announcement Bar */}
      <div className="w-full bg-gradient-to-r from-brand-blue to-brand-teal text-white text-xs md:text-sm font-medium py-2.5 px-4 flex flex-wrap items-center justify-between gap-2 shadow-sm transition-all duration-300">
        <div className="flex items-center gap-1.5 mx-auto md:mx-0 animate-pulse">
          <Flame className="w-4 h-4 text-brand-accent animate-bounce" />
          <span><strong>Admission Open 2026-27:</strong> Merit Scholarship Test (MST) Registration Open!</span>
        </div>
        <div className="hidden md:flex items-center gap-6">
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-2 h-2 rounded-full bg-brand-accent animate-ping" />
            Limited Seats for BSSC & ADCA Computer Batches
          </span>
          <span className="bg-brand-accent/20 text-brand-accent px-2.5 py-0.5 rounded-full border border-brand-accent/30 font-semibold text-xs">
            Upcoming New Batch: 15th July
          </span>
        </div>
      </div>

      {/* 2. Sticky Navbar */}
      <nav
        className={`w-full transition-all duration-300 ${
          scrolled
            ? 'sticky top-0 shadow-lg border-b border-brand-border/80 glass-effect bg-white/95 dark:bg-brand-slate/95'
            : 'bg-white dark:bg-brand-slate border-b border-brand-border/20'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo Concept */}
            <a href="#" className="flex items-center gap-2.5 group">
              <div className="w-11 h-11 rounded-xl bg-gradient-premium flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-xl leading-tight tracking-tight text-brand-blue dark:text-white flex items-center gap-1">
                  Sarochit <span className="text-brand-teal text-xs font-mono uppercase bg-brand-teal/10 px-1.5 py-0.5 rounded">Super</span>
                </span>
                <span className="text-[10px] text-brand-teal dark:text-brand-teal font-mono uppercase tracking-widest font-semibold">
                  Classes • Tekari, Bihar
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8 font-sans font-medium text-sm text-brand-slate/85 dark:text-gray-200">
              <a href="#about" className="hover:text-brand-teal transition-colors">About Us</a>
              <a href="#why-choose-us" className="hover:text-brand-teal transition-colors">Why Choose Us</a>
              <a href="#courses" className="hover:text-brand-teal transition-colors">Courses</a>
              <a href="#faculty" className="hover:text-brand-teal transition-colors">Faculty</a>
              <a href="#success" className="hover:text-brand-teal transition-colors">Results</a>
              <a href="#timings" className="hover:text-brand-teal transition-colors">Timings</a>
              <a href="#faqs" className="hover:text-brand-teal transition-colors">FAQs</a>
              <a href="#contact" className="hover:text-brand-teal transition-colors">Contact</a>
            </div>

            {/* Desktop CTAs */}
            <div className="hidden lg:flex items-center gap-4">
              {/* Dark Mode Toggle */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-brand-slate dark:text-gray-200 transition-colors"
                aria-label="Toggle Dark Mode"
              >
                {darkMode ? <Sun className="w-4 h-4 text-brand-accent" /> : <Moon className="w-4 h-4" />}
              </button>

              {/* Call Trigger */}
              <a
                href="tel:08076985315"
                className="flex items-center gap-1.5 text-xs font-semibold font-mono text-brand-blue dark:text-gray-200 hover:text-brand-teal transition-colors border border-brand-border dark:border-slate-700 px-3 py-2 rounded-xl bg-gray-50 dark:bg-slate-800/40"
              >
                <Phone className="w-3.5 h-3.5 text-brand-teal" />
                <span>080769 85315</span>
              </a>

              {/* Apply Button */}
              <button
                onClick={onOpenDemo}
                className="bg-brand-teal hover:bg-brand-teal/90 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-md transition-all transform hover:-translate-y-0.5 active:translate-y-0"
              >
                Book Free Demo
              </button>
            </div>

            {/* Mobile Actions Menu Trigger */}
            <div className="flex lg:hidden items-center gap-3">
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-xl bg-gray-100 dark:bg-slate-800 text-brand-slate dark:text-gray-200"
              >
                {darkMode ? <Sun className="w-4 h-4 text-brand-accent" /> : <Moon className="w-4 h-4" />}
              </button>
              
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-xl bg-gray-100 dark:bg-slate-800 text-brand-slate dark:text-gray-200"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white dark:bg-brand-slate border-t border-brand-border/40 px-4 pt-3 pb-6 space-y-3.5 shadow-xl">
            <div className="flex flex-col space-y-2.5 font-medium text-brand-slate dark:text-gray-200">
              <a onClick={() => setMobileMenuOpen(false)} href="#about" className="py-2 hover:text-brand-teal transition-colors">About Us</a>
              <a onClick={() => setMobileMenuOpen(false)} href="#why-choose-us" className="py-2 hover:text-brand-teal transition-colors">Why Choose Us</a>
              <a onClick={() => setMobileMenuOpen(false)} href="#courses" className="py-2 hover:text-brand-teal transition-colors">Courses</a>
              <a onClick={() => setMobileMenuOpen(false)} href="#faculty" className="py-2 hover:text-brand-teal transition-colors">Faculty</a>
              <a onClick={() => setMobileMenuOpen(false)} href="#success" className="py-2 hover:text-brand-teal transition-colors">Results</a>
              <a onClick={() => setMobileMenuOpen(false)} href="#timings" className="py-2 hover:text-brand-teal transition-colors">Timings</a>
              <a onClick={() => setMobileMenuOpen(false)} href="#faqs" className="py-2 hover:text-brand-teal transition-colors">FAQs</a>
              <a onClick={() => setMobileMenuOpen(false)} href="#contact" className="py-2 hover:text-brand-teal transition-colors">Contact</a>
            </div>

            <div className="pt-4 border-t border-brand-border dark:border-slate-800 flex flex-col gap-3.5">
              <a
                href="tel:08076985315"
                className="flex items-center justify-center gap-2 py-3 bg-brand-gray dark:bg-slate-800 rounded-xl text-sm font-semibold font-mono text-brand-blue dark:text-gray-200"
              >
                <Phone className="w-4 h-4 text-brand-teal" />
                <span>Call Us: 080769 85315</span>
              </a>

              <a
                href="https://wa.me/918076985315?text=Hi%20Sarochit%20Super%20Classes,%20I%20want%20to%20inquire%20about%20admissions."
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 py-3 bg-[#25D366] text-white rounded-xl text-sm font-semibold"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>WhatsApp Query</span>
              </a>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenDemo();
                }}
                className="w-full bg-brand-teal text-white font-bold py-3.5 rounded-xl shadow-md text-center"
              >
                Book Free Demo Now
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
