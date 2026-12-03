import { useState } from 'react';
import { ArrowRight, Compass } from 'lucide-react';
import { MICE_PILLARS, PROFILE_INFO } from '../data/portfolioData';

const LINE_BG = {
  sky: 'bg-[#38BDF8]',
  yellow: 'bg-[#FACC15]',
  red: 'bg-[#E11D48]',
};

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="pembuka"
      className="tokyo-grid-bg border-b border-slate-200 pt-8 pb-12 sm:pt-12 sm:pb-16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Split-Screen Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Typographic Hierarchy */}
          <div className="lg:col-span-6 flex flex-col justify-between bg-white border border-slate-200 rounded-xl p-6 sm:p-8 lg:p-10">
            <div>
              {/* Tokyo Neo 3-color structural bar */}
              <div className="flex items-center gap-1.5 mb-5" aria-hidden="true">
                <span className="h-1.5 w-10 bg-[#38BDF8]" />
                <span className="h-1.5 w-6 bg-[#FACC15]" />
                <span className="h-1.5 w-4 bg-[#E11D48]" />
              </div>

              <p className="text-xs sm:text-sm font-medium text-slate-500 mb-3">
                Mahasiswa MICE · Perencanaan Acara, Rute & Logistik
              </p>

              <h1
                className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.1]"
                style={{ textWrap: 'balance' }}
              >
                Safril Sabfutra
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-700 leading-relaxed max-w-xl">
                {PROFILE_INFO.tagline}
              </p>

              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                Menggabungkan ketelitian tata kelola acara berskala Meeting, Incentive, Conference, dan Exhibition dengan presisi navigasi transportasi publik serta sistem inventaris logistik yang terukur.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-4">
              <a
                href="#karya"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-[#E11D48] hover:bg-[#BE123C] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48]"
              >
                <span>Lihat Karya Pilihan</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#tentang"
                className="inline-flex items-center justify-center min-h-[44px] px-4 py-2.5 text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-[#FACC15] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
              >
                Kenali Lebih Dekat
              </a>
            </div>
          </div>

          {/* Right Column: Matching-height architectural visual */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full min-h-[280px] sm:min-h-[360px] lg:h-full rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              {!imgError ? (
                <img
                  src={PROFILE_INFO.heroImage}
                  alt="Ilustrasi arsitektur gedung konvensi modern bergaya Tokyo dengan penunjuk arah biru muda, kuning, dan merah"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full min-h-[320px] flex flex-col items-center justify-center p-8 bg-gradient-to-br from-[#E0F2FE] via-slate-50 to-[#FEF9C3] text-center">
                  <Compass className="w-10 h-10 text-[#0284C7] mb-3" />
                  <p className="font-display text-lg font-semibold text-slate-900">
                    Arsitektur Operasional MICE
                  </p>
                  <p className="text-sm text-slate-600 mt-1">
                    Meeting · Incentive · Conference · Exhibition
                  </p>
                </div>
              )}

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/45 to-transparent p-5 sm:p-6">
                <p className="text-xs font-medium text-[#7DD3FC]">
                  Fokus Studi & Praktik Lapangan
                </p>
                <p className="mt-1 text-sm sm:text-base font-medium text-white">
                  Orkestrasi Ruang Konvensi, Jalur Transit Pengunjung, dan Alur Logistik
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column MICE Pillar Strip below Hero Split */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MICE_PILLARS.map((pillar) => (
            <div
              key={pillar.code}
              className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between"
            >
              <div>
                <div className={`h-1 w-full mb-4 ${LINE_BG[pillar.color]}`} aria-hidden="true" />
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="font-display text-lg font-bold text-slate-900">
                    {pillar.title}
                  </h2>
                  <span className="font-mono tabular-nums text-xs font-medium text-slate-400">
                    {pillar.code}
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {pillar.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
