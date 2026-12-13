import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Bot,
  Maximize2,
  MessageSquare,
  Minimize2,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import { COMPANY_INFO, SERVICES } from '../data/companyData';

interface ChatAction {
  label: string;
  href?: string;
  sectionId?: string;
  external?: boolean;
}

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  actions?: ChatAction[];
}

const STARTER_PROMPTS = [
  'What IT services do you offer?',
  'Tell me about Android & Mobile apps',
  'Tell me about 3D CAD & Printing',
  'How do I contact you?',
];

function buildBotReply(rawQuery: string): { text: string; actions?: ChatAction[] } {
  const q = rawQuery.trim().toLowerCase();

  if (
    /^(hi+|hii+|hello+|hey+|helo+|namaste|good\s*(morning|afternoon|evening)|how\s*are\s*you|yo)\b[!.?]*$/i.test(
      q
    ) ||
    (q.length <= 14 && (q.startsWith('hi') || q.startsWith('hello') || q.startsWith('hey')))
  ) {
    return {
      text:
        `Hi there! Welcome to MSA ForgeTech — "${COMPANY_INFO.tagline}".\n` +
        `How can I help you today? Feel free to ask about our IT & software services, 3D CAD & printing, or how to get started.`,
      actions: [
        { label: 'View Services', sectionId: 'services' },
        { label: 'Contact Us', sectionId: 'contact-us' },
      ],
    };
  }

  if (/^(thanks|thank\s*you|thx|ok|okay|cool|great|awesome|bye|goodbye)[!.?]*$/i.test(q)) {
    return {
      text: `You're welcome! Let me know if you need any help or want to chat directly on WhatsApp.`,
      actions: [
        { label: 'Contact Form', sectionId: 'contact-us' },
        { label: 'WhatsApp', href: COMPANY_INFO.whatsappHref, external: true },
      ],
    };
  }

  if (
    q.includes('create an app') ||
    q.includes('build an app') ||
    q.includes('make an app') ||
    q.includes('want an app') ||
    q.includes('mobile app') ||
    q.includes('android') ||
    q.includes('ios')
  ) {
    return {
      text:
        `If you want to create an app, here is what MSA ForgeTech delivers end-to-end:\n` +
        `• UI/UX Design: Interactive wireframes & modern mobile screens\n` +
        `• App Development: Native Android (Kotlin) or cross-platform iOS & Android\n` +
        `• Backend & Database: Secure REST/Cloud APIs, authentication & real-time sync\n` +
        `• Launch & Support: Play Store / App Store deployment & post-launch maintenance\n` +
        `• Typical Timeline: 3–8 weeks depending on features.`,
      actions: [
        { label: 'Request App Quote', sectionId: 'contact-us' },
        { label: 'WhatsApp Us', href: COMPANY_INFO.whatsappHref, external: true },
      ],
    };
  }

  if (
    q.includes('website') ||
    q.includes('web dev') ||
    q.includes('web app') ||
    q.includes('portal') ||
    q.includes('saas')
  ) {
    return {
      text:
        `For Web Development, MSA ForgeTech delivers:\n` +
        `• Responsive UI/UX built with React / Next.js & modern styling\n` +
        `• Fast, SEO-ready architecture with SSL & cloud deployment\n` +
        `• Custom admin panels, inquiry/CRM forms, or API integrations\n` +
        `• Typical Timeline: 2–4 weeks.`,
      actions: [{ label: 'Start Web Project', sectionId: 'contact-us' }],
    };
  }

  if (q.includes('price') || q.includes('cost') || q.includes('quote') || q.includes('budget')) {
    return {
      text:
        `Project pricing depends on scope, features, or 3D print material/volume.\n` +
        `Share your requirements in our Contact form or message us on WhatsApp (${COMPANY_INFO.phoneDisplay}) for a free, accurate estimate.`,
      actions: [
        { label: 'Get Free Quote', sectionId: 'contact-us' },
        { label: 'WhatsApp', href: COMPANY_INFO.whatsappHref, external: true },
      ],
    };
  }

  if (q.includes('cloud') || q.includes('database') || q.includes('information management')) {
    return {
      text:
        `We offer Cloud Application Development (3–6 wks), Database Development (1–3 wks), and Information Management (2–5 wks) for scalable backends, BI dashboards, and data governance.`,
      actions: [{ label: 'Inquire Now', sectionId: 'contact-us' }],
    };
  }

  if (q.includes('security') || q.includes('cyber')) {
    const s = SERVICES.find((x) => x.id === 'information-security')!;
    return {
      text: `${s.title} (${s.leadTime}):\n${s.description}`,
      actions: [{ label: 'Request Audit', sectionId: 'contact-us' }],
    };
  }

  if (q.includes('graphic') || q.includes('marketing') || q.includes('seo')) {
    return {
      text:
        `We offer Graphic Design (brand identity, UI visuals, brochures) and Digital Marketing (SEO, LinkedIn & Meta ads, lead generation).`,
      actions: [{ label: 'View Services', sectionId: 'services' }],
    };
  }

  if (
    q.includes('3d') ||
    q.includes('cad') ||
    q.includes('fdm') ||
    q.includes('sheet') ||
    q.includes('print') ||
    q.includes('product')
  ) {
    return {
      text:
        `Our 3D Engineering & Printing services include:\n` +
        `• 3D CAD Modeling (24–72 hrs)\n` +
        `• FDM 3D Printing (PLA+, PETG, ABS, TPU, Nylon-CF — 1–3 days)\n` +
        `• Sheet Metal Design & Product Development\n` +
        `• General Printing Services (A0–A4 blueprints & manuals)`,
      actions: [{ label: 'Inquire for 3D', sectionId: 'contact-us' }],
    };
  }

  if (
    q.includes('it') ||
    q.includes('software') ||
    q.includes('app') ||
    q.includes('mobile') ||
    q.includes('web') ||
    q.includes('application')
  ) {
    return {
      text:
        `Our IT & Digital Services cover:\n` +
        `• Web Development & Application Development\n` +
        `• Android & Mobile Application Development\n` +
        `• Cloud Apps, Database Dev, Info Management & Info Security\n` +
        `• Graphic Design & Digital Marketing`,
      actions: [
        { label: 'Browse Services', sectionId: 'services' },
        { label: 'Inquire Now', sectionId: 'contact-us' },
      ],
    };
  }

  if (
    q.includes('address') ||
    q.includes('location') ||
    q.includes('phone') ||
    q.includes('contact') ||
    q.includes('whatsapp') ||
    q.includes('pune')
  ) {
    return {
      text:
        `Address & Contact:\n` +
        `• Phone / WhatsApp: ${COMPANY_INFO.phoneDisplay}\n` +
        `• Address: ${COMPANY_INFO.address}\n` +
        `• Website: ${COMPANY_INFO.websiteDisplay}\n` +
        `• Contact Person: ${COMPANY_INFO.contactLead}`,
      actions: [
        { label: 'Contact Form', sectionId: 'contact-us' },
        { label: 'Google Maps', href: COMPANY_INFO.mapsQueryUrl, external: true },
      ],
    };
  }

  if (q.includes('service') || q.includes('offer')) {
    return {
      text:
        `We offer 10 IT & Digital Services (Web, Android, Mobile Apps, Custom Apps, Cloud, Database, Info Management, Info Security, Graphic Design, Digital Marketing) and 5 Engineering & 3D Printing services (3D CAD, FDM 3D Printing, Sheet Metal, Product Development, General Printing).`,
      actions: [{ label: 'View All Services', sectionId: 'services' }],
    };
  }

  return {
    text: `Could you clarify what you're looking for? You can ask about our IT & Software services, 3D CAD & Printing, or our Address & Contact details.`,
    actions: [
      { label: 'View Services', sectionId: 'services' },
      { label: 'Contact Us', sectionId: 'contact-us' },
    ],
  };
}

interface ForgeAIChatbotProps {
  isOpen: boolean;
  onToggle: (open: boolean) => void;
  queuedPrompt?: { text: string; seq: number } | null;
}

export const ForgeAIChatbot: React.FC<ForgeAIChatbotProps> = ({
  isOpen,
  onToggle,
  queuedPrompt,
}) => {
  const [expanded, setExpanded] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: `Hi! I'm ForgeAI. Ask me about our IT services, software & mobile apps, 3D CAD & printing, or contact details.`,
    },
  ]);
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const lastSeqRef = useRef<number>(0);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const reply = buildBotReply(trimmed);
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}-${Math.random()}`, sender: 'user', text: trimmed },
      {
        id: `b-${Date.now() + 1}-${Math.random()}`,
        sender: 'bot',
        text: reply.text,
        actions: reply.actions,
      },
    ]);
    setInput('');
  };

  useEffect(() => {
    if (queuedPrompt && queuedPrompt.seq !== lastSeqRef.current) {
      lastSeqRef.current = queuedPrompt.seq;
      sendMessage(queuedPrompt.text);
    }
  }, [queuedPrompt]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen, expanded]);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {isOpen && (
        <div
          role="dialog"
          aria-label="ForgeAI Assistant"
          className={`flex flex-col rounded-4 border border-info border-opacity-25 bg-[#0B1221] text-white shadow-2xl overflow-hidden transition-all duration-300 ${
            expanded
              ? 'w-[calc(100vw-2.5rem)] sm:w-[700px] h-[82vh]'
              : 'w-[calc(100vw-2rem)] sm:w-[490px] md:w-[530px] h-[610px] max-h-[84vh]'
          }`}
        >
          <div className="flex items-center justify-between px-4 py-3 bg-[#060B18] border-b border-white/10">
            <div className="flex items-center gap-3">
              <img
                src={COMPANY_INFO.logoPath}
                alt="MSA ForgeTech"
                className="h-9 w-9 rounded-lg object-cover bg-white p-0.5"
              />
              <div>
                <div className="font-display text-sm font-bold flex items-center gap-2">
                  ForgeAI Assistant
                  <span className="inline-block h-2 w-2 rounded-full bg-info" />
                </div>
                <div className="text-xs text-info">{COMPANY_INFO.tagline}</div>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setExpanded(!expanded)}
                className="btn btn-sm text-slate-300 hover:text-white"
                title={expanded ? 'Compact' : 'Expand'}
                aria-label={expanded ? 'Compact' : 'Expand'}
              >
                {expanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={() => setMessages((prev) => [prev[0]])}
                className="btn btn-sm text-slate-300 hover:text-white"
                title="Reset"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onToggle(false)}
                className="btn btn-sm text-slate-300 hover:text-white"
                aria-label="Close ForgeAI"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#080E1C]">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                    m.sender === 'user'
                      ? 'bg-primary text-white'
                      : 'bg-slate-900 border border-white/10 text-slate-200'
                  }`}
                >
                  {m.text}
                </div>
                {m.actions && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {m.actions.map((act) =>
                      act.external && act.href ? (
                        <a
                          key={act.label}
                          href={act.href}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn-sm btn-outline-info rounded-pill d-inline-flex align-items-center gap-1"
                        >
                          {act.label}
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <button
                          key={act.label}
                          type="button"
                          onClick={() =>
                            act.sectionId &&
                            document
                              .getElementById(act.sectionId)
                              ?.scrollIntoView({ behavior: 'smooth' })
                          }
                          className="btn btn-sm btn-outline-light rounded-pill"
                        >
                          {act.label}
                        </button>
                      )
                    )}
                  </div>
                )}
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          <div className="border-t border-white/10 bg-[#060B18] px-3 py-2 flex gap-2 overflow-x-auto">
            {STARTER_PROMPTS.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => sendMessage(p)}
                className="btn btn-sm btn-outline-secondary text-light rounded-pill shrink-0 text-xs"
              >
                {p}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2 border-t border-white/10 bg-[#060B18] p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Say Hi or ask about services..."
              className="form-control bg-dark text-white border-secondary rounded-pill px-4 py-2 text-sm"
            />
            <button
              type="submit"
              aria-label="Send"
              className="btn btn-primary rounded-circle d-inline-flex align-items-center justify-content-center"
              style={{ width: 40, height: 40 }}
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      <div className="d-flex align-items-center gap-2">
        <a
          href={COMPANY_INFO.whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="btn btn-light rounded-pill px-4 py-2.5 fw-semibold shadow-lg d-inline-flex align-items-center gap-2"
        >
          <MessageSquare className="w-4 h-4 text-success" />
          <span className="d-none d-sm-inline">WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={() => onToggle(!isOpen)}
          className="btn btn-primary rounded-pill px-4 py-2.5 fw-semibold shadow-lg d-inline-flex align-items-center gap-2"
        >
          <Bot className="w-5 h-5 text-info" />
          <span>{isOpen ? 'Close ForgeAI' : 'Ask ForgeAI'}</span>
        </button>
      </div>
    </div>
  );
};
