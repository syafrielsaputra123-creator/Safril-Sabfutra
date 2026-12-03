import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Download,
  FileText,
  Layers,
  Map,
  Search,
  Table2,
  X,
} from 'lucide-react';
import {
  ARTICLE_CONTENT,
  LOGISTICS_ROWS,
  TRANSIT_SLIDES,
  WORKS,
  type LogisticsRow,
  type WorkItem,
} from '../data/portfolioData';

type WorkFilter = 'Semua' | WorkItem['category'];

const FILTER_OPTIONS: { label: string; value: WorkFilter }[] = [
  { label: 'Semua Karya', value: 'Semua' },
  { label: 'Konten Rute', value: 'Konten Rute' },
  { label: 'Artikel Event', value: 'Artikel Event' },
  { label: 'Logistik Event', value: 'Logistik Event' },
];

const ACCENT_TOP_BAR: Record<WorkItem['accentColor'], string> = {
  sky: 'bg-[#38BDF8]',
  yellow: 'bg-[#FACC15]',
  red: 'bg-[#E11D48]',
};

const SLIDE_LINE_BADGE: Record<'sky' | 'yellow' | 'red', string> = {
  sky: 'bg-[#38BDF8] text-slate-950',
  yellow: 'bg-[#FACC15] text-slate-950',
  red: 'bg-[#E11D48] text-white',
};

const STATUS_STYLE: Record<LogisticsRow['status'], string> = {
  'Di Lokasi': 'bg-[#E0F2FE] text-[#0369A1]',
  'Siap Muat': 'bg-[#FEF9C3] text-slate-900',
  Terjadwal: 'bg-[#FFE4E6] text-[#BE123C]',
};

function getWorkFallbackIcon(id: WorkItem['id']) {
  if (id === 'transit-guide') return <Map className="w-8 h-8 text-[#0284C7]" />;
  if (id === 'event-article') return <FileText className="w-8 h-8 text-amber-600" />;
  return <Table2 className="w-8 h-8 text-[#E11D48]" />;
}

export function WorksSection() {
  const [activeFilter, setActiveFilter] = useState<WorkFilter>('Semua');
  const [activeModal, setActiveModal] = useState<WorkItem['id'] | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Transit carousel modal state
  const [slideIndex, setSlideIndex] = useState(0);

  // Logistics spreadsheet modal state
  const [sheetCategory, setSheetCategory] = useState<'Semua' | LogisticsRow['category']>('Semua');
  const [sheetQuery, setSheetQuery] = useState('');
  const [rows, setRows] = useState<LogisticsRow[]>(LOGISTICS_ROWS);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveModal(null);
      }
    };
    if (activeModal) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeModal]);

  const filteredWorks = useMemo(() => {
    if (activeFilter === 'Semua') return WORKS;
    return WORKS.filter((work) => work.category === activeFilter);
  }, [activeFilter]);

  const filteredRows = useMemo(() => {
    const q = sheetQuery.trim().toLowerCase();
    return rows.filter((row) => {
      const matchCat = sheetCategory === 'Semua' || row.category === sheetCategory;
      const matchSearch =
        !q ||
        row.code.toLowerCase().includes(q) ||
        row.name.toLowerCase().includes(q) ||
        row.zone.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [rows, sheetCategory, sheetQuery]);

  const cycleRowStatus = (code: string) => {
    const order: LogisticsRow['status'][] = ['Terjadwal', 'Siap Muat', 'Di Lokasi'];
    setRows((prev) =>
      prev.map((item) => {
        if (item.code !== code) return item;
        const nextStatus = order[(order.indexOf(item.status) + 1) % order.length];
        return { ...item, status: nextStatus };
      })
    );
  };

  const handleExportCsv = () => {
    const headers = ['Kode', 'Nama Barang', 'Kategori', 'Jumlah', 'Satuan', 'Zona', 'PIC', 'Jam Muat', 'Status'];
    const csvLines = [
      headers.join(','),
      ...filteredRows.map((r) =>
        [
          r.code,
          `"${r.name.replace(/"/g, '""')}"`,
          r.category,
          r.qty,
          r.unit,
          `"${r.zone.replace(/"/g, '""')}"`,
          `"${r.pic.replace(/"/g, '""')}"`,
          r.loadTime,
          r.status,
        ].join(',')
      ),
    ];
    const blob = new Blob([csvLines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'logistik-event-safril-sabfutra.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  const currentSlide = TRANSIT_SLIDES[slideIndex];

  return (
    <section id="karya" className="py-16 sm:py-20 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header & Segmented Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#E11D48] mb-2">
              Karya & Portofolio
            </p>
            <h2
              className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-900"
              style={{ textWrap: 'balance' }}
            >
              Dokumentasi kerja operasional yang dapat langsung Anda tinjau
            </h2>
          </div>

          {/* Interactive Filter Segmented Control */}
          <div
            role="group"
            aria-label="Filter kategori karya"
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200 self-start md:self-auto"
          >
            {FILTER_OPTIONS.map((opt) => {
              const isActive = activeFilter === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setActiveFilter(opt.value)}
                  className={`px-3 py-2 min-h-[40px] text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7] ${
                    isActive
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/70'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Works Showcase Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredWorks.map((work) => {
            const hasFailed = failedImages[work.id];

            return (
              <article
                key={work.id}
                className="group bg-[#F8FAFC] border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between hover:border-slate-300 transition-colors duration-150"
              >
                <div>
                  <div className={`h-1.5 w-full ${ACCENT_TOP_BAR[work.accentColor]}`} aria-hidden="true" />

                  <button
                    type="button"
                    onClick={() => setActiveModal(work.id)}
                    className="w-full block text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-slate-200 border-b border-slate-200">
                      {!hasFailed ? (
                        <img
                          src={work.image}
                          alt={work.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [work.id]: true }))
                          }
                          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-slate-100 text-center">
                          {getWorkFallbackIcon(work.id)}
                          <span className="mt-2 text-xs font-medium text-slate-600">
                            {work.category}
                          </span>
                        </div>
                      )}
                    </div>
                  </button>

                  <div className="p-6">
                    {/* Zero-pill unboxed metadata */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-medium">
                      <span className="text-slate-900 font-semibold">{work.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{work.year}</span>
                      <span aria-hidden="true">·</span>
                      <span>{work.format}</span>
                    </div>

                    <h3 className="mt-3 font-display text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                      {work.title}
                    </h3>

                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                      {work.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveModal(work.id)}
                    className="w-full inline-flex items-center justify-between gap-2 min-h-[44px] px-4 py-2.5 text-xs font-semibold text-slate-900 bg-white border border-slate-300 hover:bg-slate-900 hover:text-white hover:border-slate-900 rounded-lg transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
                  >
                    <span>{work.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Interactive Lightbox / Detail Modal */}
      {activeModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-work-title"
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="bg-white w-full max-w-4xl max-h-[90vh] rounded-xl border border-slate-200 overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Accent + Header */}
            <div className="h-1.5 w-full flex shrink-0" aria-hidden="true">
              <div className="flex-1 bg-[#38BDF8]" />
              <div className="flex-1 bg-[#FACC15]" />
              <div className="flex-1 bg-[#E11D48]" />
            </div>

            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-4 shrink-0">
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500">
                  {activeModal === 'transit-guide' && 'Konten Sosial Media · Panduan Rute Transportasi'}
                  {activeModal === 'event-article' && 'Artikel Mengenai Event · Safril Sabfutra'}
                  {activeModal === 'logistics-sheet' && 'Spreadsheet Penataan Barang Logistik Event'}
                </p>
                <h3
                  id="modal-work-title"
                  className="font-display text-base sm:text-lg font-bold text-slate-900 truncate"
                >
                  {activeModal === 'transit-guide' && 'Simulasi Carousel Panduan Rute Venue'}
                  {activeModal === 'event-article' && ARTICLE_CONTENT.title}
                  {activeModal === 'logistics-sheet' && 'Lembar Kerja Inventaris & Zona Muat Logistik'}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveModal(null)}
                aria-label="Tutup jendela detail"
                className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-900 hover:text-white transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 sm:p-7 overflow-y-auto">
              {/* 1. Transit Guide Interactive Carousel */}
              {activeModal === 'transit-guide' && (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <div className="flex items-center gap-1.5">
                      {TRANSIT_SLIDES.map((s, idx) => (
                        <button
                          key={s.step}
                          type="button"
                          onClick={() => setSlideIndex(idx)}
                          className={`min-h-[40px] px-3 py-1.5 rounded-md font-mono tabular-nums text-xs font-semibold transition-colors ${
                            idx === slideIndex
                              ? 'bg-slate-900 text-white'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                        >
                          0{idx + 1}
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setSlideIndex((prev) =>
                            prev === 0 ? TRANSIT_SLIDES.length - 1 : prev - 1
                          )
                        }
                        aria-label="Slide sebelumnya"
                        className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-slate-200 text-slate-700 hover:bg-slate-100"
                      >
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setSlideIndex((prev) =>
                            prev === TRANSIT_SLIDES.length - 1 ? 0 : prev + 1
                          )
                        }
                        aria-label="Slide berikutnya"
                        className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-slate-200 text-slate-700 hover:bg-slate-100"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Tokyo Neo Slide Card Frame */}
                  <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`px-2.5 py-1 rounded text-xs font-semibold ${
                            SLIDE_LINE_BADGE[currentSlide.lineColor]
                          }`}
                        >
                          {currentSlide.lineName}
                        </span>
                        <span className="font-mono tabular-nums text-xs text-slate-500">
                          {currentSlide.step} / 0{TRANSIT_SLIDES.length}
                        </span>
                      </div>
                      <span className="font-mono tabular-nums text-xs font-medium text-slate-700">
                        {currentSlide.duration}
                      </span>
                    </div>

                    <h4 className="mt-5 font-display text-xl sm:text-2xl font-bold text-slate-900">
                      {currentSlide.title}
                    </h4>
                    <p className="mt-1.5 text-sm font-medium text-[#0284C7]">
                      Koridor: {currentSlide.corridor}
                    </p>

                    <ol className="mt-5 space-y-3">
                      {currentSlide.instructions.map((stepText, idx) => (
                        <li
                          key={stepText}
                          className="flex items-start gap-3 bg-white border border-slate-200 rounded-lg p-3.5 text-sm text-slate-700 leading-relaxed"
                        >
                          <span className="font-mono tabular-nums text-xs font-bold text-slate-900 bg-slate-100 w-6 h-6 rounded flex items-center justify-center shrink-0 mt-0.5">
                            {idx + 1}
                          </span>
                          <span>{stepText}</span>
                        </li>
                      ))}
                    </ol>

                    <div className="mt-5 bg-[#FEF9C3] border border-amber-300 rounded-lg p-4 text-sm text-slate-900">
                      <span className="font-semibold">Catatan Lapangan: </span>
                      {currentSlide.tip}
                    </div>
                  </div>
                </div>
              )}

              {/* 2. Event Article Reader */}
              {activeModal === 'event-article' && (
                <article className="max-w-2xl mx-auto">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-medium pb-4 border-b border-slate-200">
                    <span className="text-slate-900 font-semibold">{ARTICLE_CONTENT.author}</span>
                    <span aria-hidden="true">·</span>
                    <span>{ARTICLE_CONTENT.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{ARTICLE_CONTENT.readTime}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{ARTICLE_CONTENT.date}</span>
                  </div>

                  <p className="mt-6 text-base sm:text-lg font-medium text-slate-800 leading-relaxed">
                    {ARTICLE_CONTENT.lead}
                  </p>

                  <div className="mt-7 space-y-6">
                    {ARTICLE_CONTENT.sections.map((sec) => (
                      <section key={sec.heading}>
                        <h4 className="font-display text-lg font-bold text-slate-900">
                          {sec.heading}
                        </h4>
                        <p className="mt-2 text-sm sm:text-base text-slate-700 leading-relaxed">
                          {sec.body}
                        </p>
                      </section>
                    ))}
                  </div>
                </article>
              )}

              {/* 3. Interactive Logistics Inventory Spreadsheet */}
              {activeModal === 'logistics-sheet' && (
                <div>
                  {/* Spreadsheet Toolbar */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                    <div className="relative flex-1 max-w-xs">
                      <Search
                        className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
                        aria-hidden="true"
                      />
                      <input
                        type="text"
                        value={sheetQuery}
                        onChange={(e) => setSheetQuery(e.target.value)}
                        placeholder="Cari kode, barang, atau zona..."
                        aria-label="Cari barang logistik"
                        className="w-full min-h-[40px] pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0284C7]"
                      />
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={handleExportCsv}
                        className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-[#0284C7] rounded-lg transition-colors whitespace-nowrap shrink-0"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Unduh CSV</span>
                      </button>
                    </div>
                  </div>

                  {/* Category Filter Strip */}
                  <div className="flex flex-wrap items-center gap-1.5 mb-4">
                    {(
                      ['Semua', 'Audio Visual', 'Booth & Display', 'Registrasi', 'Transportasi'] as const
                    ).map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setSheetCategory(cat)}
                        className={`min-h-[36px] px-3 py-1.5 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                          sheetCategory === cat
                            ? 'bg-[#38BDF8] border-[#0284C7] text-slate-950'
                            : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>

                  {/* Responsive Spreadsheet Table */}
                  <div className="border border-slate-200 rounded-lg overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[680px]">
                      <thead>
                        <tr className="bg-slate-100 border-b border-slate-200 text-xs font-semibold text-slate-700">
                          <th className="py-2.5 px-3">Kode</th>
                          <th className="py-2.5 px-3">Nama Perlengkapan</th>
                          <th className="py-2.5 px-3">Kategori</th>
                          <th className="py-2.5 px-3 text-right">Jml</th>
                          <th className="py-2.5 px-3">Zona Penempatan</th>
                          <th className="py-2.5 px-3">Jam Muat</th>
                          <th className="py-2.5 px-3">Status (Klik Ubah)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                        {filteredRows.length === 0 ? (
                          <tr>
                            <td colSpan={7} className="py-8 text-center text-slate-500">
                              <Layers className="w-6 h-6 mx-auto mb-2 text-slate-400" />
                              Tidak ada data barang yang sesuai dengan pencarian.
                            </td>
                          </tr>
                        ) : (
                          filteredRows.map((row) => (
                            <tr key={row.code} className="hover:bg-slate-50">
                              <td className="py-2.5 px-3 font-mono tabular-nums text-xs font-semibold text-slate-900 whitespace-nowrap">
                                {row.code}
                              </td>
                              <td className="py-2.5 px-3 text-slate-800 font-medium">
                                {row.name}
                              </td>
                              <td className="py-2.5 px-3 text-slate-600 whitespace-nowrap">
                                {row.category}
                              </td>
                              <td className="py-2.5 px-3 font-mono tabular-nums text-right text-slate-900 whitespace-nowrap">
                                {row.qty} {row.unit}
                              </td>
                              <td className="py-2.5 px-3 text-slate-600">{row.zone}</td>
                              <td className="py-2.5 px-3 font-mono tabular-nums text-slate-700 whitespace-nowrap">
                                {row.loadTime}
                              </td>
                              <td className="py-2.5 px-3 whitespace-nowrap">
                                <button
                                  type="button"
                                  onClick={() => cycleRowStatus(row.code)}
                                  title="Klik untuk memperbarui status logistik"
                                  className={`px-2.5 py-1 rounded text-xs font-semibold transition-opacity hover:opacity-85 ${
                                    STATUS_STYLE[row.status]
                                  }`}
                                >
                                  {row.status}
                                </button>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                  <p className="mt-3 text-xs text-slate-500">
                    Tips: Klik tombol status pada setiap baris untuk mensimulasikan pembaruan progres barang di lapangan, atau unduh langsung dalam format CSV.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
