import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";

export interface NavLinkItem {
  name: string;
  href: string;
}

export interface NavbarProps {
  brandName?: string;
  navLinks?: NavLinkItem[];
  onOpenTrialModal?: (open: boolean) => void;
}

const defaultNavLinks: NavLinkItem[] = [
  { name: "Home", href: "#" },
  { name: "Programs", href: "#programs" },
  { name: "Coaches", href: "#coaches" },
  { name: "Pricing", href: "#pricing" },
];

export default function Navbar({
  brandName = "TRIFIT",
  navLinks = defaultNavLinks,
  onOpenTrialModal,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [mounted, setMounted] = useState<boolean>(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const handleBookTrial = (): void => {
    setMobileMenuOpen(false);
    onOpenTrialModal?.(true);
  };

  const mobileDrawer =
    mounted && mobileMenuOpen
      ? createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            className="lg:hidden fixed inset-x-0 top-20 sm:top-24 h-[calc(100dvh-5rem)] sm:h-[calc(100dvh-6rem)] w-screen bg-[#090909]/98 backdrop-blur-2xl z-50 border-t border-[#E5B822]/20 flex flex-col justify-between p-6 pb-8 sm:p-8 overflow-y-auto"
          >
            <div className="space-y-6 pt-2">
              <span className="text-[10px] font-black uppercase tracking-[0.25em] text-[#EA8C1E]">
                NAVIGATION
              </span>
              <div className="space-y-4">
                {navLinks.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-2xl font-black uppercase tracking-tight text-white hover:text-[#F5D21B] transition-colors py-1.5 border-b border-white/10"
                  >
                    {item.name}
                  </a>
                ))}
              </div>
            </div>

            <div className="pt-8 mt-6 border-t border-[#E5B822]/20 space-y-3 shrink-0">
              <button
                type="button"
                onClick={handleBookTrial}
                className="w-full py-4 rounded-2xl bg-linear-to-r from-[#F5D21B] to-[#EA8C1E] text-[#090909] font-black uppercase text-xs tracking-widest text-center shadow-[0_0_20px_rgba(234,140,30,0.4)] active:scale-98 transition-transform cursor-pointer"
              >
                Book Free Trial
              </button>
              <a
                href="#schedule"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full py-3.5 rounded-2xl bg-[#141414] border border-[#E5B822]/30 text-[#F5D21B] font-bold text-xs uppercase tracking-widest text-center hover:bg-[#1c1c1c] transition-colors"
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
      <nav className="sticky top-0 z-40 h-20 sm:h-24 w-full bg-[#090909]/85 backdrop-blur-md border-b border-[#E5B822]/20 px-6 sm:px-8 flex items-center justify-between">
        <a
          href="#"
          className="text-xl font-black uppercase tracking-wider text-white"
        >
          {brandName}
        </a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-xs font-bold uppercase tracking-widest text-white/80 hover:text-[#F5D21B] transition-colors"
            >
              {item.name}
            </a>
          ))}
          <button
            type="button"
            onClick={handleBookTrial}
            className="px-5 py-2.5 rounded-xl bg-linear-to-r from-[#F5D21B] to-[#EA8C1E] text-[#090909] font-black uppercase text-xs tracking-widest cursor-pointer hover:opacity-95 transition-opacity"
          >
            Book Free Trial
          </button>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          className="lg:hidden px-3.5 py-2 rounded-xl border border-[#E5B822]/30 bg-[#141414] text-xs font-black uppercase tracking-widest text-[#F5D21B] cursor-pointer"
        >
          {mobileMenuOpen ? "Close" : "Menu"}
        </button>
      </nav>

      {mobileDrawer}
    </>
  );
}