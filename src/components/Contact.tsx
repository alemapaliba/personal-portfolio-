import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { Reveal } from './Reveal';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedDraft, setPreparedDraft] = useState<{
    mailtoHref: string;
    plainText: string;
  } | null>(null);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const validate = (values: FormState): FormErrors => {
    const next: FormErrors = {};
    if (values.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_PATTERN.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (values.subject.trim().length < 3) {
      next.subject = 'Please add a short subject (at least 3 characters).';
    }
    if (values.message.trim().length < 15) {
      next.message = 'Please write a brief message (at least 15 characters).';
    }
    return next;
  };

  const handleFieldChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (preparedDraft) {
      setPreparedDraft(null);
      setCopiedDraft(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setPreparedDraft(null);
      return;
    }

    const cleanName = form.name.trim();
    const cleanEmail = form.email.trim();
    const cleanSubject = form.subject.trim();
    const cleanMessage = form.message.trim();

    const bodyText = [
      `Name: ${cleanName}`,
      `Reply-To: ${cleanEmail}`,
      '',
      cleanMessage,
    ].join('\n');

    const mailtoHref = `mailto:${encodeURIComponent(PROFILE.emailPlaceholder)}?subject=${encodeURIComponent(
      cleanSubject,
    )}&body=${encodeURIComponent(bodyText)}`;

    setErrors({});
    setPreparedDraft({
      mailtoHref,
      plainText: `To: ${PROFILE.emailPlaceholder}\nSubject: ${cleanSubject}\n\n${bodyText}`,
    });
  };

  const handleCopyDraft = async () => {
    if (!preparedDraft) return;
    try {
      await navigator.clipboard.writeText(preparedDraft.plainText);
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2000);
    } catch {
      setCopiedDraft(false);
    }
  };

  const directLinks = [
    {
      label: 'Email',
      value: PROFILE.emailPlaceholder,
      href: `mailto:${PROFILE.emailPlaceholder}`,
      icon: Mail,
      external: false,
    },
    {
      label: 'LinkedIn',
      value: PROFILE.linkedinDisplay,
      href: PROFILE.linkedinUrl,
      icon: Linkedin,
      external: true,
    },
    {
      label: 'GitHub',
      value: PROFILE.githubDisplay,
      href: PROFILE.githubUrl,
      icon: Github,
      external: true,
    },
    {
      label: 'WhatsApp',
      value: PROFILE.phoneDisplay,
      href: PROFILE.whatsappPlaceholder,
      icon: MessageCircle,
      external: true,
    },
  ];

  return (
    <section id="contact" className="py-16 sm:py-20 border-t border-white/[0.06]">
      <div>
        <Reveal>
          <div className="rounded-3xl bg-[#101725]/60 border border-white/[0.08] p-6 sm:p-8 xl:p-10 grid grid-cols-1 xl:grid-cols-12 gap-10 xl:gap-12 items-start">
            {/* Left column: headline & direct channels */}
            <div className="xl:col-span-5">
              <p className="text-xs font-medium text-[#22D3EE] mb-2">Contact</p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#F8FAFC] text-balance">
                Have a Project or Opportunity in Mind?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                I&apos;m always interested in connecting with people, exploring opportunities and
                building technology solutions that make a difference.
              </p>

              <div className="mt-9 pt-8 border-t border-white/[0.08] space-y-4">
                {directLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      target={link.external ? '_blank' : undefined}
                      rel={link.external ? 'noopener noreferrer' : undefined}
                      className="group flex items-center gap-4 p-3 -mx-3 rounded-xl hover:bg-[#101725] transition-colors"
                    >
                      <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#101725] border border-white/[0.08] text-[#22D3EE] group-hover:border-[#3B82F6]/50 transition-colors shrink-0">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-[#F8FAFC]">{link.label}</p>
                        <p className="text-xs text-[#94A3B8] truncate">{link.value}</p>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Right column: validated form with honest delivery handling */}
            <div className="xl:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[#F8FAFC] mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={form.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-[#080B12] border text-sm text-[#F8FAFC] placeholder:text-[#94A3B8]/60 transition-colors ${
                        errors.name
                          ? 'border-red-400/70 focus:border-red-400'
                          : 'border-white/[0.12] focus:border-[#3B82F6]'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-[#F8FAFC] mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-[#080B12] border text-sm text-[#F8FAFC] placeholder:text-[#94A3B8]/60 transition-colors ${
                        errors.email
                          ? 'border-red-400/70 focus:border-red-400'
                          : 'border-white/[0.12] focus:border-[#3B82F6]'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-medium text-[#F8FAFC] mb-1.5"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => handleFieldChange('subject', e.target.value)}
                    placeholder="Cloud opportunity, networking project, or collaboration"
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                    className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-[#080B12] border text-sm text-[#F8FAFC] placeholder:text-[#94A3B8]/60 transition-colors ${
                      errors.subject
                        ? 'border-red-400/70 focus:border-red-400'
                        : 'border-white/[0.12] focus:border-[#3B82F6]'
                    }`}
                  />
                  {errors.subject && (
                    <p
                      id="contact-subject-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.subject}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-[#F8FAFC] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    placeholder="Tell me about your role, project scope, or question..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className={`w-full px-3.5 py-2.5 rounded-lg bg-[#080B12] border text-sm text-[#F8FAFC] placeholder:text-[#94A3B8]/60 transition-colors resize-y ${
                      errors.message
                        ? 'border-red-400/70 focus:border-red-400'
                        : 'border-white/[0.12] focus:border-[#3B82F6]'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="btn-press inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-lg bg-[#3B82F6] hover:bg-[#2563EB] text-sm font-medium text-[#F8FAFC] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>

                  <p className="text-xs text-[#94A3B8] leading-relaxed sm:text-right max-w-xs">
                    Static site mode: messages aren&apos;t sent automatically until an email backend
                    (e.g., AWS API Gateway + SES) is connected.
                  </p>
                </div>

                {preparedDraft && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-4 rounded-xl bg-[#080B12] border border-[#22D3EE]/35 p-4 space-y-3 animate-panel-in"
                  >
                    <p className="text-sm font-medium text-[#F8FAFC]">
                      Message validated — backend delivery not yet configured
                    </p>
                    <p className="text-xs leading-relaxed text-[#94A3B8]">
                      Nothing was transmitted from this static page. Open your email app below to
                      send this message directly to{' '}
                      <span className="text-[#F8FAFC] font-medium">{PROFILE.emailPlaceholder}</span>
                      , or copy the draft.
                    </p>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href={preparedDraft.mailtoHref}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#3B82F6] hover:bg-[#2563EB] text-xs font-medium text-[#F8FAFC] transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Open in Email App</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyDraft}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-white/15 bg-[#101725] text-xs font-medium text-[#F8FAFC] hover:border-[#22D3EE]/60 transition-colors"
                      >
                        {copiedDraft ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#22D3EE]" aria-hidden="true" />
                            <span className="text-[#22D3EE]">Draft Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Copy Message Draft</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
