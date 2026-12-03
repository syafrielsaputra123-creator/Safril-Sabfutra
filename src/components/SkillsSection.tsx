import { useState } from 'react';
import { CalendarCheck2, MapPinned, PackageCheck } from 'lucide-react';
import { SKILLS, type SkillItem } from '../data/portfolioData';

const ACCENT_STYLES: Record<
  SkillItem['accentColor'],
  {
    topBar: string;
    indexBadge: string;
    iconColor: string;
    activeBorder: string;
  }
> = {
  sky: {
    topBar: 'bg-[#38BDF8]',
    indexBadge: 'bg-[#E0F2FE] text-[#0369A1]',
    iconColor: 'text-[#0284C7]',
    activeBorder: 'border-[#38BDF8]',
  },
  yellow: {
    topBar: 'bg-[#FACC15]',
    indexBadge: 'bg-[#FEF9C3] text-slate-900',
    iconColor: 'text-amber-600',
    activeBorder: 'border-[#FACC15]',
  },
  red: {
    topBar: 'bg-[#E11D48]',
    indexBadge: 'bg-[#FFE4E6] text-[#BE123C]',
    iconColor: 'text-[#E11D48]',
    activeBorder: 'border-[#E11D48]',
  },
};

function getSkillIcon(id: string, className: string) {
  if (id === 'event-planning') return <CalendarCheck2 className={className} aria-hidden="true" />;
  if (id === 'transportation-route-planning')
    return <MapPinned className={className} aria-hidden="true" />;
  return <PackageCheck className={className} aria-hidden="true" />;
}

export function SkillsSection() {
  const [selectedSkillId, setSelectedSkillId] = useState<string>(SKILLS[0].id);

  return (
    <section
      id="keahlian"
      className="py-16 sm:py-20 bg-[#F8FAFC] border-b border-slate-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-sm font-semibold text-[#0284C7] mb-2">
            Keahlian Utama
          </p>
          <h2
            className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-900"
            style={{ textWrap: 'balance' }}
          >
            Tiga pilar kompetensi untuk operasional MICE yang presisi
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Setiap acara memerlukan keselarasan antara alur kegiatan di dalam ruangan, akses pergerakan menuju venue, dan ketersediaan perlengkapan logistik.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {SKILLS.map((skill) => {
            const styles = ACCENT_STYLES[skill.accentColor];
            const isSelected = selectedSkillId === skill.id;

            return (
              <article
                key={skill.id}
                onClick={() => setSelectedSkillId(skill.id)}
                className={`bg-white rounded-xl border transition-colors duration-150 overflow-hidden flex flex-col justify-between cursor-pointer ${
                  isSelected ? styles.activeBorder : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div>
                  <div className={`h-1.5 w-full ${styles.topBar}`} aria-hidden="true" />
                  <div className="p-6 sm:p-7">
                    <div className="flex items-center justify-between gap-4">
                      <span
                        className={`inline-flex items-center justify-center w-9 h-9 rounded-md font-mono tabular-nums text-xs font-semibold ${styles.indexBadge}`}
                      >
                        {skill.index}
                      </span>
                      {getSkillIcon(skill.id, `w-5 h-5 ${styles.iconColor}`)}
                    </div>

                    <h3 className="mt-5 font-display text-xl font-bold text-slate-900">
                      {skill.index}. {skill.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-slate-500">
                      {skill.subtitle}
                    </p>

                    <p className="mt-4 text-sm text-slate-700 leading-relaxed">
                      {skill.summary}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5">
                      {skill.capabilities.map((cap) => (
                        <li
                          key={cap}
                          className="flex items-start gap-2.5 text-sm text-slate-600 leading-snug"
                        >
                          <span
                            className={`mt-1.5 w-1.5 h-1.5 shrink-0 ${styles.topBar}`}
                            aria-hidden="true"
                          />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-2 text-xs">
                  <span className="text-slate-500 font-medium">{skill.metricLabel}</span>
                  <span className="font-semibold text-slate-900 text-right">
                    {skill.metricValue}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
