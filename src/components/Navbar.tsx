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
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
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
            className="fixed inset-0 z-99999 bg-[#090909]/98 backdrop-blur-xl text-white flex flex-col justify-between overflow-y-auto lg:hidden"
          >
            {/* Header */}
            <div className="h-20 shrink-0 flex items-center justify-between px-4 sm:px-6 border-b border-[#E5B822]/20 bg-[#090909]">
              <a
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2.5"
              >
                <div className="w-11 h-11 rounded-full overflow-hidden bg-[#141414] ring-1 ring-[#E5B822]/40 shrink-0">
                  <img
                    src={logo}
                    alt="Trifit logo"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="text-xl font-black tracking-wider uppercase italic text-white leading-none">
                    TRI<span className="text-[#F5D21B]">FIT</span>
                  </span>
                  <span className="text-[9px] font-bold tracking-[0.2em] text-[#E5B822] uppercase mt-1 leading-none">
                    Always Fit
                  </span>
                </div>
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close Menu"
                className="p-2.5 rounded-xl bg-[#181818] border border-[#E5B822]/40 text-[#F5D21B] active:scale-95 transition-transform cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Navigation Links */}
            <div className="flex-1 flex flex-col justify-center px-6 py-6">
              <span className="text-[11px] font-black uppercase tracking-[0.25em] text-[#EA8C1E] mb-3">
                NAVIGATION
              </span>
              <div className="flex flex-col divide-y divide-white/10">
                {mobileNavLinks.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="group flex items-center justify-between text-lg sm:text-xl font-black uppercase tracking-wide text-white py-4 active:text-[#F5D21B] transition-colors"
                  >
                    <span>{item.name}</span>
                    <ChevronRight className="w-5 h-5 text-[#E5B822]/70 group-active:translate-x-1 transition-transform shrink-0" />
                  </a>
                ))}
              </div>
            </div>

            {/* Bottom Buttons */}
            <div className="shrink-0 px-6 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] border-t border-[#E5B822]/20 bg-[#0d0d0d] flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsModalOpen(true);
                }}
                style={{ backgroundColor: '#F5D21B', color: '#090909' }}
                className="w-full py-4 rounded-2xl bg-linear-to-r from-[#F5D21B] to-[#EA8C1E] font-black uppercase text-xs tracking-widest text-center flex items-center justify-center gap-2 active:scale-[0.98] transition-transform cursor-pointer shadow-[0_4px_20px_rgba(245,210,27,0.25)]"
              >
                <span>Book Free Trial</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#schedule"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full py-3.5 rounded-2xl bg-[#161616] border border-[#E5B822]/35 text-[#F5D21B] font-bold text-xs uppercase tracking-widest text-center active:bg-[#1f1f1f] transition-colors"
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
      <nav
        style={{ backgroundColor: '#090909' }}
        className="sticky top-0 z-50 border-b border-[#E5B822]/30 shadow-[0_4px_24px_rgba(0,0,0,0.85)]"
      >
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 sm:h-24 flex items-center justify-between gap-2">
          <a
            href="/"
            aria-label="Trifit Home"
            className="flex items-center gap-2.5 sm:gap-3 shrink-0 cursor-pointer group"
          >
            <div className="w-11 h-11 sm:w-16 sm:h-16 rounded-full overflow-hidden shrink-0 bg-[#141414] ring-1 ring-[#E5B822]/40">
              <img
                src={logo}
                alt="Trifit logo"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col shrink-0">
              <span className="text-xl sm:text-2xl font-black tracking-wider uppercase italic leading-none text-white whitespace-nowrap">
                TRI<span className="pr-1 text-[#F5D21B]">FITv2</span>
              </span>
              <span className="text-[9px] font-bold tracking-[0.2em] text-[#E5B822] uppercase mt-1 leading-none whitespace-nowrap">
                Always Fit
              </span>
            </div>
          </a>

          <div className="hidden lg:flex items-center space-x-6 xl:space-x-8 text-xs xl:text-sm font-bold tracking-wider text-neutral-300">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative py-1 whitespace-nowrap hover:text-[#F5D21B] transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center space-x-3 xl:space-x-4 shrink-0">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              style={{ backgroundColor: '#F5D21B', color: '#090909' }}
              className="px-5 xl:px-6 py-3 rounded-full bg-linear-to-r from-[#F5D21B] to-[#EA8C1E] font-black text-xs uppercase tracking-widest cursor-pointer whitespace-nowrap"
            >
              <span className="flex items-center gap-1.5">
                Book Free Trial
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>
          </div>

          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              style={{ backgroundColor: '#F5D21B', color: '#090909' }}
              className="px-3.5 py-2 rounded-xl bg-linear-to-r from-[#F5D21B] to-[#EA8C1E] font-black text-[11px] uppercase tracking-wider active:scale-95 transition-transform"
            >
              Free Trial
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-expanded={mobileMenuOpen}
              aria-label="Open Menu"
              className="p-2.5 rounded-xl bg-[#181818] border border-[#E5B822]/40 text-white active:scale-95 transition-transform"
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