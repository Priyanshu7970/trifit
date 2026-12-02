import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, Menu, X, ChevronRight } from 'lucide-react';
import logo from '../assets/logo.svg';

interface NavbarProps {
  setIsModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function Navbar({ setIsModalOpen }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'THE EXPERIENCE', href: '#about' },
    { name: 'CLASSES', href: '#classes' },
    { name: 'SCHEDULE', href: '#schedule' },
    { name: 'TRAINERS', href: '#trainers' },
    { name: 'MEMBERSHIP', href: '#pricing' },
  ];

  const mobileNavLinks = [
    { name: 'THE EXPERIENCE', href: '#about' },
    { name: 'DISCIPLINE CLASSES', href: '#classes' },
    { name: 'LIVE SCHEDULE', href: '#schedule' },
    { name: 'ELITE TRAINERS', href: '#trainers' },
    { name: 'MEMBERSHIPS', href: '#pricing' },
  ];

  const mobileDrawer =
    mobileMenuOpen && typeof document !== 'undefined'
      ? createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            style={{ minHeight: '100dvh', maxHeight: '100dvh' }}
            className="lg:hidden fixed inset-0 z-9999 w-screen bg-[#090909] text-white flex flex-col overflow-y-auto"
          >
            {/* Compact Top Bar */}
            <div className="flex items-center justify-between px-4 h-16 border-b border-[#E5B822]/25 shrink-0 bg-[#090909] sticky top-0 z-10">
              <a
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2.5"
              >
                <div className="w-9 h-9 rounded-full overflow-hidden bg-[#141414] ring-1 ring-[#E5B822]/40 shrink-0">
                  <img
                    src={logo}
                    alt="Trifit logo"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-lg font-black tracking-wider uppercase italic text-white leading-none">
                  TRI<span className="text-[#F5D21B]">FIT</span>
                </span>
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close Menu"
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#181818] border border-[#E5B822]/40 text-[#F5D21B] font-bold text-xs uppercase tracking-wider active:scale-95"
              >
                <span>Close</span>
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Compact Scrollable Links (starts at top so nothing gets clipped on short height) */}
            <div className="px-4 py-3 flex flex-col divide-y divide-white/10">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#EA8C1E] pb-2">
                NAVIGATION
              </span>
              {mobileNavLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between text-base sm:text-lg font-extrabold uppercase tracking-wide text-white hover:text-[#F5D21B] active:text-[#F5D21B] py-2.5 transition-colors"
                >
                  <span>{item.name}</span>
                  <ChevronRight className="w-4 h-4 text-[#E5B822]/70 shrink-0" />
                </a>
              ))}
            </div>

            {/* Compact Action Buttons */}
            <div className="px-4 py-3 mt-auto border-t border-[#E5B822]/25 bg-[#0d0d0d] flex flex-col gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsModalOpen(true);
                }}
                className="w-full py-3 rounded-xl bg-[#F5D21B] bg-linear-to-r from-[#F5D21B] to-[#EA8C1E] text-[#090909] font-black uppercase text-xs tracking-widest text-center active:scale-98 cursor-pointer"
              >
                Book Free Trial
              </button>
              <a
                href="#schedule"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full py-2.5 rounded-xl bg-[#161616] border border-[#E5B822]/35 text-[#F5D21B] font-bold text-xs uppercase tracking-widest text-center hover:bg-[#1f1f1f]"
              >
                Explore Full Schedule
              </a>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <nav className="sticky top-0 z-50 bg-[#090909] lg:bg-[#090909]/95 lg:backdrop-blur-xl border-b border-[#E5B822]/30 shadow-[0_4px_24px_rgba(0,0,0,0.85)]">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-24 flex items-center justify-between gap-2">
          {/* Brand Logo */}
          <a
            href="/"
            aria-label="Trifit Home"
            className="flex items-center gap-2 sm:gap-3 shrink-0 cursor-pointer group"
          >
            <div className="w-10 h-10 sm:w-16 sm:h-16 rounded-full overflow-hidden shrink-0 bg-[#141414] ring-1 ring-[#E5B822]/40 group-hover:ring-[#F5D21B]/70 transition-all duration-300">
              <img
                src={logo}
                alt="Trifit logo"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col shrink-0">
              <span className="text-lg sm:text-2xl font-black tracking-wider uppercase italic leading-none text-white whitespace-nowrap">
                TRI
                <span className="pr-1 text-[#F5D21B] bg-linear-to-r from-[#F5D21B] to-[#EA8C1E] bg-clip-text sm:text-transparent">
                  FIT
                </span>
              </span>
              <span className="text-[9px] font-bold tracking-[0.2em] text-[#E5B822] uppercase mt-1 leading-none whitespace-nowrap">
                Always Fit
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6 xl:space-x-8 text-xs xl:text-sm font-bold tracking-wider text-neutral-300">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative py-1 whitespace-nowrap hover:text-[#F5D21B] transition-colors after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-linear-to-r after:from-[#F5D21B] after:to-[#EA8C1E] hover:after:w-full after:transition-all after:duration-300"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center space-x-3 xl:space-x-4 shrink-0">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="relative group overflow-hidden px-5 xl:px-6 py-3 rounded-full bg-[#F5D21B] bg-linear-to-r from-[#F5D21B] to-[#EA8C1E] text-[#090909] font-black text-xs uppercase tracking-widest transition-all duration-300 hover:shadow-[0_0_25px_rgba(234,140,30,0.5)] transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer whitespace-nowrap"
            >
              <span className="relative z-10 flex items-center gap-1.5">
                Book Free Trial
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
              <div className="absolute inset-0 bg-white/35 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="px-3 py-1.5 rounded-lg bg-[#F5D21B] bg-linear-to-r from-[#F5D21B] to-[#EA8C1E] text-[#090909] font-black text-[11px] uppercase tracking-wider active:scale-95"
            >
              Free Trial
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-expanded={mobileMenuOpen}
              aria-label="Open Menu"
              className="p-2 rounded-lg bg-[#181818] border border-[#E5B822]/40 text-white hover:text-[#F5D21B] active:scale-95"
            >
              <Menu className="w-5 h-5 text-[#F5D21B]" />
            </button>
          </div>
        </div>
      </nav>

      {mobileDrawer}
    </>
  );
}