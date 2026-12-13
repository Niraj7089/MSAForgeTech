import React, { useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Globe,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  UserCheck,
} from 'lucide-react';
import { COMPANY_INFO, SERVICES } from '../data/companyData';

export const ContactSection: React.FC<{ preselectedService?: string }> = ({
  preselectedService,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(preselectedService || SERVICES[0].title);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const whatsappDirectUrl = `${COMPANY_INFO.whatsappHref}?text=${encodeURIComponent(
    `Hello MSA ForgeTech! My name is ${name || 'a prospective client'} (${phone || email || 'N/A'}). Looking for: ${service}.\n${message}`
  )}`;

  return (
    <section id="contact-us" className="relative py-24 border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl mb-12">
          <span className="badge rounded-pill bg-primary bg-opacity-25 text-info border border-info border-opacity-25 px-3 py-2 mb-3">
            Get In Touch
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white leading-tight">
            Ready to start your project?
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-300">
            Fill out the form below or connect with our team directly via WhatsApp or phone.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Bootstrap Styled Interactive Inquiry Form */}
          <div className="lg:col-span-7 tech-glass-card rounded-4 p-6 sm:p-10">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="space-y-4"
            >
              <div className="row g-3">
                <div className="col-sm-6">
                  <label className="form-label text-xs fw-semibold text-slate-300">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="form-control bg-dark text-white border-secondary rounded-3 py-2.5"
                  />
                </div>
                <div className="col-sm-6">
                  <label className="form-label text-xs fw-semibold text-slate-300">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="form-control bg-dark text-white border-secondary rounded-3 py-2.5"
                  />
                </div>
              </div>

              <div className="row g-3">
                <div className="col-sm-6">
                  <label className="form-label text-xs fw-semibold text-slate-300">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="form-control bg-dark text-white border-secondary rounded-3 py-2.5"
                  />
                </div>
                <div className="col-sm-6">
                  <label className="form-label text-xs fw-semibold text-slate-300">
                    Service Needed *
                  </label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="form-select bg-dark text-white border-secondary rounded-3 py-2.5"
                  >
                    <optgroup label="IT & Digital Services">
                      {SERVICES.filter((s) => s.pillar === 'software').map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="3D CAD & Printing">
                      {SERVICES.filter((s) => s.pillar === 'engineering').map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </div>
              </div>

              <div>
                <label className="form-label text-xs fw-semibold text-slate-300">
                  Project Details *
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us briefly what you need..."
                  className="form-control bg-dark text-white border-secondary rounded-3 py-2.5"
                />
              </div>

              <div className="d-flex flex-column flex-sm-row gap-3 pt-2">
                <button
                  type="submit"
                  className="btn btn-primary rounded-pill flex-fill py-3 fw-semibold d-inline-flex align-items-center justify-content-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline-info rounded-pill flex-fill py-3 fw-semibold d-inline-flex align-items-center justify-content-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
              </div>

              {submitted && (
                <div className="alert alert-success rounded-3 mt-3 d-flex align-items-center gap-2 mb-0">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span className="small">
                    Thank you! Click <strong>Chat on WhatsApp</strong> or call{' '}
                    <a href={COMPANY_INFO.phoneHref} className="fw-bold text-decoration-underline">
                      {COMPANY_INFO.phoneDisplay}
                    </a>{' '}
                    for immediate assistance.
                  </span>
                </div>
              )}
            </form>
          </div>

          {/* Address & Contact Card (Akshay mentioned only at the end!) */}
          <div className="lg:col-span-5 tech-glass-card rounded-4 p-7 sm:p-9 space-y-6">
            <div>
              <h3 className="font-display text-2xl font-bold text-white">
                Address &amp; Contact
              </h3>
              <p className="text-sm text-info mt-1">{COMPANY_INFO.brandName}</p>
            </div>

            <div className="space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-info shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs text-slate-400">Address</div>
                  <p className="mt-0.5 text-slate-200 leading-relaxed mb-0">
                    {COMPANY_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-info shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs text-slate-400">Phone &amp; WhatsApp</div>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="mt-0.5 d-inline-block fw-semibold text-base text-white hover:text-info"
                  >
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Globe className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs text-slate-400">Website</div>
                  <a
                    href={COMPANY_INFO.website}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-0.5 d-inline-block text-info hover:underline fw-medium"
                  >
                    {COMPANY_INFO.websiteDisplay}
                  </a>
                </div>
              </div>

              {/* Akshay Name Placed Only at the End of Contact Details */}
              <div className="flex items-start gap-3 pt-3 border-t border-white/10">
                <UserCheck className="w-5 h-5 text-info shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs text-slate-400">Contact Person</div>
                  <div className="mt-0.5 fw-semibold text-white text-base">
                    {COMPANY_INFO.contactLead}
                  </div>
                </div>
              </div>
            </div>

            <a
              href={COMPANY_INFO.mapsQueryUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline-light rounded-pill w-100 py-2.5 px-4 d-flex align-items-center justify-content-between text-xs fw-semibold"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="w-4 h-4 text-info" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
