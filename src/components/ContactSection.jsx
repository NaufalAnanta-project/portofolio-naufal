import { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';
import { CONTACT, CONTENT } from '../data/portfolioData';
import Reveal from './Reveal';

export default function ContactSection() {
  const { lang } = usePreferences();
  const section = CONTENT[lang].contactSection;
  const L = section.labels;

  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      const input = document.createElement('input');
      input.value = CONTACT.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMsg(L.errorMsg);
      return;
    }
    setSubmitted(true);
  };

  const buildWhatsAppUrl = () => {
    const greeting =
      lang === 'id'
        ? `Halo Naufal, saya ${formData.name} (${formData.email}).${
            formData.subject ? ` Perihal: ${formData.subject}.` : ''
          }\n\n${formData.message}`
        : `Hello Naufal, I am ${formData.name} (${formData.email}).${
            formData.subject ? ` Subject: ${formData.subject}.` : ''
          }\n\n${formData.message}`;
    return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(greeting)}`;
  };

  const buildMailtoUrl = () => {
    const subject =
      formData.subject ||
      (lang === 'id'
        ? `Pesan Portofolio dari ${formData.name || 'Pengunjung'}`
        : `Portfolio Inquiry from ${formData.name || 'Visitor'}`);
    const body = `${L.nameLabel}: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`;
    return `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="kontak" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-xs font-medium uppercase tracking-widest text-cyan-600 dark:text-[#06B6D4]">
                {section.eyebrow}
              </span>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                {section.title}
              </h2>
            </div>
            <p className="max-w-md text-sm text-slate-600 dark:text-slate-400">
              {section.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Direct Contact Bento Cards */}
          <Reveal className="lg:col-span-5">
            <div className="flex flex-col gap-3.5">
              {/* Location Card */}
              <div className="glass-card rounded-2xl p-5 transition-colors hover:border-cyan-500/30">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-500/35 bg-blue-500/15 text-blue-600 dark:text-blue-400">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {L.location}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                      {CONTACT.address[lang]}
                    </p>
                  </div>
                </div>
              </div>

              {/* WhatsApp / Phone Card */}
              <div className="glass-card rounded-2xl p-5 transition-colors hover:border-emerald-500/40">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/35 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <p className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {L.phone}
                    </p>
                    <p className="mt-1 font-tech text-base font-semibold text-slate-900 dark:text-white">
                      {CONTACT.phoneDisplay}
                    </p>
                    <a
                      href={`https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(
                        lang === 'id'
                          ? 'Halo Naufal, saya melihat portofolio Anda dan ingin terhubung.'
                          : 'Hello Naufal, I saw your portfolio and would like to connect.'
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-2 rounded-xl bg-emerald-500/15 px-4 py-2 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-500/40 transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-500 hover:text-white dark:text-emerald-300 dark:hover:text-slate-950"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>{L.whatsappAction}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Email Card with One-Click Copy + Mailto */}
              <div className="glass-card rounded-2xl p-5 transition-colors hover:border-cyan-500/40">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-500/35 bg-cyan-500/15 text-cyan-600 dark:text-cyan-400">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {L.email}
                    </p>
                    <p className="mt-1 truncate font-tech text-sm font-semibold text-slate-900 dark:text-white sm:text-base">
                      {CONTACT.email}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold ring-1 transition-all duration-200 ${
                          copied
                            ? 'bg-emerald-500/20 text-emerald-700 ring-emerald-500/50 dark:text-emerald-300'
                            : 'bg-slate-100 text-slate-700 ring-slate-300 hover:bg-slate-200 hover:text-slate-900 dark:bg-slate-800/90 dark:text-slate-200 dark:ring-slate-700 dark:hover:bg-slate-800 dark:hover:text-white dark:hover:ring-cyan-500/50'
                        }`}
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span>{L.copied}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
                            <span>{L.copyEmail}</span>
                          </>
                        )}
                      </button>

                      <a
                        href={`mailto:${CONTACT.email}`}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-500/15 px-3.5 py-2 text-xs font-semibold text-cyan-700 ring-1 ring-cyan-500/40 transition-all duration-200 hover:-translate-y-0.5 hover:bg-cyan-500/25 dark:text-cyan-300 dark:hover:text-white"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>{L.sendEmail}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Interactive Contact Form */}
          <Reveal delay={110} className="lg:col-span-7">
            <div className="glass-card h-full rounded-3xl p-6 sm:p-8">
              <div className="mb-6 flex items-center justify-between gap-2">
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {L.formTitle}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {L.formSubtitle}
                  </p>
                </div>
                <span className="hidden rounded-full border border-slate-200 bg-slate-100 px-3 py-1 font-mono text-[11px] text-cyan-700 dark:border-slate-700/80 dark:bg-[#090D16] dark:text-cyan-400 sm:inline-flex">
                  {L.formBadge}
                </span>
              </div>

              {submitted ? (
                <div className="flex flex-col items-start justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6">
                  <div className="flex items-center gap-2.5 text-emerald-700 dark:text-emerald-300">
                    <Check className="h-5 w-5" />
                    <h4 className="font-display text-base font-bold">
                      {L.successTitle}
                    </h4>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {L.successDescPrefix}{' '}
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {formData.name}
                    </span>
                    . {L.successDescSuffix}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-semibold text-white transition-transform hover:-translate-y-0.5 dark:text-slate-950"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>{L.openWa}</span>
                    </a>
                    <a
                      href={buildMailtoUrl()}
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#06B6D4] px-4 py-2.5 text-xs font-semibold text-white transition-transform hover:-translate-y-0.5"
                    >
                      <Mail className="h-4 w-4" />
                      <span>{L.openMail}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({ name: '', email: '', subject: '', message: '' });
                      }}
                      className="rounded-xl border border-slate-300 px-4 py-2.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
                    >
                      {L.writeNew}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
                      >
                        {L.nameLabel}
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder={L.namePlaceholder}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-cyan-500/20 dark:border-slate-800 dark:bg-[#090D16]/85 dark:text-white dark:placeholder-slate-500"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
                      >
                        {L.emailLabel}
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder={L.emailPlaceholder}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-cyan-500/20 dark:border-slate-800 dark:bg-[#090D16]/85 dark:text-white dark:placeholder-slate-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      {L.subjectLabel}
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder={L.subjectPlaceholder}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-cyan-500/20 dark:border-slate-800 dark:bg-[#090D16]/85 dark:text-white dark:placeholder-slate-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      {L.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder={L.messagePlaceholder}
                      className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-cyan-500/20 dark:border-slate-800 dark:bg-[#090D16]/85 dark:text-white dark:placeholder-slate-500"
                    />
                  </div>

                  {errorMsg && (
                    <p className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2 text-xs text-rose-700 dark:text-rose-300">
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#06B6D4] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-cyan-500/30"
                    >
                      <Send className="h-4 w-4" />
                      <span>{L.submitBtn}</span>
                    </button>
                    <span className="font-mono text-[11px] text-slate-500">
                      {L.formNote}
                    </span>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
