import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  SERVICES,
  type ServiceCapability,
  type ServiceCategory,
} from '../data/companyData';
import { ScrollReveal } from './ScrollReveal';

interface ServicesSectionProps {
  selectedCategory: 'all' | ServiceCategory;
  onSelectCategory: (category: 'all' | ServiceCategory) => void;
  onInquireService: (service: ServiceCapability) => void;
}

const CATEGORY_TABS: { id: 'all' | ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Services (15)' },
  { id: 'apps-cloud', label: 'Apps & Cloud (5)' },
  { id: 'data-security', label: 'Data & Security (3)' },
  { id: 'brand-growth', label: 'Design & Marketing (2)' },
  { id: 'engineering-3d', label: '3D CAD & Printing (5)' },
];

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  selectedCategory,
  onSelectCategory,
  onInquireService,
}) => {
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const items =
    selectedCategory === 'all'
      ? SERVICES
      : SERVICES.filter((s) => s.category === selectedCategory);

  return (
    <section id="services" className="relative py-24 border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <ScrollReveal>
          <div className="space-y-6">
            <div className="max-w-2xl">
              <span className="badge rounded-pill bg-primary bg-opacity-25 text-info border border-info border-opacity-25 px-3 py-2 mb-3">
                Domain Capabilities
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-white leading-tight">
                Technology &amp; 3D Engineering Services.
              </h2>
              <p className="mt-3 text-base sm:text-lg text-slate-300 mb-0">
                Browse each domain below with real previews — click any service to inquire.
              </p>
            </div>

            {/* Clean Single-Row Bootstrap Nav Pills Bar */}
            <ul
              className="nav nav-pills d-inline-flex flex-wrap align-items-center gap-2 bg-slate-900/90 border border-cyan-500/20 p-2 rounded-4 shadow-sm"
              role="tablist"
              aria-label="Service Domains"
            >
              {CATEGORY_TABS.map((tab) => (
                <li key={tab.id} className="nav-item">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={selectedCategory === tab.id}
                    onClick={() => onSelectCategory(tab.id)}
                    className={`nav-link px-4 py-2 ${selectedCategory === tab.id ? 'active' : ''}`}
                  >
                    {tab.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>

        {/* Domain-Matched Real Image Cards Only (No 3D Models Here) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((service, idx) => {
            const imgSrc = imgErrors[service.id]
              ? service.fallbackImage
              : service.imageUrl;

            return (
              <ScrollReveal key={service.id} delayMs={Math.min(idx * 45, 220)}>
                <div className="card tech-glass-card rounded-4 overflow-hidden h-100 border-0 text-white group">
                  <div className="relative h-48 overflow-hidden bg-slate-900">
                    <img
                      src={imgSrc}
                      alt={service.title}
                      onError={() =>
                        setImgErrors((prev) => ({ ...prev, [service.id]: true }))
                      }
                      className="w-100 h-100 object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="position-absolute inset-0 bg-gradient-to-t from-[#0D1526] via-transparent to-transparent" />
                    <span className="position-absolute bottom-0 start-0 m-3 badge rounded-pill bg-dark bg-opacity-75 border border-info border-opacity-50 text-info px-3 py-1.5">
                      {service.tagline}
                    </span>
                  </div>

                  <div className="card-body p-4 d-flex flex-column justify-content-between">
                    <div>
                      <h3 className="font-display text-xl font-bold text-white">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-white/10 d-flex align-items-center justify-content-between">
                      <span className="text-xs text-slate-400">
                        {service.leadTime}
                      </span>
                      <button
                        type="button"
                        onClick={() => onInquireService(service)}
                        className="btn btn-sm btn-outline-info rounded-pill px-3 d-inline-flex align-items-center gap-1 fw-semibold"
                      >
                        Inquire <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
