import React, { useState } from 'react';
import { Bot, Menu, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

interface NavbarProps {
  onOpenChatbot: () => void;
}

const LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Workflow', href: '#process' },
  { label: 'Contact', href: '#contact-us' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenChatbot }) => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-cyan-500/20 bg-[#060B18]/85 backdrop-blur-xl shadow-lg shadow-slate-950/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-6">
          {/* Crisp Modern Brand Lockup */}
          <a href="#top" className="d-flex align-items-center gap-3 shrink-0 group text-decoration-none">
            <div className="h-11 w-11 rounded-xl overflow-hidden border border-cyan-400/30 bg-white p-0.5 shadow-sm transition-transform group-hover:scale-105">
              <img
                src={COMPANY_INFO.logoPath}
                alt="MSA ForgeTech Logo"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-white">
              MSA <span className="text-cyan-400">ForgeTech</span>
            </span>
          </a>

          {/* Sleek Floating Pill Nav Bar */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1 rounded-full border border-white/10 bg-slate-900/80 px-2 py-1.5 shadow-inner"
          >
            {LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="nav-pill-link rounded-full px-4 py-1.5 text-sm font-semibold tracking-wide text-slate-200 hover:bg-white/10 hover:text-cyan-300 transition text-decoration-none"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenChatbot}
              className="btn btn-outline-info btn-sm rounded-full px-3.5 py-2 d-inline-flex align-items-center gap-2 fw-semibold text-sm"
            >
              <Bot className="w-4 h-4" />
              Ask ForgeAI
            </button>
            <a
              href="#contact-us"
              className="btn btn-primary btn-sm rounded-full px-4 py-2 fw-semibold text-sm shadow"
            >
              Get in Touch
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="md:hidden rounded-lg p-2 text-white hover:bg-white/10"
            aria-label="Toggle Menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-white/10 bg-[#060B18] px-4 py-4 space-y-2">
          {LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2 text-sm font-semibold text-slate-200 hover:bg-white/5 text-decoration-none"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-2 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onOpenChatbot();
              }}
              className="btn btn-outline-info btn-sm rounded-pill py-2 fw-semibold"
            >
              Ask ForgeAI
            </button>
            <a
              href="#contact-us"
              onClick={() => setOpen(false)}
              className="btn btn-primary btn-sm rounded-pill py-2 fw-semibold"
            >
              Get in Touch
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
