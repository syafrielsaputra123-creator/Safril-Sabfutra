import { useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, Instagram, Linkedin, Mail, Send } from 'lucide-react';
import { PROFILE_INFO } from '../data/portfolioData';

export function ContactSection() {
  const [copiedKey, setCopiedKey] = useState<'email' | 'ig' | 'linkedin' | null>(null);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const handleCopy = async (value: string, key: 'email' | 'ig' | 'linkedin') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Clipboard fallback silently ignored if browser blocks permission
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!senderName.trim() || !message.trim()) return;

    const finalSubject = encodeURIComponent(
      subject.trim() || `Diskusi Kolaborasi MICE — ${senderName.trim()}`
    );
    const finalBody = encodeURIComponent(
      `Halo Safril Sabfutra,\n\nSaya ${senderName.trim()}.\n\n${message.trim()}\n\nSalam hangat,\n${senderName.trim()}`
    );

    window.location.href = `mailto:${PROFILE_INFO.email}?subject=${finalSubject}&body=${finalBody}`;
    setSubmittedNotice(true);
    window.setTimeout(() => setSubmittedNotice(false), 4000);
  };

  return (
    <>
      <section id="kontak" className="py-16 sm:py-20 bg-[#F8FAFC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Direct Channels */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-1.5 mb-4" aria-hidden="true">
                <span className="h-1.5 w-8 bg-[#38BDF8]" />
                <span className="h-1.5 w-5 bg-[#FACC15]" />
                <span className="h-1.5 w-4 bg-[#E11D48]" />
              </div>

              <p className="text-xs sm:text-sm font-semibold text-[#0284C7] mb-2">
                Kontak
              </p>
              <h2
                className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-900"
                style={{ textWrap: 'balance' }}
              >
                Terbuka untuk kolaborasi acara, kepanitiaan, dan magang MICE
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Silakan hubungi saya melalui surel atau media sosial berikut untuk mendiskusikan perencanaan acara, pemetaan transportasi venue, maupun manajemen logistik.
              </p>

              <div className="mt-8 space-y-3">
                {/* Email */}
                <div className="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${PROFILE_INFO.email}`}
                    className="flex items-center gap-3 min-w-0 flex-1 group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
                  >
                    <span className="w-10 h-10 rounded-lg bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-500">Email</p>
                      <p className="text-sm font-semibold text-slate-900 group-hover:text-[#0284C7] truncate">
                        {PROFILE_INFO.email}
                      </p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE_INFO.email, 'email')}
                    aria-label="Salin alamat email"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900 shrink-0 transition-colors"
                  >
                    {copiedKey === 'email' ? (
                      <Check className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* Instagram */}
                <div className="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between gap-3">
                  <a
                    href={PROFILE_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 min-w-0 flex-1 group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48]"
                  >
                    <span className="w-10 h-10 rounded-lg bg-[#FFE4E6] text-[#E11D48] flex items-center justify-center shrink-0">
                      <Instagram className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-500">Instagram</p>
                      <p className="text-sm font-semibold text-slate-900 group-hover:text-[#E11D48] truncate">
                        {PROFILE_INFO.instagramHandle}
                      </p>
                    </div>
                  </a>
                  <a
                    href={PROFILE_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Buka profil Instagram @adrastea06"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900 shrink-0 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>

                {/* LinkedIn */}
                <div className="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between gap-3">
                  <a
                    href={PROFILE_INFO.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 min-w-0 flex-1 group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
                  >
                    <span className="w-10 h-10 rounded-lg bg-[#FEF9C3] text-slate-900 flex items-center justify-center shrink-0">
                      <Linkedin className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-500">LinkedIn</p>
                      <p className="text-sm font-semibold text-slate-900 group-hover:text-[#0284C7] truncate">
                        {PROFILE_INFO.linkedinName}
                      </p>
                    </div>
                  </a>
                  <a
                    href={PROFILE_INFO.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Cari profil LinkedIn Safril Sabfutra"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900 shrink-0 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Quick Mailto Message Form */}
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold text-slate-900">
                Kirim Pesan Cepat
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Isi ringkasan kebutuhan acara atau pertanyaan Anda untuk langsung membuka draf email ke {PROFILE_INFO.email}.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Nama Lengkap
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Contoh: Nadia Pratama"
                      className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0284C7]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Topik / Nama Acara
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Contoh: Kolaborasi Logistik Pameran"
                      className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0284C7]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Pesan
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ceritakan singkat kebutuhan event, jadwal, atau posisi yang ingin didiskusikan..."
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0284C7]"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-[#0284C7] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
                  >
                    <Send className="w-4 h-4" />
                    <span>Kirim via Email</span>
                  </button>

                  {submittedNotice && (
                    <p className="text-xs font-medium text-[#0284C7]">
                      Aplikasi email Anda sedang dibuka dengan draf pesan ini.
                    </p>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Editorial Footer */}
      <footer className="bg-white border-t border-slate-200 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-3">
            <span className="font-display font-bold text-sm text-slate-900">
              Safril Sabfutra
            </span>
            <span aria-hidden="true">·</span>
            <span>© 2026 Portofolio Mahasiswa MICE</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a href="#pembuka" className="hover:text-slate-900 transition-colors">
              Pembuka
            </a>
            <a href="#tentang" className="hover:text-slate-900 transition-colors">
              Tentang
            </a>
            <a href="#keahlian" className="hover:text-slate-900 transition-colors">
              Keahlian
            </a>
            <a href="#karya" className="hover:text-slate-900 transition-colors">
              Karya
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
