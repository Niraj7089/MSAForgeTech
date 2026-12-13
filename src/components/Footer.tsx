import React from 'react';
import { COMPANY_INFO } from '../data/companyData';

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 bg-[#040711] text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="row g-5 align-items-start">
          {/* Column 1: Brand */}
          <div className="col-md-4">
            <div className="d-flex align-items-center gap-3 mb-3">
              <img
                src={COMPANY_INFO.logoPath}
                alt="MSA ForgeTech Logo"
                className="h-10 w-10 rounded-xl object-cover bg-white p-0.5"
              />
              <div>
                <div className="font-display fw-bold text-white fs-6">
                  MSA ForgeTech
                </div>
                <div className="text-xs text-info">{COMPANY_INFO.tagline}</div>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed mb-0">
              IT consulting, custom software, mobile apps, and 3D CAD &amp; printing services.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="col-md-4">
            <h3 className="font-display fw-semibold text-white fs-6 mb-3">Quick Links</h3>
            <ul className="list-unstyled space-y-2 text-sm text-slate-400 mb-0">
              <li>
                <a href="#services" className="text-slate-400 hover:text-info transition">
                  Services
                </a>
              </li>
              <li>
                <a href="#process" className="text-slate-400 hover:text-info transition">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#contact-us" className="text-slate-400 hover:text-info transition">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Address & Contact Details (Akshay at the end) */}
          <div className="col-md-4">
            <h3 className="font-display fw-semibold text-white fs-6 mb-3">
              Address &amp; Contact
            </h3>
            <div className="space-y-2 text-sm text-slate-400">
              <p className="leading-relaxed mb-2">{COMPANY_INFO.address}</p>
              <p className="mb-1">
                <a href={COMPANY_INFO.phoneHref} className="text-white hover:text-info transition">
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </p>
              <p className="mb-2">
                <a
                  href={COMPANY_INFO.website}
                  target="_blank"
                  rel="noreferrer"
                  className="text-info hover:underline transition"
                >
                  {COMPANY_INFO.websiteDisplay}
                </a>
              </p>
              <p className="fw-medium text-white mb-0">
                Contact: {COMPANY_INFO.contactLead}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-4 border-top border-secondary border-opacity-25 text-center text-xs text-slate-500">
          © {CURRENT_YEAR} {COMPANY_INFO.legalName}. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
