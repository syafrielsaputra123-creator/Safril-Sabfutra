export interface SkillItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  accentColor: 'sky' | 'yellow' | 'red';
  summary: string;
  capabilities: string[];
  metricLabel: string;
  metricValue: string;
}

export interface TransitSlide {
  step: string;
  lineName: string;
  lineColor: 'sky' | 'yellow' | 'red';
  title: string;
  corridor: string;
  duration: string;
  instructions: string[];
  tip: string;
}

export interface LogisticsRow {
  code: string;
  name: string;
  category: 'Audio Visual' | 'Booth & Display' | 'Registrasi' | 'Transportasi';
  qty: number;
  unit: string;
  zone: string;
  pic: string;
  loadTime: string;
  status: 'Siap Muat' | 'Terjadwal' | 'Di Lokasi';
}

export interface WorkItem {
  id: 'transit-guide' | 'event-article' | 'logistics-sheet';
  category: 'Konten Rute' | 'Artikel Event' | 'Logistik Event';
  year: string;
  format: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  accentColor: 'sky' | 'yellow' | 'red';
  ctaLabel: string;
}

export const PROFILE_INFO = {
  name: 'Safril Sabfutra',
  role: 'Mahasiswa MICE (Meeting, Incentive, Conference, & Exhibition)',
  tagline:
    'Merancang operasional acara yang terukur, alur transportasi pengunjung yang presisi, serta tata kelola logistik lapangan yang tertib.',
  email: 'syafrielsaputra123@gmail.com',
  instagramHandle: '@adrastea06',
  instagramUrl: 'https://www.instagram.com/adrastea06/',
  linkedinName: 'Safril Sabfutra',
  linkedinUrl: 'https://www.linkedin.com/search/results/all/?keywords=Safril%20Sabfutra',
  heroImage: '/src/assets/images/hero_tokyo_mice_venue_1796265125535.jpg',
  aboutImage: '/src/assets/images/about_safril_portrait_1796265126990.jpg',
};

export const MICE_PILLARS = [
  {
    code: '01',
    title: 'Meeting',
    detail: 'Tata ruang rapat, alur delegasi, dan kelengkapan teknis ruang sidang.',
    color: 'sky' as const,
  },
  {
    code: '02',
    title: 'Incentive',
    detail: 'Koordinasi rute perjalanan, jadwal transfer grup, dan pengalaman tamu.',
    color: 'yellow' as const,
  },
  {
    code: '03',
    title: 'Conference',
    detail: 'Manajemen panggung, transisi pembicara, dan sistem registrasi paralel.',
    color: 'red' as const,
  },
  {
    code: '04',
    title: 'Exhibition',
    detail: 'Penataan zona loading-in, distribusi barang pameran, dan akses pengunjung.',
    color: 'sky' as const,
  },
];

export const SKILLS: SkillItem[] = [
  {
    id: 'event-planning',
    index: '01',
    title: 'Event Planning',
    subtitle: 'Perencanaan & Orkestrasi Acara',
    accentColor: 'sky',
    summary:
      'Menyusun kerangka acara dari pra-produksi hingga pasca-acara dengan rincian jadwal menit demi menit dan mitigasi risiko operasional.',
    capabilities: [
      'Penyusunan master rundown dan cue sheet panggung',
      'Pemetaan alur pengunjung (crowd flow) area registrasi hingga aula utama',
      'Koordinasi lintas vendor, LO pembicara, dan tim produksi lapangan',
      'Evaluasi kesesuaian tata letak venue terhadap kapasitas peserta',
    ],
    metricLabel: 'Fokus Operasional',
    metricValue: 'Pra-Acara s.d. Show Day',
  },
  {
    id: 'transportation-route-planning',
    index: '02',
    title: 'Transportation Route Planning',
    subtitle: 'Pemetaan Rute & Mobilitas Venue',
    accentColor: 'yellow',
    summary:
      'Merancang panduan akses transportasi publik maupun armada shuttle agar delegasi, panitia, dan pengunjung tiba tepat waktu tanpa kebingungan arah.',
    capabilities: [
      'Audit titik transit terdekat (KRL, MRT, LRT, dan koridor bus)',
      'Penentuan zona drop-off VIP, shuttle peserta, serta jalur kendaraan logistik',
      'Pembuatan infografis panduan rute yang ringkas untuk kanal media sosial',
      'Estimasi waktu tempuh jam sibuk dan rencana rute alternatif',
    ],
    metricLabel: 'Pendekatan',
    metricValue: 'Presisi Transit & Wayfinding',
  },
  {
    id: 'logistic-management',
    index: '03',
    title: 'Logistic Management',
    subtitle: 'Inventaris & Tata Kelola Barang Event',
    accentColor: 'red',
    summary:
      'Mengelola keluar-masuk perlengkapan acara secara sistematis agar setiap unit berada di zona yang tepat sebelum pintu venue dibuka.',
    capabilities: [
      'Klasifikasi inventaris per divisi dalam format spreadsheet terstruktur',
      'Penjadwalan jendela waktu loading-in dan loading-out dermaga barang',
      'Pelabelan kode peti/kardus berdasarkan zona aula dan prioritas pemasangan',
      'Pencatatan serah terima serta audit kelengkapan pasca-bongkar acara',
    ],
    metricLabel: 'Standar Kontrol',
    metricValue: 'Zero-Missing Inventory',
  },
];

export const WORKS: WorkItem[] = [
  {
    id: 'transit-guide',
    category: 'Konten Rute',
    year: '2026',
    format: 'Panduan Sosial Media (4 Slide)',
    title: 'Panduan Rute Transportasi Publik Menuju Venue Pameran',
    summary:
      'Seri konten visual bernavigasi ala peta transit modern yang memandu pengunjung dari stasiun KRL, MRT, dan halte TransJakarta menuju gerbang utama pameran.',
    image: '/src/assets/images/work_transit_guide_1796265128943.jpg',
    imageAlt: 'Kartu panduan rute transportasi berwarna biru muda, kuning, dan merah di atas meja kerja',
    accentColor: 'sky',
    ctaLabel: 'Lihat Simulasi Slide Rute',
  },
  {
    id: 'event-article',
    category: 'Artikel Event',
    year: '2026',
    format: 'Esai Operasional MICE · 5 Menit Baca',
    title: 'Sinkronisasi Akses Transportasi dan Logistik pada Hari-H Pameran',
    summary:
      'Artikel analisis mengenai bagaimana pemisahan jalur kendaraan logistik dengan alur kedatangan peserta mampu menekan antrean pintu masuk hingga tahap registrasi.',
    image: '/src/assets/images/work_event_article_1796265127886.jpg',
    imageAlt: 'Suasana aula konferensi dan lantai pameran saat tahap persiapan acara',
    accentColor: 'yellow',
    ctaLabel: 'Baca Artikel Lengkap',
  },
  {
    id: 'logistics-sheet',
    category: 'Logistik Event',
    year: '2026',
    format: 'Spreadsheet Interaktif & Ekspor CSV',
    title: 'Sistem Penataan Barang & Zona Muat Logistik Event',
    summary:
      'Templat inventaris lapangan untuk melacak kode unit, kategori perlengkapan, titik penyimpanan aula, penanggung jawab, hingga jadwal kedatangan armada.',
    image: '/src/assets/images/work_logistics_depot_1796265129029.jpg',
    imageAlt: 'Area penataan kotak logistik event yang tersusun rapi dengan penanda garis lantai',
    accentColor: 'red',
    ctaLabel: 'Buka Spreadsheet Logistik',
  },
];

export const TRANSIT_SLIDES: TransitSlide[] = [
  {
    step: 'Slide 01',
    lineName: 'Jalur Akses Utama',
    lineColor: 'sky',
    title: 'Ringkasan Pilihan Moda Transportasi ke Venue',
    corridor: 'KRL Commuter · MRT · Koridor Bus',
    duration: '15–35 Menit dari Pusat Kota',
    instructions: [
      'Gunakan transportasi berbasis rel pada jam puncak pagi (07.30–09.30 WIB) untuk menghindari kepadatan jalan arteri.',
      'Pastikan saldo kartu uang elektronik mencukupi sebelum memasuki gerbang stasiun atau halte.',
      'Ikuti papan penunjuk berwarna biru muda menuju Pintu Barat Hall Utama.',
    ],
    tip: 'Datang minimal 30 menit sebelum sesi pembukaan untuk proses penukaran tanda pengenal.',
  },
  {
    step: 'Slide 02',
    lineName: 'Jalur Biru · Kereta Rel',
    lineColor: 'sky',
    title: 'Panduan Rute KRL & MRT ke Stasiun Transit Terdekat',
    corridor: 'Transit Pusat -> Stasiun Venue (Jalur Langsung)',
    duration: '± 22 Menit Perjalanan',
    instructions: [
      'Naik rangkaian menuju stasiun transit utama dan pindah ke jalur penghubung kawasan konvensi.',
      'Keluar melalui Pintu Utara stasiun yang terhubung langsung dengan jalur pejalan kaki beratap.',
      'Berjalan lurus sejauh 350 meter melewati plaza menuju meja registrasi peserta.',
    ],
    tip: 'Tersedia penanda arah kuning di setiap persimpangan jalur pejalan kaki.',
  },
  {
    step: 'Slide 03',
    lineName: 'Jalur Kuning · Bus & Shuttle',
    lineColor: 'yellow',
    title: 'Koridor Bus Kota & Jadwal Shuttle Panitia',
    corridor: 'Halte Sentral -> Zona Drop-Off Timur',
    duration: 'Interval Setiap 15 Menit',
    instructions: [
      'Pilih bus koridor langsung menuju halte konvensi tanpa perlu transit berulang.',
      'Armada shuttle khusus peserta beroperasi pukul 07.00–10.00 WIB dan kembali pukul 16.30–19.00 WIB.',
      'Tunjukkan konfirmasi registrasi digital kepada petugas sebelum menaiki shuttle.',
    ],
    tip: 'Titik naik-turun shuttle berada di Zona B agar tidak bercampur dengan kendaraan barang.',
  },
  {
    step: 'Slide 04',
    lineName: 'Jalur Merah · Zona Drop-Off',
    lineColor: 'red',
    title: 'Pemisahan Pintu Tamu, VIP, dan Armada Logistik',
    corridor: 'Gerbang Selatan (Tamu) · Dermaga Barat (Logistik)',
    duration: 'Akses Langsung Area Registrasi',
    instructions: [
      'Kendaraan pribadi dan transportasi daring diarahkan berhenti di Lajur Drop-Off Selatan maksimal 2 menit.',
      'Pembicara dan tamu undangan VIP menggunakan Jalur Akses Timur dengan pendampingan tim LO.',
      'Seluruh bongkar muat barang pameran wajib melalui Dermaga Barat di luar jam buka pengunjung.',
    ],
    tip: 'Simpan peta slide ini di galeri ponsel agar mudah dibuka saat berada di area tanpa sinyal kuat.',
  },
];

export const ARTICLE_CONTENT = {
  title: 'Sinkronisasi Akses Transportasi dan Logistik pada Hari-H Pameran',
  author: 'Safril Sabfutra',
  category: 'Artikel Opini & Operasional MICE',
  readTime: '5 Menit Baca',
  date: '2026',
  lead: 'Keberhasilan sebuah konferensi atau pameran tidak hanya ditentukan oleh kemegahan tata panggung, melainkan oleh seberapa mulus proses kedatangan pengunjung dan ketertiban pergerakan barang di balik layar.',
  sections: [
    {
      heading: '1. Masalah Klasik di Pintu Masuk Venue',
      body: 'Dalam banyak penyelenggaraan acara skala menengah hingga besar, penumpukan di area depan gedung sering terjadi bukan karena kapasitas aula yang sempit, melainkan akibat bercampurnya arus kendaraan pengantar barang, bus rombongan, dan kendaraan pribadi pengunjung pada satu titik akses yang sama. Ketika jalur kedatangan tersendat, keterlambatan peserta langsung berdampak pada mundurnya jadwal pembukaan acara.',
    },
    {
      heading: '2. Pendekatan Pemetaan Rute Berbasis Edukasi Pra-Acara',
      body: 'Solusi paling efektif dimulai sejak H-7 sebelum acara berlangsung melalui distribusi panduan rute transportasi publik di kanal media sosial resmi. Dengan memecah informasi rute berdasarkan moda transportasi (kereta, bus kota, dan titik shuttle) dalam format visual yang ringkas serta berkode warna jelas, persentase pengunjung yang beralih ke angkutan umum meningkat signifikan dan beban parkir kendaraan pribadi dapat ditekan.',
    },
    {
      heading: '3. Disiplin Zona dan Jadwal Loading-In Logistik',
      body: 'Di sisi belakang panggung, penataan logistik menuntut akurasi pendataan sejak barang meninggalkan gudang vendor. Setiap peti perlengkapan perlu diberi kode zona, estimasi waktu bongkar, serta nama penanggung jawab di lapangan. Dengan memisahkan jendela waktu muat barang pada malam hari atau subuh sebelum pintu pengunjung dibuka, tim produksi memiliki ruang gerak yang aman tanpa mengganggu kenyamanan tamu.',
    },
    {
      heading: '4. Kesimpulan untuk Mahasiswa dan Praktisi Muda MICE',
      body: 'Menggabungkan kepekaan perencanaan acara dengan ketelitian rute transportasi dan manajemen logistik menjadikan seorang koordinator mampu membaca potensi kendala sebelum masalah tersebut muncul di permukaan. Ketertiban di balik layar adalah fondasi utama dari pengalaman acara yang berkesan.',
    },
  ],
};

export const LOGISTICS_ROWS: LogisticsRow[] = [
  {
    code: 'AV-001',
    name: 'Modul LED Panggung Utama (Flight Case)',
    category: 'Audio Visual',
    qty: 12,
    unit: 'Peti',
    zone: 'Aula Utama · Sisi Utara',
    pic: 'Tim Teknis AV',
    loadTime: '05:30',
    status: 'Di Lokasi',
  },
  {
    code: 'AV-004',
    name: 'Konsol Mixer Audio & Mikrofon Nirkabel',
    category: 'Audio Visual',
    qty: 4,
    unit: 'Koper',
    zone: 'Ruang Kontrol FOH',
    pic: 'Penanggung Jawab Suara',
    loadTime: '06:00',
    status: 'Siap Muat',
  },
  {
    code: 'BD-012',
    name: 'Panel Partisi Booth Pameran Modular 3x3m',
    category: 'Booth & Display',
    qty: 28,
    unit: 'Set',
    zone: 'Hall B · Koridor 1–4',
    pic: 'Koordinator Lapangan',
    loadTime: '04:45',
    status: 'Di Lokasi',
  },
  {
    code: 'BD-019',
    name: 'Tiang Papan Petunjuk Arah (Wayfinding)',
    category: 'Booth & Display',
    qty: 18,
    unit: 'Unit',
    zone: 'Plaza Depan & Lobi',
    pic: 'Safril Sabfutra',
    loadTime: '06:30',
    status: 'Siap Muat',
  },
  {
    code: 'RG-003',
    name: 'Perangkat Pemindai Tiket & Printer Lanyard',
    category: 'Registrasi',
    qty: 6,
    unit: 'Unit',
    zone: 'Meja Registrasi A–C',
    pic: 'Tim Registrasi',
    loadTime: '07:00',
    status: 'Siap Muat',
  },
  {
    code: 'RG-008',
    name: 'Paket Kit Seminar & Tali Pengenal Peserta',
    category: 'Registrasi',
    qty: 450,
    unit: 'Paket',
    zone: 'Gudang Transit Lobi',
    pic: 'Tim Logistik',
    loadTime: '06:15',
    status: 'Di Lokasi',
  },
  {
    code: 'TR-002',
    name: 'Rompi Koordinasi & Radio HT Jalur Shuttle',
    category: 'Transportasi',
    qty: 14,
    unit: 'Set',
    zone: 'Pos Drop-Off Timur',
    pic: 'Safril Sabfutra',
    loadTime: '06:00',
    status: 'Terjadwal',
  },
  {
    code: 'TR-005',
    name: 'Kerucut Pembatas & Papan Zona Armada',
    category: 'Transportasi',
    qty: 24,
    unit: 'Unit',
    zone: 'Dermaga Muat Barat',
    pic: 'Tim Keamanan & Parkir',
    loadTime: '05:00',
    status: 'Di Lokasi',
  },
];
