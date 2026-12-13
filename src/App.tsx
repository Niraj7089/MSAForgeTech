import { useState } from 'react';
import { ArrowRight, Bot, Sparkles } from 'lucide-react';
import { Background3DCanvas } from './components/Background3DCanvas';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ForgeAIChatbot } from './components/ForgeAIChatbot';
import { Hero3DShowcase } from './components/Hero3DShowcase';
import { Navbar } from './components/Navbar';
import { ScrollReveal } from './components/ScrollReveal';
import { ServicesSection } from './components/ServicesSection';
import { COMPANY_INFO, type ServiceCapability, type ServiceCategory } from './data/companyData';

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Discover & Scope',
    desc: 'Share your app, website, cloud, or 3D engineering requirements.',
    progress: 33,
  },
  {
    num: '02',
    title: 'Design & Engineer',
    desc: 'Iterative software sprints or CAD & 3D prototyping with live previews.',
    progress: 68,
  },
  {
    num: '03',
    title: 'Launch & Scale',
    desc: 'Deploy securely to the cloud or ship precision 3D printed parts.',
    progress: 100,
  },
];

export function App() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | ServiceCategory>('apps-cloud');
  const [inquirySelection, setInquirySelection] = useState<{
    serviceTitle?: string;
    seq: number;
  }>({ seq: 0 });
  const [chatOpen, setChatOpen] = useState(false);

  const handleInquireService = (service: ServiceCapability) => {
    setInquirySelection((prev) => ({
      serviceTitle: service.title,
      seq: prev.seq + 1,
    }));
    document.getElementById('contact-us')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div id="top" className="relative min-h-screen flex flex-col tech-canvas-bg text-white">
      <Background3DCanvas />
      <div className="relative z-10 flex-1 flex flex-col">
        <Navbar onOpenChatbot={() => setChatOpen(true)} />

        <main className="flex-1">
          {/* FRONT PAGE HERO WITH AUTO-CYCLING & DOMAIN-SYNCED REALISTIC 3D SHOWCASE */}
          <section className="py-16 lg:py-24 border-b border-white/10">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="row g-5 align-items-center">
                <div className="col-lg-6 space-y-6">
                  <span className="badge rounded-pill bg-primary bg-opacity-25 border border-info border-opacity-25 text-info px-3 py-2 d-inline-flex align-items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    {COMPANY_INFO.tagline}
                  </span>

                  <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.6rem] font-bold tracking-tight leading-[1.07] text-white">
                    Custom Software, Cloud &amp;{' '}
                    <span className="text-info">3D Engineering</span> Built for Scale.
                  </h1>

                  <p className="text-lg text-slate-300 leading-relaxed mb-0">
                    {COMPANY_INFO.overview}
                  </p>

                  <div className="d-flex flex-wrap gap-3 pt-2">
                    <a
                      href="#services"
                      className="btn btn-primary rounded-pill px-4 py-3 fw-semibold d-inline-flex align-items-center gap-2 shadow"
                    >
                      Explore Services
                      <ArrowRight className="w-5 h-5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setChatOpen(true)}
                      className="btn btn-outline-info rounded-pill px-4 py-3 fw-semibold d-inline-flex align-items-center gap-2"
                    >
                      <Bot className="w-5 h-5" />
                      Ask ForgeAI
                    </button>
                  </div>
                </div>

                <div className="col-lg-6">
                  <Hero3DShowcase />
                </div>
              </div>
            </div>
          </section>

          {/* DOMAIN-MATCHED SERVICES WITH REAL PHOTOGRAPHY ONLY */}
          <ServicesSection
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            onInquireService={handleInquireService}
          />

          {/* BOOTSTRAP PROGRESS-BAR WORKFLOW */}
          <section id="process" className="py-24 border-b border-white/10">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <ScrollReveal>
                <div className="max-w-xl mb-12">
                  <span className="badge rounded-pill bg-primary bg-opacity-25 text-info border border-info border-opacity-25 px-3 py-2 mb-3">
                    Workflow
                  </span>
                  <h2 className="font-display text-4xl sm:text-5xl font-bold text-white leading-tight">
                    How we turn ideas into reality.
                  </h2>
                </div>
              </ScrollReveal>

              <div className="row g-4">
                {PROCESS_STEPS.map((step, i) => (
                  <div key={step.num} className="col-md-4">
                    <ScrollReveal delayMs={i * 80} className="h-100">
                      <div className="tech-glass-card rounded-4 p-4 sm:p-5 h-100 d-flex flex-column justify-content-between">
                        <div>
                          <div className="font-display text-3xl font-bold text-info">
                            {step.num}
                          </div>
                          <h3 className="mt-3 font-display text-2xl font-bold text-white">
                            {step.title}
                          </h3>
                          <p className="mt-2 text-base text-slate-300 leading-relaxed">
                            {step.desc}
                          </p>
                        </div>

                        <div className="mt-4">
                          <div className="progress bg-slate-800" style={{ height: 6 }}>
                            <div
                              className="progress-bar bg-info"
                              role="progressbar"
                              style={{ width: `${step.progress}%` }}
                              aria-valuenow={step.progress}
                              aria-valuemin={0}
                              aria-valuemax={100}
                            />
                          </div>
                        </div>
                      </div>
                    </ScrollReveal>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* CONTACT FORM & ADDRESS (Akshay mentioned only at the end) */}
          <ScrollReveal>
            <ContactSection
              key={inquirySelection.seq}
              preselectedService={inquirySelection.serviceTitle}
            />
          </ScrollReveal>
        </main>

        <Footer />
      </div>

      <ForgeAIChatbot isOpen={chatOpen} onToggle={setChatOpen} />
    </div>
  );
}

export default App;
