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
import { CONTACT } from '../data/portfolioData';
import Reveal from './Reveal';

export default function ContactSection() {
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
      // Fallback jika clipboard API dibatasi browser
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
      setErrorMsg('Mohon lengkapi nama, email, dan pesan Anda terlebih dahulu.');
      return;
    }
    setSubmitted(true);
  };

  const buildWhatsAppUrl = () => {
    const text = formData.name
      ? `Halo Naufal, saya ${formData.name} (${formData.email}).${
          formData.subject ? ` Perihal: ${formData.subject}.` : ''
        }\n\n${formData.message}`
      : 'Halo Naufal, saya ingin berdiskusi mengenai peluang kolaborasi atau informasi lebih lanjut.';
    return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  const buildMailtoUrl = () => {
    const subject = formData.subject || `Pesan Portofolio dari ${formData.name || 'Pengunjung'}`;
    const body = `Nama: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`;
    return `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="kontak" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-xs font-medium uppercase tracking-widest text-[#06B6D4]">
                04 // Terhubung Langsung
              </span>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Kontak &amp; Kolaborasi
              </h2>
            </div>
            <p className="max-w-md text-sm text-slate-400">
              Jangan ragu untuk menghubungi saya melalui WhatsApp, email, atau formulir pesan di bawah ini.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left Column: Direct Contact Bento Cards */}
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between gap-4">
              {/* Location Card */}
              <div className="rounded-2xl border border-slate-800/90 bg-slate-900/55 p-5 backdrop-blur-md transition-colors hover:border-slate-700">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-500/35 bg-blue-500/15 text-blue-400">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                      Lokasi
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-200">
                      {CONTACT.address}
                    </p>
                  </div>
                </div>
              </div>

              {/* WhatsApp / Phone Card */}
              <div className="rounded-2xl border border-slate-800/90 bg-slate-900/55 p-5 backdrop-blur-md transition-colors hover:border-emerald-500/40">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/35 bg-emerald-500/15 text-emerald-400">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                      Telepon / WhatsApp
                    </p>
                    <p className="mt-1 font-tech text-base font-semibold text-white">
                      {CONTACT.phoneDisplay}
                    </p>
                    <a
                      href={`https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(
                        'Halo Naufal, saya melihat portofolio Anda dan ingin terhubung.'
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-2 rounded-xl bg-emerald-500/15 px-4 py-2 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-500/40 transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-500 hover:text-slate-950"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Chat via WhatsApp</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Email Card with One-Click Copy + Mailto */}
              <div className="rounded-2xl border border-slate-800/90 bg-slate-900/55 p-5 backdrop-blur-md transition-colors hover:border-cyan-500/40">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-500/35 bg-cyan-500/15 text-cyan-400">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                      Email
                    </p>
                    <p className="mt-1 truncate font-tech text-sm font-semibold text-white sm:text-base">
                      {CONTACT.email}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold ring-1 transition-all duration-200 ${
                          copied
                            ? 'bg-emerald-500/20 text-emerald-300 ring-emerald-500/50'
                            : 'bg-slate-800/90 text-slate-200 ring-slate-700 hover:bg-slate-800 hover:text-white hover:ring-cyan-500/50'
                        }`}
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span>Email Tersalin!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5 text-cyan-400" />
                            <span>Salin Email</span>
                          </>
                        )}
                      </button>

                      <a
                        href={`mailto:${CONTACT.email}`}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-500/15 px-3.5 py-2 text-xs font-semibold text-cyan-300 ring-1 ring-cyan-500/40 transition-all duration-200 hover:-translate-y-0.5 hover:bg-cyan-500/25 hover:text-white"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Kirim Email</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Interactive Contact Form */}
          <Reveal delay={110} className="lg:col-span-7">
            <div className="h-full rounded-3xl border border-slate-800/90 bg-slate-900/55 p-6 backdrop-blur-md sm:p-8">
              <div className="mb-6 flex items-center justify-between gap-2">
                <div>
                  <h3 className="font-display text-lg font-bold text-white">
                    Kirim Pesan Cepat
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-400">
                    Isi formulir ini lalu kirim langsung melalui email atau WhatsApp.
                  </p>
                </div>
                <span className="hidden rounded-full border border-slate-700/80 bg-[#090D16] px-3 py-1 font-mono text-[11px] text-cyan-400 sm:inline-flex">
                  Responsif &amp; Interaktif
                </span>
              </div>

              {submitted ? (
                <div className="flex flex-col items-start justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6">
                  <div className="flex items-center gap-2.5 text-emerald-300">
                    <Check className="h-5 w-5" />
                    <h4 className="font-display text-base font-bold">
                      Pesan Siap Dikirim!
                    </h4>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    Terima kasih, <span className="font-semibold text-white">{formData.name}</span>.
                    Pilih kanal di bawah ini untuk meneruskan pesan Anda secara langsung:
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-semibold text-slate-950 transition-transform hover:-translate-y-0.5"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Buka di WhatsApp</span>
                    </a>
                    <a
                      href={buildMailtoUrl()}
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#06B6D4] px-4 py-2.5 text-xs font-semibold text-white transition-transform hover:-translate-y-0.5"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Buka Aplikasi Email</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({ name: '', email: '', subject: '', message: '' });
                      }}
                      className="rounded-xl border border-slate-700 px-4 py-2.5 text-xs font-medium text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
                    >
                      Tulis Pesan Baru
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-medium text-slate-300"
                      >
                        Nama Lengkap
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Contoh: Budi Santoso"
                        className="w-full rounded-xl border border-slate-800 bg-[#090D16]/85 px-4 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-xs font-medium text-slate-300"
                      >
                        Alamat Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="nama@perusahaan.com"
                        className="w-full rounded-xl border border-slate-800 bg-[#090D16]/85 px-4 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-1.5 block text-xs font-medium text-slate-300"
                    >
                      Subjek (Opsional)
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Contoh: Peluang Magang / Kolaborasi Proyek"
                      className="w-full rounded-xl border border-slate-800 bg-[#090D16]/85 px-4 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-xs font-medium text-slate-300"
                    >
                      Pesan
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tuliskan pesan atau keperluan Anda di sini..."
                      className="w-full resize-none rounded-xl border border-slate-800 bg-[#090D16]/85 px-4 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
                    />
                  </div>

                  {errorMsg && (
                    <p className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2 text-xs text-rose-300">
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#06B6D4] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-cyan-500/30"
                    >
                      <Send className="h-4 w-4" />
                      <span>Kirim Pesan</span>
                    </button>
                    <span className="font-mono text-[11px] text-slate-500">
                      *Pesan dikirim via WhatsApp / Email Anda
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

