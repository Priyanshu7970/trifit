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
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              minHeight: '100vh',
              zIndex: 2147483647,
              backgroundColor: '#090909',
            }}
            className="lg:hidden text-white flex flex-col justify-between overflow-y-auto"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between px-5 h-20 border-b border-[#E5B822]/25 shrink-0 bg-[#090909]">
              <a
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3"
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
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#181818] border border-[#E5B822]/40 text-[#F5D21B] font-bold text-xs uppercase tracking-wider active:scale-95"
              >
                <span>Close</span>
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Full-Height Stretched Navigation Links */}
            <div className="flex-1 px-6 py-4 flex flex-col justify-evenly">
              <span className="text-[11px] font-black uppercase tracking-[0.25em] text-[#EA8C1E]">
                NAVIGATION
              </span>
              {mobileNavLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between text-xl font-black uppercase tracking-wide text-white active:text-[#F5D21B] py-3 border-b border-white/10"
                >
                  <span>{item.name}</span>
                  <ChevronRight className="w-5 h-5 text-[#E5B822]/70 shrink-0" />
                </a>
              ))}
            </div>

            {/* Bottom Action Buttons */}
            <div className="px-6 py-5 border-t border-[#E5B822]/25 bg-[#0d0d0d] flex flex-col gap-3 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsModalOpen(true);
                }}
                style={{ backgroundColor: '#F5D21B', color: '#090909' }}
                className="w-full py-4 rounded-2xl bg-linear-to-r from-[#F5D21B] to-[#EA8C1E] font-black uppercase text-xs tracking-widest text-center active:scale-98 cursor-pointer"
              >
                Book Free Trial
              </button>
              <a
                href="#schedule"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full py-3.5 rounded-2xl bg-[#161616] border border-[#E5B822]/35 text-[#F5D21B] font-bold text-xs uppercase tracking-widest text-center"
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
        className="sticky top-0 z-50 lg:bg-[#090909]/95 lg:backdrop-blur-xl border-b border-[#E5B822]/30 shadow-[0_4px_24px_rgba(0,0,0,0.85)]"
      >
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 sm:h-24 flex items-center justify-between gap-2">
          {/* Brand Logo */}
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
                TRI<span className="pr-1 text-[#F5D21B]">FIT</span>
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
              style={{ backgroundColor: '#F5D21B', color: '#090909' }}
              className="relative group overflow-hidden px-5 xl:px-6 py-3 rounded-full bg-linear-to-r from-[#F5D21B] to-[#EA8C1E] font-black text-xs uppercase tracking-widest transition-all duration-300 hover:shadow-[0_0_25px_rgba(234,140,30,0.5)] transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer whitespace-nowrap"
            >
              <span className="relative z-10 flex items-center gap-1.5">
                Book Free Trial
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              style={{ backgroundColor: '#F5D21B', color: '#090909' }}
              className="px-3 py-2 rounded-xl bg-linear-to-r from-[#F5D21B] to-[#EA8C1E] font-black text-[11px] uppercase tracking-wider active:scale-95"
            >
              Free Trial
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-expanded={mobileMenuOpen}
              aria-label="Open Menu"
              className="p-2.5 rounded-xl bg-[#181818] border border-[#E5B822]/40 text-white active:scale-95"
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