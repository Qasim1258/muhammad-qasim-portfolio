import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import {
  handleCardPointerLeave,
  handleCardPointerMove,
  handleMagneticLeave,
  handleMagneticMove,
} from '../utils/interactiveEffects';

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

const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined;

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'validated-local' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const validate = (values: FormState): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.email.trim() || !emailPattern.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.subject.trim() || values.subject.trim().length < 3) {
      nextErrors.subject = 'Please provide a brief subject line.';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(form.subject.trim() || 'QA Engineering Inquiry');
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    return `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus('error');
      setStatusMessage('Please fix the highlighted fields before continuing.');
      return;
    }

    if (FORMSPREE_ENDPOINT) {
      try {
        setStatus('submitting');
        setStatusMessage('');
        const response = await fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(form),
        });

        if (!response.ok) {
          throw new Error('Form endpoint returned an error.');
        }

        setStatus('sent');
        setStatusMessage('Your inquiry has been submitted via the configured form service.');
        setForm({ name: '', email: '', subject: '', message: '' });
      } catch {
        setStatus('error');
        setStatusMessage(
          'Unable to reach the configured form service right now. Please email or message via WhatsApp directly.'
        );
      }
      return;
    }

    // Frontend-only mode: honestly validate & prepare mailto/WhatsApp dispatch without claiming silent backend delivery
    setStatus('validated-local');
    setStatusMessage(
      'Your message is validated and ready to send. Since this static portfolio does not include a live mail server, click "Send via Email Client" below or connect a Formspree/API endpoint (documented in README.md).'
    );
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-10 border-t border-[#F5EBDD]/8 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="gsap-reveal max-w-2xl space-y-3">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#FF9A42] uppercase">
            Contact
          </p>
          <h2
            id="contact-heading"
            className="font-display text-3xl font-bold tracking-tight text-[#F5EBDD] sm:text-4xl"
          >
            Available for full-time SQA roles, QA automation consulting, and product testing.
          </h2>
          <p className="text-base leading-relaxed text-[#B8A392]">
            Reach out directly via email, WhatsApp, or LinkedIn—or compose an inquiry below.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct Channels Column */}
          <div className="lg:col-span-5 space-y-4">
            <div
              onMouseMove={(e) => handleCardPointerMove(e, false)}
              onMouseLeave={handleCardPointerLeave}
              className="gsap-stagger-card spotlight-card rounded-2xl p-6 sm:p-7 space-y-6"
            >
              <div>
                <h3 className="font-display text-xl font-semibold text-[#F5EBDD]">
                  Direct Contact Details
                </h3>
                <p className="mt-1.5 text-sm text-[#B8A392]">
                  {PERSONAL_INFO.name} · {PERSONAL_INFO.title}
                </p>
              </div>

              <div className="space-y-4">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="flex items-start gap-3.5 rounded-xl border border-[#F5EBDD]/8 bg-[#100903]/60 p-3.5 transition-colors hover:border-[#FF6A19]/45"
                >
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#FF9A42]" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs text-[#8D7765]">Email</p>
                    <p className="truncate text-sm font-medium text-[#F5EBDD]">
                      {PERSONAL_INFO.email}
                    </p>
                  </div>
                </a>

                <a
                  href={`tel:${PERSONAL_INFO.phoneRaw}`}
                  className="flex items-start gap-3.5 rounded-xl border border-[#F5EBDD]/8 bg-[#100903]/60 p-3.5 transition-colors hover:border-[#FF6A19]/45"
                >
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#FF9A42]" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#8D7765]">Phone</p>
                    <p className="font-mono-spec text-sm font-medium text-[#F5EBDD]">
                      {PERSONAL_INFO.phoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={PERSONAL_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#FF6A19]/30 bg-gradient-to-r from-[#FF6A19]/15 to-[#1D1008] p-3.5 transition-colors hover:border-[#FF9A42]"
                >
                  <div className="flex items-center gap-3.5">
                    <MessageCircle className="h-5 w-5 shrink-0 text-[#FF9A42]" aria-hidden="true" />
                    <div>
                      <p className="text-xs text-[#FF9A42]">WhatsApp Direct Chat</p>
                      <p className="font-mono-spec text-sm font-medium text-[#F5EBDD]">
                        {PERSONAL_INFO.phoneDisplay}
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-[#FF9A42]" aria-hidden="true" />
                </a>

                <div className="flex items-start gap-3.5 rounded-xl border border-[#F5EBDD]/8 bg-[#100903]/60 p-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#FF9A42]" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#8D7765]">Location</p>
                    <p className="text-sm font-medium text-[#F5EBDD]">{PERSONAL_INFO.location}</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-[#F5EBDD]/8 pt-5">
                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-espresso-secondary inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0"
                >
                  <Linkedin className="h-4 w-4 text-[#FF9A42]" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-espresso-secondary inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0"
                >
                  <Github className="h-4 w-4 text-[#FF9A42]" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form Column */}
          <div className="lg:col-span-7">
            <form
              noValidate
              onSubmit={handleSubmit}
              onMouseMove={(e) => handleCardPointerMove(e, false)}
              onMouseLeave={handleCardPointerLeave}
              className="gsap-stagger-card spotlight-card rounded-2xl p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-[#F5EBDD]">
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: undefined });
                    }}
                    placeholder="Muhammad Qasim"
                    aria-invalid={Boolean(errors.name)}
                    className="mt-2 w-full rounded-xl border border-[#F5EBDD]/12 bg-[#100903]/85 px-4 py-3 text-sm text-[#F5EBDD] placeholder:text-[#8D7765] transition-colors focus:border-[#FF6A19] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-[#FF9A42]" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-[#F5EBDD]">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    className="mt-2 w-full rounded-xl border border-[#F5EBDD]/12 bg-[#100903]/85 px-4 py-3 text-sm text-[#F5EBDD] placeholder:text-[#8D7765] transition-colors focus:border-[#FF6A19] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-[#FF9A42]" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-medium text-[#F5EBDD]">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => {
                    setForm({ ...form, subject: e.target.value });
                    if (errors.subject) setErrors({ ...errors, subject: undefined });
                  }}
                  placeholder="SQA Role / Automation Project Inquiry"
                  aria-invalid={Boolean(errors.subject)}
                  className="mt-2 w-full rounded-xl border border-[#F5EBDD]/12 bg-[#100903]/85 px-4 py-3 text-sm text-[#F5EBDD] placeholder:text-[#8D7765] transition-colors focus:border-[#FF6A19] focus:outline-none"
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-[#FF9A42]" role="alert">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-[#F5EBDD]">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: undefined });
                  }}
                  placeholder="Share details about your QA requirements, team, or timeline..."
                  aria-invalid={Boolean(errors.message)}
                  className="mt-2 w-full resize-y rounded-xl border border-[#F5EBDD]/12 bg-[#100903]/85 px-4 py-3 text-sm text-[#F5EBDD] placeholder:text-[#8D7765] transition-colors focus:border-[#FF6A19] focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-[#FF9A42]" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Status Feedback Banner */}
              {status !== 'idle' && status !== 'submitting' && statusMessage && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`rounded-xl border p-4 text-xs leading-relaxed ${
                    status === 'error'
                      ? 'border-red-500/40 bg-red-950/30 text-[#F5EBDD]'
                      : 'border-[#FF9A42]/35 bg-[#100903]/85 text-[#F5EBDD]'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {status === 'error' ? (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
                    ) : (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF9A42]" aria-hidden="true" />
                    )}
                    <div className="space-y-3">
                      <p>{statusMessage}</p>
                      {status === 'validated-local' && (
                        <div className="flex flex-wrap gap-2.5">
                          <a
                            href={buildMailtoHref()}
                            className="btn-amber-primary inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold"
                          >
                            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Send via Email Client</span>
                          </a>
                          <a
                            href={PERSONAL_INFO.whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-espresso-secondary inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium"
                          >
                            <MessageCircle className="h-3.5 w-3.5 text-[#FF9A42]" aria-hidden="true" />
                            <span>Chat on WhatsApp</span>
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  onMouseMove={handleMagneticMove}
                  onMouseLeave={handleMagneticLeave}
                  className="btn-amber-primary inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold whitespace-nowrap shrink-0 disabled:opacity-60"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{status === 'submitting' ? 'Sending...' : 'Prepare & Send Inquiry'}</span>
                </button>

                <p className="text-xs text-[#8D7765]">
                  {FORMSPREE_ENDPOINT
                    ? 'Connected to external form relay.'
                    : 'Validates locally · Opens email client or connects to Formspree.'}
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
