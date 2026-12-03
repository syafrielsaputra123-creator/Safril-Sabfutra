import { useState } from 'react';
import { UserCheck } from 'lucide-react';
import { PROFILE_INFO } from '../data/portfolioData';

const PROFILE_SPECS = [
  {
    label: 'Program Studi',
    value: 'MICE (Meeting, Incentive, Conference, & Exhibition)',
  },
  {
    label: 'Minat Spesialisasi',
    value: 'Manajemen Operasional Acara, Rute Transportasi Publik & Armada, Logistik Pameran',
  },
  {
    label: 'Karakter Kerja',
    value: 'Terstruktur, komunikatif lintas divisi, dan sigap membaca dinamika lapangan',
  },
];

export function AboutSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="tentang" className="py-16 sm:py-20 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Portrait Column */}
          <div className="lg:col-span-5">
            <div className="relative rounded-xl overflow-hidden border border-slate-200 bg-slate-100 aspect-[3/4] max-w-md mx-auto lg:max-w-none">
              {!imgError ? (
                <img
                  src={PROFILE_INFO.aboutImage}
                  alt="Potret Safril Sabfutra di area pameran mengenakan tanda pengenal panitia dan membawa papan catatan operasional"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-slate-100 to-[#E0F2FE] text-center">
                  <UserCheck className="w-10 h-10 text-[#0284C7] mb-3" />
                  <p className="font-display text-lg font-bold text-slate-900">
                    Safril Sabfutra
                  </p>
                  <p className="text-sm text-slate-600 mt-1">Mahasiswa MICE</p>
                </div>
              )}

              <div className="absolute top-0 inset-x-0 h-1.5 flex" aria-hidden="true">
                <div className="flex-1 bg-[#38BDF8]" />
                <div className="flex-1 bg-[#FACC15]" />
                <div className="flex-1 bg-[#E11D48]" />
              </div>
            </div>
          </div>

          {/* Narrative Column */}
          <div className="lg:col-span-7">
            <p className="text-xs sm:text-sm font-semibold text-[#0284C7] mb-2">
              Tentang Saya
            </p>
            <h2
              className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-900"
              style={{ textWrap: 'balance' }}
            >
              Menghubungkan perencanaan strategis dengan ketertiban di lapangan
            </h2>

            <div className="mt-5 space-y-4 text-base text-slate-700 leading-relaxed">
              <p>
                Saya <strong className="font-semibold text-slate-900">Safril Sabfutra</strong>, mahasiswa program studi MICE yang berfokus pada bagaimana sebuah acara besar dapat berjalan rapi sejak pengunjung berangkat dari rumah hingga perlengkapan terakhir selesai dibongkar.
              </p>
              <p>
                Bagi saya, acara yang berkesan lahir dari tiga fondasi yang saling mengunci: susunan kegiatan yang jelas, rute transportasi yang mudah diikuti oleh semua kalangan, serta sistem logistik yang terdokumentasi dengan disiplin. Terinspirasi dari ketepatan sistem transit di Tokyo, saya menuangkan ide-ide operasional tersebut ke dalam panduan visual, tulisan analisis, dan lembar kerja inventaris yang siap dipakai oleh tim produksi.
              </p>
            </div>

            {/* Clean Hairline Specification List */}
            <dl className="mt-8 border-t border-slate-200 divide-y divide-slate-200">
              {PROFILE_SPECS.map((spec) => (
                <div
                  key={spec.label}
                  className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4"
                >
                  <dt className="sm:col-span-4 text-sm font-semibold text-slate-900">
                    {spec.label}
                  </dt>
                  <dd className="sm:col-span-8 text-sm text-slate-600 leading-relaxed">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
