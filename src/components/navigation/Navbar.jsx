import React, { useState, useEffect } from 'react';
import BizleapLogo from '../common/BizleapLogo';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const NAV_LINKS = [
  { name: 'About', href: '#about' },
  { name: 'Branches', href: '#branches' },
  { name: 'Services', href: '#services' },
  { name: 'Brands', href: '#brands' },
  { name: 'Case Studies', href: '#case-studies' },
  { name: 'Team', href: '#team' },
  { name: 'Work', href: '#photoshoot' },
  { name: 'Web', href: '#websites' },
  { name: 'Contact', href: '#contact' },
];

export const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      window.__lenis?.stop();
    } else {
      document.body.style.overflow = '';
      window.__lenis?.start();
    }
    return () => {
      document.body.style.overflow = '';
      window.__lenis?.start();
    };
  }, [mobileMenuOpen]);

  return (
    <>
      {/* Visible strictly at top of page; scrolls away naturally and stays hidden while browsing sections */}
      <nav
        className="absolute top-3 sm:top-4 inset-x-0 z-50 px-3 sm:px-8 max-w-7xl mx-auto flex items-center justify-between"
      >
        {/* Top Navigation Capsule */}
        <div
          className="w-full flex items-center justify-between px-4 py-2.5 sm:px-5 sm:py-3 rounded-full border pointer-events-auto bg-[#0E0E0E]/92 sm:backdrop-blur-md border-zinc-700/80 shadow-[0_10px_30px_rgba(0,0,0,0.75)]"
        >
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <BizleapLogo size="normal" />
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2 font-display">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[13.5px] font-medium tracking-[-0.01em] text-zinc-200 hover:text-[#F2E206] px-3 py-1.5 rounded-full transition-colors hover:bg-white/5"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Action CTA */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 bg-[#F2E206] text-black text-[13.5px] font-semibold tracking-[-0.01em] px-4 py-2 rounded-full hover:bg-[#fff01f] transition-all shadow-md shadow-[#F2E206]/20 font-display"
            >
              <span>Get In Touch</span>
              <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-zinc-300 hover:text-white"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-40 bg-black/95 lg:hidden flex flex-col justify-center items-center p-6 font-display transition-opacity duration-300 ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!mobileMenuOpen}
      >
        <div className="flex flex-col items-center gap-4 text-center">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-xl font-semibold tracking-tight text-white hover:text-[#F2E206] font-display transition-colors py-1"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-3 bg-[#F2E206] text-black font-semibold tracking-tight px-8 py-3 rounded-full text-sm font-display"
          >
            Get In Touch
          </a>
        </div>
      </div>
    </>
  );
};

export default Navbar;
