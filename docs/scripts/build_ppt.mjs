import path from 'node:path';
import { fileURLToPath } from 'node:url';
import PptxGenJS from 'pptxgenjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const docsDir = path.resolve(__dirname, '..');

const pptx = new PptxGenJS();
pptx.layout = 'LAYOUT_WIDE'; // 13.333 x 7.5 in
pptx.author = 'Tim Manajemen Proyek VokasiLink Indonesia';
pptx.company = 'Konsorsium Pendidikan Vokasi — Varian G';
pptx.subject = 'Integrated Project Management Plan (Marchewka 5th Ed & PMBOK 5th Ed)';
pptx.title = 'VokasiLink Indonesia — Perencanaan Proyek & Aplikasi Offline-First';

// Palette
const C = {
  tealDark: '0E3F50',
  teal: '155E75',
  tealLight: 'ECFEFF',
  cyan: '0891B2',
  slateDark: '0F172A',
  slate: '334155',
  muted: '64748B',
  bg: 'F8FAFC',
  white: 'FFFFFF',
  border: 'CBD5E1',
  emerald: '059669',
  emeraldBg: 'ECFDF5',
  amber: 'D97706',
  amberBg: 'FFFBEB',
  rose: 'DC2626',
  roseBg: 'FEF2F2',
};

function addHeader(slide, tag, title, pageNum) {
  slide.background = { color: C.bg };
  // Top accent bar
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 13.333, h: 0.12, fill: { color: C.teal } });
  // Tag pill
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.55,
    y: 0.28,
    w: 3.1,
    h: 0.3,
    fill: { color: C.tealLight },
    line: { color: C.cyan, width: 0.8 },
    rectRadius: 0.08,
  });
  slide.addText(tag.toUpperCase(), {
    x: 0.62,
    y: 0.3,
    w: 2.96,
    h: 0.26,
    fontSize: 9.5,
    bold: true,
    color: C.tealDark,
    fontFace: 'Calibri',
    valign: 'middle',
  });
  // Main Title
  slide.addText(title, {
    x: 0.55,
    y: 0.62,
    w: 11.6,
    h: 0.52,
    fontSize: 22,
    bold: true,
    color: C.slateDark,
    fontFace: 'Calibri',
  });
  // Subtle divider line
  slide.addShape(pptx.ShapeType.line, {
    x: 0.55,
    y: 1.18,
    w: 12.23,
    h: 0,
    line: { color: C.border, width: 1 },
  });
  // Footer
  slide.addText('VokasiLink Indonesia (Varian G)  •  Marchewka 5th Ed. & PMBOK 5th Ed.', {
    x: 0.55,
    y: 7.12,
    w: 9.0,
    h: 0.25,
    fontSize: 9,
    color: C.muted,
    fontFace: 'Calibri',
  });
  slide.addText(`Slide ${pageNum} / 17`, {
    x: 11.5,
    y: 7.12,
    w: 1.28,
    h: 0.25,
    fontSize: 9,
    bold: true,
    color: C.tealDark,
    align: 'right',
    fontFace: 'Calibri',
  });
}

function addCard(slide, x, y, w, h, title, body, accent = C.teal, bg = C.white) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w,
    h,
    fill: { color: bg },
    line: { color: C.border, width: 0.8 },
    rectRadius: 0.08,
  });
  slide.addShape(pptx.ShapeType.rect, { x, y, w: 0.09, h, fill: { color: accent } });
  slide.addText(title, {
    x: x + 0.2,
    y: y + 0.1,
    w: w - 0.3,
    h: 0.32,
    fontSize: 12.5,
    bold: true,
    color: C.slateDark,
    fontFace: 'Calibri',
  });
  slide.addText(body, {
    x: x + 0.2,
    y: y + 0.44,
    w: w - 0.3,
    h: h - 0.52,
    fontSize: 10.5,
    color: C.slate,
    fontFace: 'Calibri',
    valign: 'top',
  });
}

function addKpiCard(slide, x, y, w, h, label, value, sub, color = C.teal) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w,
    h,
    fill: { color: C.white },
    line: { color: C.border, width: 0.8 },
    rectRadius: 0.08,
  });
  slide.addShape(pptx.ShapeType.rect, { x, y, w, h: 0.07, fill: { color } });
  slide.addText(label, {
    x: x + 0.12,
    y: y + 0.12,
    w: w - 0.24,
    h: 0.24,
    fontSize: 9.5,
    bold: true,
    color: C.muted,
    fontFace: 'Calibri',
  });
  slide.addText(value, {
    x: x + 0.12,
    y: y + 0.36,
    w: w - 0.24,
    h: 0.42,
    fontSize: 20,
    bold: true,
    color,
    fontFace: 'Calibri',
  });
  slide.addText(sub, {
    x: x + 0.12,
    y: y + 0.8,
    w: w - 0.24,
    h: 0.28,
    fontSize: 8.8,
    color: C.slate,
    fontFace: 'Calibri',
  });
}

function styleTable(rows, opts = {}) {
  return rows.map((row, rIdx) =>
    row.map((cell) => ({
      text: String(cell),
      options: {
        fontFace: 'Calibri',
        fontSize: rIdx === 0 ? 10 : opts.fontSize || 9.5,
        bold: rIdx === 0,
        color: rIdx === 0 ? C.white : C.slateDark,
        fill: { color: rIdx === 0 ? C.teal : rIdx % 2 === 0 ? 'F1F5F9' : C.white },
        valign: 'middle',
        margin: [3, 5, 3, 5],
      },
    }))
  );
}

// =========================================================================
// SLIDE 1: COVER
// =========================================================================
{
  const s = pptx.addSlide();
  s.background = { color: C.tealDark };
  s.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 0.45, h: 7.5, fill: { color: '22D3EE' } });
  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.9,
    y: 0.85,
    w: 4.5,
    h: 0.4,
    fill: { color: C.teal },
    line: { color: '22D3EE', width: 1 },
    rectRadius: 0.1,
  });
  s.addText('MANAJEMEN PROYEK TI  •  VARIAN G', {
    x: 1.0,
    y: 0.88,
    w: 4.3,
    h: 0.34,
    fontSize: 11,
    bold: true,
    color: 'E0F2FE',
    fontFace: 'Calibri',
    valign: 'middle',
  });
  s.addText('VokasiLink Indonesia', {
    x: 0.9,
    y: 1.5,
    w: 11.5,
    h: 0.95,
    fontSize: 44,
    bold: true,
    color: C.white,
    fontFace: 'Calibri',
  });
  s.addText(
    'Integrated Project Management Plan (Marchewka 5th Ed. & PMBOK 5th Ed.)\ndan Prototipe Aplikasi Offline-First Ekosistem Pendidikan Vokasi',
    {
      x: 0.9,
      y: 2.55,
      w: 11.2,
      h: 0.9,
      fontSize: 18,
      color: 'BAE6FD',
      fontFace: 'Calibri',
    }
  );

  // 4 highlight pills
  const pills = [
    ['Alternatif Terpilih', 'Kustomisasi Open Source\n(Skor 89,40)'],
    ['Batas Proyek (BAC)', 'Rp1.500 Juta • 8 Bulan\nMaks. 8 Personel Inti'],
    ['Cakupan Pilot 3T', '6 SMK & 3 Kampus\nJatim, Sulsel, NTT'],
    ['Deliverable Terpadu', 'IPMP (.docx) • Jadwal (.pod)\nAplikasi Offline-First PWA'],
  ];
  pills.forEach(([k, v], i) => {
    const x = 0.9 + i * 2.95;
    s.addShape(pptx.ShapeType.roundRect, {
      x,
      y: 4.15,
      w: 2.75,
      h: 1.35,
      fill: { color: '134E63' },
      line: { color: '22D3EE', width: 0.8 },
      rectRadius: 0.1,
    });
    s.addText(k, {
      x: x + 0.15,
      y: yOffset(4.28),
      w: 2.45,
      h: 0.3,
      fontSize: 10.5,
      bold: true,
      color: '67E8F9',
      fontFace: 'Calibri',
    });
    s.addText(v, {
      x: x + 0.15,
      y: 4.62,
      w: 2.45,
      h: 0.75,
      fontSize: 12,
      bold: true,
      color: C.white,
      fontFace: 'Calibri',
    });
  });

  s.addText(
    'Acuan: Jack T. Marchewka, Information Technology Project Management (5th Ed.)  |  PMI PMBOK® Guide (5th Ed.)  |  UU PDP No. 27/2022',
    {
      x: 0.9,
      y: 6.65,
      w: 11.5,
      h: 0.35,
      fontSize: 10,
      color: '94A3B8',
      fontFace: 'Calibri',
    }
  );
  s.addNotes('Slide pembuka: perkenalkan VokasiLink Indonesia (Varian G), 3 deliverable terpadu (IPMP .docx, jadwal native ProjectLibre .pod, dan aplikasi offline-first PWA + live server).');
}

function yOffset(v) {
  return v;
}

// =========================================================================
// SLIDE 2: URGENSI PROYEK — PERBANDINGAN BIAYA VS DAMPAK EKONOMI KASAR
// =========================================================================
{
  const s = pptx.addSlide();
  addHeader(s, 'Urgensi Proyek  •  Nilai Ekonomi', 'Urgensi Proyek: Mengapa Investasi Rp1,5 Miliar Sangat Layak?', 2);

  addKpiCard(s, 0.55, 1.32, 2.92, 1.18, 'DANA PROYEK TI (BAC)', 'Rp1,5 Miliar', 'Investasi 1× • 8 Bulan (termasuk kontingensi)', C.teal);
  addKpiCard(s, 3.65, 1.32, 2.92, 1.18, 'TARGET KONSERVATIF (5%)', '900 Lulusan', '5% × 18.000 lulusan konsorsium/tahun', C.amber);
  addKpiCard(s, 6.75, 1.32, 2.92, 1.18, 'DAMPAK 1 BULAN KERJA', 'Rp1,8 Miliar', '900 lulusan × Rp2.000.000 / bulan', C.emerald);
  addKpiCard(s, 9.85, 1.32, 2.93, 1.18, 'NILAI BALIK EKONOMI', '< 1 Bulan', '120% BAC • Surplus +Rp300 Juta di bulan ke-1', C.cyan);

  // Formula highlight banner
  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.55,
    y: 2.68,
    w: 12.23,
    h: 0.92,
    fill: { color: C.tealDark },
    rectRadius: 0.08,
  });
  s.addText(
    'PERHITUNGAN KASAR:   5% menganggur × 18.000 lulusan = 900 orang   ×   Rp2.000.000/bulan   =   Rp1,8 Miliar / bulan   >   Rp1,5 Miliar (Dana Proyek)\nHanya dalam 1 bulan lulusan menganggur berhasil bekerja dengan gaji Rp2 juta/bulan, nilai ekonomi yang tercipta sudah mengembalikan seluruh biaya proyek.',
    {
      x: 0.75,
      y: 2.75,
      w: 11.83,
      h: 0.78,
      fontSize: 11.2,
      bold: true,
      color: C.white,
      fontFace: 'Calibri',
      valign: 'middle',
    }
  );

  addCard(
    s,
    0.55,
    3.78,
    6.0,
    3.12,
    'Mengapa Asumsi Perhitungan Ini Sangat Konservatif?',
    '• Baseline kebekerjaan saat ini baru 62% → masih ada 38% (~6.840 lulusan/tahun) yang belum bekerja atau berusaha aktif.\n• Asumsi 5% (900 lulusan) jauh lebih kecil daripada target MOV proyek (+8 poin persentase: dari 62% menjadi ≥70%).\n• Asumsi gaji Rp2 juta/bulan jauh di bawah median baseline (Rp3,2 juta/bulan) dan bahkan sedikit di bawah UMR terendah wilayah pilot (NTT Rp2,186 juta/bulan).\n• Artinya, pada kondisi nyata dampak ekonomi yang tercipta berpotensi jauh lebih besar lagi.',
    C.teal
  );

  addCard(
    s,
    6.78,
    3.78,
    6.0,
    3.12,
    'Implikasi Urgensi: Mengapa Tidak Boleh Ditunda?',
    '• Balik Modal Nilai Ekonomi < 1 Bulan: Bulan pertama saja (Rp1,8 M) sudah melampaui BAC Rp1,5 M (surplus +Rp300 juta).\n• Skala Tahunan: Jika 900 lulusan bertahan bekerja 12 bulan, tercipta Rp21,6 Miliar/tahun nilai ekonomi rumah tangga.\n• Biaya Penundaan (Cost of Delay): Setiap 1 bulan proyek ditunda, ekosistem kehilangan potensi nilai ekonomi miliaran rupiah akibat asimetri informasi & mismatch kompetensi.\n• Catatan Akuntabilitas (Soal 2c): Rp1,8 M/bln adalah nilai ekonomi sosial/lulusan — tetap dipisahkan dari arus kas fiskal pemerintah.',
    C.emerald,
    C.emeraldBg
  );
  s.addNotes('Tekankan urgensi proyek dengan perhitungan kasar: 5% × 18.000 = 900 lulusan × Rp2 jt/bln = Rp1,8 M/bln. Hanya 1 bulan bekerja sudah melampaui seluruh biaya proyek Rp1,5 M.');
}

// =========================================================================
// SLIDE 3: KASUS BISNIS, BASELINE & MANDAT
// =========================================================================
{
  const s = pptx.addSlide();
  addHeader(s, 'Konteks & Mandat', 'Kasus Bisnis, Baseline Awal & Batasan Proyek', 3);

  addCard(
    s,
    0.55,
    1.35,
    5.8,
    2.55,
    'Ekosistem & Masalah Inti (Jatim, Sulsel, NTT)',
    '• Jejaring: 60 SMK, 12 Kampus Vokasi (D1–D4), 180 perusahaan, UMKM, inkubator & lembaga pembiayaan (~18.000 lulusan/tahun).\n• 5 Sektor: Manufaktur, Pengolahan Pangan, Maritim, Pariwisata, Layanan Digital.\n• Masalah: Program dibuka berdasar popularitas bukan prospek ekonomi; calon siswa sulit membandingkan prospek & biaya; lowongan UMKM informal tidak tercatat; tracer study tidak konsisten (respons 55%).',
    C.teal
  );

  addCard(
    s,
    0.55,
    4.08,
    5.8,
    2.8,
    'Mandat & 4 Batasan Mutlak Proyek',
    '• Batas Proyek: BAC Rp1,5 miliar (khusus TI; terpisah dari anggaran intervensi pendidikan), 8 bulan (32 minggu), maks. 8 personel inti.\n• Skala Pilot: 6 SMK & 3 Kampus di 3 provinsi sebelum puncak PPDB.\n• Tata Kelola Mutlak: Sistem DILARANG menentukan penerima anggaran secara otomatis tanpa keputusan pejabat berwenang.\n• Kendala Lapangan: Sebagian sekolah NTT/Sulsel berkonektivitas terbatas (3T) & data siswa SMK melibatkan anak (<18 th — UU PDP).',
    C.amber,
    C.amberBg
  );

  const baselineTbl = styleTable([
    ['Indikator Ekosistem', 'Baseline Awal', 'Target MOV Pilot'],
    ['Respons tracer study 6 bulan', '55% seluruh lulusan', '≥ 80%'],
    ['Bekerja atau berusaha aktif', '62% responden', '≥ 70%'],
    ['Kesesuaian kompetensi kerja', '48% lulusan bekerja', '≥ 58%'],
    ['Median waktu kerja pertama', '5,0 bulan', '≤ 4,0 bulan'],
    ['Usaha baru bertahan 12 bulan', '40% usaha terpantau', '≥ 48%'],
    ['Median pendapatan bulanan', 'Rp3,2 juta', '≥ Rp3,5 juta'],
    ['Program dengan mitra aktif', '35% program/prodi', '≥ 65%'],
  ]);
  s.addTable(baselineTbl, {
    x: 6.55,
    y: 1.35,
    w: 6.23,
    colW: [3.03, 1.7, 1.5],
    border: { type: 'solid', color: C.border, pt: 0.6 },
  });

  addCard(
    s,
    6.55,
    5.25,
    6.23,
    1.63,
    'Konsumen Informasi Utama',
    'Informasi utama ditujukan kepada Sekolah, Kampus, dan Calon Peserta Didik beserta Keluarga — disertai analitik berbasis bukti untuk Pemerintah Pusat/Daerah & Mitra Industri.',
    C.emerald,
    C.emeraldBg
  );
  s.addNotes('Jelaskan kesenjangan kondisi awal dan tekankan bahwa anggaran TI Rp1,5 M terpisah dari anggaran intervensi pendidikan.');
}

// =========================================================================
// SLIDE 3: SOAL 1 — MOV & PENGUKURAN KOHORT
// =========================================================================
{
  const s = pptx.addSlide();
  addHeader(s, 'Soal 1  •  Bobot 10%', 'Measurable Organizational Value (MOV) & Desain Kohort', 4);

  // MOV Banner
  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.55,
    y: 1.32,
    w: 12.23,
    h: 1.15,
    fill: { color: C.tealDark },
    rectRadius: 0.08,
  });
  s.addText(
    'MOV RESMI: Mewujudkan ekosistem informasi vokasi terpercaya & inklusif 3T sehingga pada kohort pilot (6 SMK & 3 Kampus) tercapai respons tracer ≥80% (55%), bekerja/berusaha ≥70% (SMK ≥68%; D1–D4 ≥74%), kesesuaian ≥58%, median waktu kerja ≤4 bln, usaha bertahan 12 bln ≥48%, median pendapatan ≥Rp3,5 jt, dan mitra aktif ≥65% dalam 6–12 bulan pasca-lulus.',
    {
      x: 0.75,
      y: 1.4,
      w: 11.83,
      h: 0.98,
      fontSize: 11.2,
      bold: true,
      color: C.white,
      fontFace: 'Calibri',
      valign: 'middle',
    }
  );

  addCard(
    s,
    0.55,
    2.65,
    3.85,
    4.25,
    '1a. Prioritas Dampak (Marchewka)',
    '1. Social & Customer (Utama):\n   Keputusan jurusan calon siswa/ortu, kebekerjaan lulusan & inklusi 3T.\n\n2. Strategic (Tinggi):\n   Penyelarasan kurikulum SKKNI & alokasi insentif berbasis bukti.\n\n3. Operational (Menengah-Tinggi):\n   Mengatasi fragmentasi data & sinyal terbatas via PWA offline-first.\n\n4. Financial (Pendukung):\n   Efisiensi survei & nilai ekonomi lulusan (bukan motif laba komersial).',
    C.teal
  );

  addCard(
    s,
    4.6,
    2.65,
    4.05,
    4.25,
    '1d. Kohort 3/6/12/24 Bln (Anti Bias)',
    '• Non-Respons: Micro-survey ≤3 mnt (WA/SMS) + Enumerator Offline PWA di 3T + sub-sampel telepon 15% + pembobotan IPW & Lee Bounds.\n• Anti Penghitungan Ganda: 7 status utama eksklusif (sum=100%):\n  - S1 Formal, S2 Informal/UMKM\n  - S3 Wirausaha Aktif\n  - S4 Pekerja & Wirausaha (DIHITUNG 1×)\n  - S5 Kerja Sambil Studi (dilaporkan terpisah)\n  - S6 Studi Lanjut (dikeluarkan dari pencari kerja)\n  - S7 Mencari Kerja.',
    C.emerald
  );

  addCard(
    s,
    8.85,
    2.65,
    3.93,
    4.25,
    '1e. Atribusi vs Ekonomi Eksternal',
    '• Difference-in-Differences (DiD):\n  Membandingkan 9 institusi pilot vs 9–12 sekolah/kampus pembanding non-pilot (Propensity Score Matching) agar tren makro (UMR, musim pariwisata/maritim) tereliminasi.\n• Pisah Platform vs Intervensi:\n  Melacak metrik perantara (klik katalog & lamaran portal) vs program penerima alat praktik/inkubasi.\n• Normalisasi: Rasio pendapatan terhadap UMR lokal & IHK regional.',
    C.amber
  );
  s.addNotes('Tekankan bahwa portal selesai tepat waktu (pandangan sponsor) hanyalah Project Management Success, bukan MOV.');
}

// =========================================================================
// SLIDE 4: SOAL 2 — BUSINESS CASE & CBA 5 TAHUN
// =========================================================================
{
  const s = pptx.addSlide();
  addHeader(s, 'Soal 2  •  Bobot 10%', 'Business Case, Weighted Scoring & CBA 5 Tahun (r = 8%)', 5);

  // Native Bar Chart: Weighted Scoring Model
  s.addChart(
    pptx.ChartType.bar,
    [
      {
        name: 'Skor Terbobot',
        labels: [
          'Alt 3: Open Source*',
          'Alt 1: Bangun Sendiri',
          'Alt 4: Bertahap',
          'Alt 2: SaaS',
        ],
        values: [89.4, 81.8, 73.25, 59.75],
      },
    ],
    {
      x: 0.55,
      y: 1.32,
      w: 5.9,
      h: 3.1,
      barDir: 'bar',
      showTitle: true,
      title: 'Weighted Scoring Model (Skala 0–100)',
      titleFontSize: 11,
      chartColors: [C.teal],
      showValue: true,
      dataLabelPosition: 'outEnd',
      valAxisMaxVal: 100,
      showLegend: false,
    }
  );

  addCard(
    s,
    0.55,
    4.55,
    5.9,
    2.35,
    'Rekomendasi: Alternatif 3 (Kustomisasi Open Source)',
    '• Komposisi BAC Rp1.500 jt / 8 bln: Platform Inti Open-Source Rp950 jt (6 bln) + Offline-First PWA 3T, UU PDP, Integrasi & Pilot Rp400 jt + Contingency Rp150 jt.\n• Bebas lisensi per-kursi saat scale-up ke 60 SMK & 12 Kampus; nol vendor lock-in.\n• Sensitivitas Kunci: Proyek jauh lebih sensitif pada Adopsi (−40% → BCR 1,04) & Respons Tracer dibanding kenaikan biaya integrasi (+30% → BCR tetap 1,38).',
    C.emerald,
    C.emeraldBg
  );

  // 5-Year CBA Summary Table (Separated!)
  const cbaTbl = styleTable([
    ['Perspektif CBA 5 Tahun (r=8%)', 'PV Biaya TI', 'PV Manfaat', 'NPV (Rp Jt)', 'BCR / Payback'],
    ['1. Fiskal Murni (Hemat Admin TI saja)', '2.599,4', '2.184,4', '−415,1', '0,84× (Tak cukup)'],
    ['2. Pemerintah Terpadu (+Efisiensi Alokasi)', '2.599,4', '4.523,3', '+1.923,9', '1,74× / 2,66 th'],
    ['3. [TERPISAH] Manfaat Ekonomi Lulusan', '—', '17.397,9', '+17.397,9', 'Atribusi 25%'],
    ['4. Sosial Total (Pemerintah + Lulusan)', '2.599,4', '21.921,2', '+19.321,8', '8,43× (Sangat Layak)'],
    ['5. [MEMO] Anggaran Intervensi Pendidikan', 'Rp15 M/th', '(Di luar TI)', 'Terpisah', 'Prasyarat sinergi'],
  ]);
  s.addTable(cbaTbl, {
    x: 6.65,
    y: 1.35,
    w: 6.13,
    colW: [2.25, 0.92, 0.95, 0.96, 1.05],
    border: { type: 'solid', color: C.border, pt: 0.6 },
  });

  addCard(
    s,
    6.65,
    4.55,
    6.13,
    2.35,
    'Kondisi Pembalik Pilihan (Tipping Conditions)',
    '• Beralih ke Alt 4 (Bertahap Rp700 jt) jika dana TI dipangkas <Rp1,1 M atau >50% sekolah menolak berbagi data pada SG-1.\n• Beralih ke Alt 2 (SaaS) HANYA jika tenggat ≤3 bulan DAN vendor kontrak menjamin modul offline 3T + server Indonesia (UU PDP) + ekspor penuh.\n• No-Go/Hold jika adopsi tetap <50% & respons <60% pasca-intervensi LLC.',
    C.amber
  );
  s.addNotes('Soroti pemisahan ketat 3 pos CBA: Arus kas pemerintah TI, Manfaat ekonomi lulusan, dan Anggaran intervensi pendidikan Rp15 M/th.');
}

// =========================================================================
// SLIDE 5: SOAL 3 — STAKEHOLDER & GOVERNANCE
// =========================================================================
{
  const s = pptx.addSlide();
  addHeader(s, 'Soal 3  •  Bobot 10%', 'Stakeholder Management, Governance & Pemisahan Kewenangan', 6);

  // 4-Quadrant Power-Interest Grid
  addCard(s, 0.55, 1.32, 3.0, 2.0, 'Manage Closely (High P / High I)', '• Sponsor Pusat (S01)\n• Pemda Jatim, Sulsel, NTT (S02)\n• 60 SMK & 12 Kampus (S03–S04)\n• Tim TI & Pengelola Data (S11)', C.rose, C.roseBg);
  addCard(s, 3.7, 1.32, 3.0, 2.0, 'Keep Satisfied (High P / Med I)', '• 180 Industri & Asosiasi (S05)\n• Pejabat Penentu Insentif (S10)\n• Pengelola Dapodik/PDDikti/BPJS (S12)', C.amber, C.amberBg);
  addCard(s, 0.55, 3.45, 3.0, 1.75, 'Co-Design / Inform (Low P / High I)', '• Calon Siswa & Orang Tua (S07)\n• 18.000 Lulusan/th (S08)\n• Inkubator & Pembiayaan (S09)', C.teal, C.tealLight);
  addCard(s, 3.7, 3.45, 3.0, 1.75, 'Enable / Monitor (Low P / Med I)', '• UMKM Regional 5 Sektor (S06)\n  → Input lowongan 60 dtk via WA/PWA offline', C.emerald, C.emeraldBg);

  addCard(
    s,
    0.55,
    5.35,
    6.15,
    1.55,
    'Mitigasi Konflik Utama (Value-Exchange)',
    '• Sekolah takut peringkat buruk → Hapus leaderboard, Embargo Review 14 hari, Small-Sample Guard (n<30), & Banding SLA 14 hari kerja.\n• Industri jaga rahasia → K-Anonymity agregat klaster (≥5 perusahaan/sel).',
    C.tealDark
  );

  // Separation of Authority Table
  const govTbl = styleTable([
    ['Dimensi', 'Project Manager', 'Project Board', 'Pejabat Insentif (KPA)'],
    ['Fokus', 'Eksekusi TI 8 bln / Rp1,5 M', 'Arah strategis & CCB', 'Kebijakan fiskal & 3T'],
    ['Wewenang', 'WBS, jadwal, tim, kontingensi ≤Rp50 jt', 'Charter, Stage Gate, perubahan besar', 'OTORITAS TUNGGAL pengesahan insentif'],
    ['Larangan Mutlak', 'Tak boleh ubah MOV / pilih penerima dana', 'Tak boleh intervensi data mentah tracer', 'Wajib justifikasi tertulis (audit trail)'],
  ]);
  s.addTable(govTbl, {
    x: 6.9,
    y: 1.32,
    w: 5.88,
    colW: [1.18, 1.5, 1.55, 1.65],
    border: { type: 'solid', color: C.border, pt: 0.6 },
  });

  addCard(
    s,
    6.9,
    4.65,
    5.88,
    2.25,
    'Tata Kelola Konflik Kepentingan & Validasi 4 Lapis',
    '1. Deklarasi konflik kepentingan: anggota Board dilarang memvalidasi institusinya sendiri.\n2. Validasi 4 lapis sebelum tayang: (a) Cek otomatis & outlier, (b) Ambang sampel n ≥ 30, (c) Embargo sekolah 14 hari, (d) Audit DPO (0 PII anak).\n3. Bukti di Aplikasi: Endpoint /api/incentives/:id/decide memblokir auto_approve & akun non-Pejabat Pusat dengan HTTP 403.',
    C.cyan
  );
  s.addNotes('Tunjukkan bagaimana konflik sekolah, industri, dan pemda dijawab bukan hanya secara teoritis tapi diimplementasikan langsung di aplikasi.');
}

// =========================================================================
// SLIDE 6: SOAL 4 — INTEGRASI PLC, SDLC & LLC (BOBOT 15%)
// =========================================================================
{
  const s = pptx.addSlide();
  addHeader(s, 'Soal 4  •  Bobot 15% (Tertinggi)', 'Integrasi PLC (Marchewka), Hybrid SDLC & Learning Life Cycle (LLC)', 7);

  // PLC 5 Phases Flow Bar
  const phases = [
    ['1. Initialize', 'Mgg 1–2'],
    ['2. Plan & ADR', 'Mgg 3–8'],
    ['3. Execute & Control (3 Iterasi SDLC + LLC)', 'Mgg 9–27'],
    ['4. Pilot & Close', 'Mgg 28–32'],
    ['5. Evaluate MOV', 'T+6 / 12 / 24 bln'],
  ];
  let px = 0.55;
  const widths = [1.85, 2.0, 4.1, 2.05, 2.0];
  phases.forEach(([lbl, wk], i) => {
    s.addShape(pptx.ShapeType.roundRect, {
      x: px,
      y: 1.32,
      w: widths[i],
      h: 0.72,
      fill: { color: i === 2 ? C.teal : i === 4 ? C.emerald : C.tealDark },
      rectRadius: 0.08,
    });
    s.addText(`${lbl}\n${wk}`, {
      x: px + 0.05,
      y: 1.36,
      w: widths[i] - 0.1,
      h: 0.64,
      fontSize: 9.5,
      bold: true,
      color: C.white,
      align: 'center',
      valign: 'middle',
      fontFace: 'Calibri',
    });
    px += widths[i] + 0.06;
  });

  // 3 Iterations Table
  const itTbl = styleTable([
    ['Iterasi & Waktu', 'Deliverable Inti (A→D→C→T)', 'Eksperimen LLC (Frame→Plan→Act→Reflect)', 'Stage Gate & Kriteria Lulus'],
    ['Iterasi 1\nMgg 9–15 (Bl. 3–4)', 'Core Open-Source, Cohort ID HMAC, RBAC/UU PDP Anak, Katalog Pilot', 'A/B Test pemahaman 120 siswa/ortu (Tabel vs Kartu Visual) + Embargo 14 hr', 'SG-2 (Bl. 4): Validasi ≥95%, Pemahaman ≥85%, 0 PII anak'],
    ['Iterasi 2\nMgg 14–22 (Bl. 4–6)', 'Offline-First Tracer PWA (IndexedDB), Sync API+CSV, Portal Mitra UMKM', 'Uji lapangan 3 hari di 2 SMK NTT (Mode Pesawat + Sneakernet CSV + UMKM 60 dtk)', 'SG-3 (Bl. 6): Sync ≥98%, 0 duplikat, Mitra ≥65%, Waktu ≤3 mnt'],
    ['Iterasi 3\nMgg 20–27 (Bl. 6–7)', 'Dashboard Kesenjangan SKKNI, Pelacakan Usaha 12 bln, Simulator Insentif', 'Tabletop simulation alokasi insentif bersama Pemda, Pejabat & Inkubator', 'SG-4 (Bl. 8): UAT 9 institusi, n<30 Guard, Pentest & Exit Drill'],
  ]);
  s.addTable(itTbl, {
    x: 0.55,
    y: 2.2,
    w: 12.23,
    colW: [1.85, 3.65, 3.73, 3.0],
    border: { type: 'solid', color: C.border, pt: 0.6 },
  });

  addCard(
    s,
    0.55,
    5.45,
    5.95,
    1.45,
    'Mengapa Hybrid Iterative–Incremental SDLC?',
    '• Bukan Pure Waterfall: UX calon siswa & kondisi sinyal 3T baru teruji saat eksperimen (terbukti di Bl. 4 Soal 9).\n• Bukan Pure Ad-Hoc Agile: Proyek konsorsium butuh kontrol kontrak, plafon Rp1,5 M, tenggat PPDB, dan audit UU PDP via Stage Gate.',
    C.teal
  );
  addCard(
    s,
    6.7,
    5.45,
    6.08,
    1.45,
    'Beda Pembelajaran Proyek vs Evaluasi Kohort',
    '• In-Project LLC (Bl. 1–8): Fokus leading indicators yang cepat diperbaiki (pemahaman 58%→85%, sync 85%→98%, validasi 96%).\n• Evaluasi Kohort (T+6/12/24 bln): Fokus lagging indicators MOV (kebekerjaan, pendapatan, usaha bertahan) oleh Pemilik Manfaat.',
    C.amber
  );
  s.addNotes('Bobot Soal 4 adalah 15% (tertinggi). Jelaskan bagaimana LLC Marchewka menyelamatkan proyek saat asumsi gagal di Bulan 4.');
}

// =========================================================================
// SLIDE 7: SOAL 5 — SCOPE & ARSITEKTUR
// =========================================================================
{
  const s = pptx.addSlide();
  addHeader(s, 'Soal 5  •  Bobot 10%', 'Scope Statement (MoSCoW), ADR Arsitektur & Privasi UU PDP', 8);

  addCard(
    s,
    0.55,
    1.32,
    4.5,
    5.58,
    'Prioritisasi Scope (MoSCoW)',
    'MUST HAVE (In-Scope Inti Pilot):\n• Katalog ramah ortu + embargo 14 hr + guard n<30\n• Cohort ID pseudonim & masking data anak (<18 th)\n• Android PWA Offline-First + IndexedDB Permanen\n• Dual-Mode Sync (API Idempoten + CSV/JSON Relay)\n• Portal Mitra/UMKM 60 dtk & Kesenjangan SKKNI\n• Pelacakan Usaha 12 bln & Simulator Human-in-the-Loop\n\nSHOULD / COULD (Fleksibel De-scope):\n• Matching aturan sederhana; API real-time Dapodik/BPJS (pilot pakai adapter batch CSV).\n\nWON\'T HAVE (Out-of-Scope Tegas):\n• Penetapan otomatis penerima anggaran\n• Prediksi AI & rekomendasi otomatis prodi (CR Bl. 4)\n• Penyaluran kredit bank & belanja alat praktik.',
    C.teal
  );

  const adrTbl = styleTable([
    ['ADR', 'Keputusan Arsitektur Terpilih', 'Rasional & Trade-Off'],
    ['ADR-01\nTopologi', 'Hybrid Hub-and-Spoke Terpseudonim', 'PII mentah tetap di sekolah; pusat hanya simpan Cohort ID HMAC-SHA256 (patuh UU PDP).'],
    ['ADR-02\nIntegrasi', 'Dual-Mode: REST API Idempoten + Batch CSV/JSON', 'Jalan Hari-1 tanpa tunggu PKS API pemerintah; dukung Sneakernet desa 3T.'],
    ['ADR-03\nKlien 3T', 'Offline-First Android PWA + IndexedDB Persistent', '1 basis kode hemat ~Rp250 jt; tidak terkena batas hapus 7 hari Safari di Chrome Android.'],
    ['ADR-04\nAkses', 'RBAC 5 Peran + Guard n<30 + K-Anonymity', 'Publik lihat prospek aman; sekolah review 14 hr; pejabat punya audit trail wajib.'],
  ]);
  s.addTable(adrTbl, {
    x: 5.25,
    y: 1.32,
    w: 7.53,
    colW: [1.15, 2.55, 3.83],
    border: { type: 'solid', color: C.border, pt: 0.6 },
  });

  addCard(
    s,
    5.25,
    4.95,
    7.53,
    1.95,
    'Standarisasi Kompetensi & Perlindungan Data Anak (UU PDP No. 27/2022)',
    '• Crosswalk 3 Lapis: Kode Spektrum SMK / Prodi PDDikti ↔ Unit Kompetensi SKKNI/KKNI ↔ Kode Jabatan KBJI 4-digit.\n• Data Anak SMK (<18 th): Persetujuan wali, data minimization, auto-masking (is_minor_masked=1), nol PII di katalog/API publik.\n• RTM Lengkap: Seluruh FR-01..FR-11 & NFR-01..NFR-03 tertelusur dari MOV → WBS → Automated Tests.',
    C.emerald,
    C.emeraldBg
  );
  s.addNotes('Tekankan ADR-03 yang menjawab langsung keraguan offline database & distribusi aplikasi ke daerah 3T tanpa Play Store.');
}

// =========================================================================
// SLIDE 8: SOAL 6 — WBS, CPM (32 MGG) & COST BASELINE
// =========================================================================
{
  const s = pptx.addSlide();
  addHeader(s, 'Soal 6  •  Bobot 10%', 'WBS (100% Rule), Jalur Kritis CPM (32 Mgg) & Cost Baseline', 9);

  // Native Chart: Monthly PV & Cumulative S-Curve (PV M4 = EXACT 750 jt!)
  s.addChart(
    pptx.ChartType.bar,
    [
      {
        name: 'PV Bulanan (Rp Jt)',
        labels: ['Bl.1', 'Bl.2', 'Bl.3', 'Bl.4*', 'Bl.5', 'Bl.6', 'Bl.7', 'Bl.8'],
        values: [160, 155, 165, 270, 250, 230, 135, 135],
      },
      {
        name: 'PV Kumulatif (Rp Jt)',
        labels: ['Bl.1', 'Bl.2', 'Bl.3', 'Bl.4*', 'Bl.5', 'Bl.6', 'Bl.7', 'Bl.8'],
        values: [160, 315, 480, 750, 1000, 1230, 1365, 1500],
      },
    ],
    {
      x: 0.55,
      y: 1.32,
      w: 6.2,
      h: 3.55,
      showTitle: true,
      title: 'Cost Baseline: PV Bl. 4 = Rp750 jt (50%) • BAC = Rp1.500 jt',
      titleFontSize: 10.5,
      chartColors: [C.cyan, C.tealDark],
      showLegend: true,
      legendPos: 'b',
      showValue: true,
      dataLabelFontSize: 8,
    }
  );

  addCard(
    s,
    0.55,
    5.02,
    6.2,
    1.88,
    'Kalibrasi Jadwal & File Native ProjectLibre (.pod)',
    '• Durasi Tepat 32 Minggu (Okt 2026 – Mei 2027): Katalog v1 selesai Mgg 13 (siap SNBP/SNBT kampus); Go-Live Pilot Mgg 30 (siap puncak PPDB SMK Mei–Juni).\n• File Native: VokasiLink_Schedule_ProjectLibre.pod (420 KB, terverifikasi round-trip oleh engine ProjectLibre 1.9.8: 23 WBS, 9 resource, Total Cost tepat Rp1.500.000.000).',
    C.emerald,
    C.emeraldBg
  );

  const cpmTbl = styleTable([
    ['WBS / ID', 'Paket Kerja Utama', 'Dur', 'TF', 'Biaya (Jt)'],
    ['1.1–1.3 (A,B,C) ★', 'Charter, SKKNI/UU PDP, Arsitektur & ADR', '8 mgg', '0', '215'],
    ['2.1 (D)', 'Setup Platform Open-Source & Cloud', '3 mgg', '3', '90'],
    ['2.3 (E) ★ / 2.4 (F)', 'Iterasi 1 Katalog/RBAC (5m) & LLC-1 (2m)', '5 / 2', '0 / 6', '205'],
    ['3.1 (G) ★ / 3.2 (H)', 'Iterasi 2 Offline PWA (6m) & Mitra (5m)', '6 / 5', '0 / 1', '335'],
    ['3.4 (I)', 'Uji Lapangan 3T NTT/Sulsel & LLC-2', '3 mgg', '2', '90'],
    ['4.1 (J) ★ / 4.3 (K) ★', 'Iterasi 3 Analitik/Insentif (5m) & UAT/Pentest (3m)', '5 / 3', '0 / 0', '250'],
    ['5.1 (L) ★ / 5.3 (M) ★', 'Provisioning Pilot Pra-PPDB (3m) & Handover (2m)', '3 / 2', '0 / 0', '165'],
    ['6.0', 'Contingency Reserve Terkelola (10% BAC)', '28 mgg', '2', '150'],
    ['TOTAL BAC', 'Jalur Kritis: A→B→C→E→G→J→K→L→M', '32 mgg', '0', '1.500'],
  ], { fontSize: 8.8 });
  s.addTable(cpmTbl, {
    x: 6.95,
    y: 1.32,
    w: 5.83,
    colW: [1.35, 2.63, 0.65, 0.5, 0.7],
    border: { type: 'solid', color: C.border, pt: 0.6 },
  });
  s.addNotes('Tunjukkan keselarasan sempurna: PV kumulatif akhir Bulan 4 di Soal 6 tepat Rp750 juta, persis cocok dengan data EVM Soal 9!');
}

// =========================================================================
// SLIDE 9: SOAL 7 — TIM INTI (8 ORANG) & KOMUNIKASI
// =========================================================================
{
  const s = pptx.addSlide();
  addHeader(s, 'Soal 7  •  Bobot 10%', 'Struktur Tim Inti (Maks. 8 Orang), LLC & Knowledge Transfer', 10);

  const teamTbl = styleTable([
    ['#', 'Peran Tim Inti (Maks. 8 Personel)', 'FTE', 'Fokus Utama'],
    ['1', 'Project Manager (PM)', '100%', 'Charter, WBS, EVM, CCB, Board & Closure'],
    ['2', 'Business Analyst & Vocational Specialist', '100%', 'MOV, SKKNI/KBJI, anti hitung ganda, 9 pilot'],
    ['3', 'Solution Architect & Tech Lead', '100%', 'ADR, review vendor open-source, Exit Drill'],
    ['4', 'Frontend & Offline-First PWA Engineer', '100%', 'Android PWA, IndexedDB, Outbox, UX katalog'],
    ['5', 'Backend & Data Integration Engineer', '100%', 'Sync API idempoten, CSV relay, RBAC, Gate'],
    ['6', 'Data Analyst & Privacy (UU PDP)', '80%', 'IPW/DiD, small-sample guard, minor masking'],
    ['7', 'QA Engineer & UX Researcher', '80%', '3 Eksperimen LLC, uji Mode Pesawat, UAT'],
    ['8', 'Field Implementation & Training Lead', '100%', 'Onboarding UMKM, provisioning HP 3T, training'],
  ], { fontSize: 9.2 });
  s.addTable(teamTbl, {
    x: 0.55,
    y: 1.32,
    w: 6.65,
    colW: [0.4, 2.75, 0.65, 2.85],
    border: { type: 'solid', color: C.border, pt: 0.6 },
  });

  addCard(
    s,
    7.4,
    1.32,
    5.38,
    1.72,
    'Kompetensi Eksternal (Non-Inti)',
    '• Vendor Kustomisasi Open-Source (Kontrak FFP-Milestone).\n• Penasihat paruh waktu: Pakar Kurikulum SMK/Politeknik, Ekonom Ketenagakerjaan (DiD/IPW), DPO/Auditor Pentest UU PDP, & Praktisi Inkubator.',
    C.teal
  );
  addCard(
    s,
    7.4,
    3.2,
    5.38,
    1.72,
    'Komunikasi & Resolusi Konflik',
    '• Komunikasi tersegmentasi: Board (bulanan EVM), Pemda (Regional Brief), Sekolah (WA & klinik mingguan), Siswa/Ortu (kartu visual & poster QR), Lulusan (WA/offline).\n• Konflik diselesaikan berbasis data & Collaborating/CCB.',
    C.amber
  );
  addCard(
    s,
    7.4,
    5.08,
    5.38,
    1.82,
    'Transfer Pengetahuan ke Pengelola Layanan',
    '• Shadowing staf operasional permanen dimulai sejak Bulan 6.\n• Paket serah terima: Repo Git milik Konsorsium, Runbook operasional, Playbook Operator 3T (Mode Pesawat & CSV), & masa Hypercare 30 hari pasca-Go-Live.',
    C.emerald,
    C.emeraldBg
  );
  s.addNotes('Jelaskan bahwa tim inti konsisten 8 orang sesuai mandat, sementara keahlian khusus (ekonom, hukum UU PDP, pentest) masuk sebagai advisory/eksternal.');
}

// =========================================================================
// SLIDE 10: SOAL 8 — RISIKO, KUALITAS & PENGADAAN
// =========================================================================
{
  const s = pptx.addSlide();
  addHeader(s, 'Soal 8  •  Bobot 10%', 'Manajemen Risiko (14 Risiko), Kualitas & Pengadaan', 11);

  const riskTbl = styleTable([
    ['Tuas Penanganan', 'Risiko Kunci (Skor P×I)', 'Mitigasi & Kontrol Utama'],
    ['1. Pembelajaran\n(LLC)', 'R01 Non-respons (20), R02 Bias seleksi (16), R04 Gagal paham katalog (16), R07 Delay API (16)', 'Micro-survey ≤3 mnt, A/B test bahasa sederhana, sub-sampel 15% + IPW, fallback batch CSV.'],
    ['2. Kontrol Teknis\n(Engineering)', 'R05 Gagal sync 3T (16), R06 Bocor data anak (15), R08 Lowongan palsu (12), R09 Sampel <30 (12), R11 Lock-in (12)', 'PWA Persistent Storage + CSV Relay, Cohort HMAC & minor masking, Roster lock, verifikasi UMKM, n<30 Guard, Open Export.'],
    ['3. Perubahan\nOrganisasi', 'R03 Manipulasi indikator (20), R10 Resistensi sekolah (16), R12 Scope creep AI (16), R13 Tabrak PPDB (15), R14 Salah guna DSS (10)', 'Hapus leaderboard, embargo 14 hr, audit call-back 5%, disiplin CCB, Human-in-the-Loop Gate wajib NIP & catatan.'],
  ]);
  s.addTable(riskTbl, {
    x: 0.55,
    y: 1.32,
    w: 12.23,
    colW: [2.0, 4.63, 5.6],
    border: { type: 'solid', color: C.border, pt: 0.6 },
  });

  addCard(
    s,
    0.55,
    4.65,
    5.95,
    2.25,
    'Quality Plan & Anti-Peringkat Menyesatkan',
    '• Software: Automated test ≥80% pada modul kritis, uji Mode Pesawat 72 jam, 0 Critical/High pada Pentest OWASP.\n• Statistik (Soal 8c): Jika n < 30 atau respons < 50%, sistem OTOMATIS menahan peringkat & menampilkan peringatan sampel terbatas; untuk n ≥ 30 wajib tampil Wilson 95% CI & rasio UMR lokal.',
    C.teal
  );
  addCard(
    s,
    6.7,
    4.65,
    6.08,
    2.25,
    'Pengadaan (FFP-Milestone) & Vendor Exit Strategy',
    '• Kontrak Vendor Open-Source Rp950 jt: FFP berbasis Stage Gate (20% / 25% / 30% / 15% + Retensi 10% pasca-Hypercare).\n• Zero Lock-In: Skema SQL standar (SQLite→PostgreSQL), repositori milik Konsorsium sejak Hari-1, ekspor 1-klik CSV/JSON, & wajib lulus Independent Exit Drill di Bulan 7.',
    C.emerald,
    C.emeraldBg
  );
  s.addNotes('Soroti pemisahan 3 tuas penanganan risiko (Learning vs Technical vs Organizational) dan Vendor Exit Drill di Bulan 7.');
}

// =========================================================================
// SLIDE 11: SOAL 9 — PENGENDALIAN EVM BULAN 4 & CHANGE CONTROL
// =========================================================================
{
  const s = pptx.addSlide();
  addHeader(s, 'Soal 9  •  Bobot 10%', 'Pengendalian EVM Bulan ke-4 & Evaluasi Change Request (CR-01)', 12);

  // 4 EVM KPI Cards
  addKpiCard(s, 0.55, 1.32, 2.15, 1.12, 'Cost Variance (CV)', '−Rp140 jt', 'EV 540 − AC 680 (Over Budget)', C.rose);
  addKpiCard(s, 2.85, 1.32, 2.15, 1.12, 'Schedule Var (SV)', '−Rp210 jt', 'EV 540 − PV 750 (Behind)', C.rose);
  addKpiCard(s, 5.15, 1.32, 1.8, 1.12, 'CPI', '0,794', 'Rp0,79 nilai / Rp1', C.amber);
  addKpiCard(s, 7.1, 1.32, 1.8, 1.12, 'SPI', '0,720', '72% progres rencana', C.amber);
  addKpiCard(s, 9.05, 1.32, 3.73, 1.12, 'EAC (Typical / CPI)', 'Rp1.888,9 jt', 'VAC = −Rp388,9 jt (Atypical: Rp1.640 jt)', C.rose);

  // EVM Bar Chart
  s.addChart(
    pptx.ChartType.bar,
    [
      {
        name: 'Rp Juta',
        labels: ['PV (Bl.4)', 'EV (Bl.4)', 'AC (Bl.4)', 'BAC', 'EAC (Typ)'],
        values: [750, 540, 680, 1500, 1888.9],
      },
    ],
    {
      x: 0.55,
      y: 2.6,
      w: 5.5,
      h: 2.75,
      showTitle: true,
      title: 'Perbandingan EVM Bulan ke-4 (Rp Juta)',
      titleFontSize: 10.5,
      chartColors: [C.teal],
      showValue: true,
      showLegend: false,
    }
  );

  // Pilot Table Bl. 4
  const pilotTbl = styleTable([
    ['Indikator Pilot Bl. 4', 'Target', 'Realisasi', 'Status'],
    ['Data program tervalidasi', '95%', '96%', 'HIJAU ✓'],
    ['Sinkronisasi data berhasil', '98%', '85%', 'MERAH (−13pp)'],
    ['Respons tracer pilot', '80%', '60%', 'MERAH (−20pp)'],
    ['Mitra aktif kirim data', '80%', '50%', 'MERAH (−30pp)'],
    ['Calon peserta paham info', '85%', '58%', 'KRITIS (−27pp)'],
  ], { fontSize: 9.2 });
  s.addTable(pilotTbl, {
    x: 6.25,
    y: 2.6,
    w: 6.53,
    colW: [2.53, 1.1, 1.2, 1.7],
    border: { type: 'solid', color: C.border, pt: 0.6 },
  });

  addCard(
    s,
    0.55,
    5.48,
    12.23,
    1.45,
    'Keputusan CCB (CR-01 AI +Rp350 jt / +3 Bln): TOLAK / TUNDA KE FASE 2  →  Lakukan Controlled De-Scoping + LLC!',
    '• Alasan Tolak CR-01: (1) Garbage-in garbage-out (respons baru 60%, mitra 50%); (2) Risiko bias algoritmik merugikan sekolah 3T NTT; (3) +3 bulan PASTI melewatkan siklus PPDB; (4) Proyek sedang CPI 0,79 / SPI 0,72.\n• Solusi Bl. 5–8: Pangkas fitur Could-Have (hemat ~Rp170 jt → sisa kerja Rp790 jt masuk sisa dana Rp820 jt) + LLC Sprint perbaiki UX Katalog (58%→≥85%), Sync Chunked+CSV (85%→≥98%), & Micro-survey 3 mnt.',
    C.rose,
    C.roseBg
  );
  s.addNotes('Jelaskan dengan tegas mengapa menunda AI ke Fase 2 adalah keputusan paling rasional untuk menyelamatkan MOV, PPDB, dan plafon Rp1,5 M.');
}

// =========================================================================
// SLIDE 12: SOAL 10 — PENUTUPAN & EVALUASI MANFAAT
// =========================================================================
{
  const s = pptx.addSlide();
  addHeader(s, 'Soal 10  •  Bobot 5%', 'Penutupan Proyek & Evaluasi Manfaat (T+6 & T+12 Bulan)', 13);

  // Grouped Bar Chart: Baseline vs Target vs Evaluation (%)
  s.addChart(
    pptx.ChartType.bar,
    [
      { name: 'Baseline', labels: ['Respons', 'Bekerja', 'Sesuai', 'Usaha 12m'], values: [55, 62, 48, 40] },
      { name: 'Target MOV', labels: ['Respons', 'Bekerja', 'Sesuai', 'Usaha 12m'], values: [80, 70, 58, 48] },
      { name: 'Evaluasi', labels: ['Respons', 'Bekerja', 'Sesuai', 'Usaha 12m'], values: [75, 70, 57, 45] },
    ],
    {
      x: 0.55,
      y: 1.32,
      w: 6.1,
      h: 3.4,
      showTitle: true,
      title: 'Capaian Indikator MOV (%): Baseline vs Target vs Evaluasi',
      titleFontSize: 10.5,
      chartColors: ['94A3B8', C.amber, C.emerald],
      showLegend: true,
      legendPos: 'b',
      showValue: true,
      dataLabelFontSize: 8.5,
      valAxisMaxVal: 100,
    }
  );

  addCard(
    s,
    0.55,
    4.88,
    6.1,
    2.02,
    'Analisis Kritis Pergeseran Komposisi (55% → 75%)',
    '• Median waktu kerja TERCAPAI (5→4 bln); median pendapatan Rp3,2→Rp3,4 jt (+6,25%, tipis secara riil setelah inflasi/UMR).\n• Lonjakan respons +20 pp menjaring lebih banyak lulusan 3T/informal → kenaikan bekerja +8 pp & kesesuaian +9 pp tetap kuat (wajib verifikasi bobot IPW & DiD).\n• Keterbatasan atribusi: Non-RCT, efek musiman, 25% non-responden, & jeda waktu 3–4 th.',
    C.amber,
    C.amberBg
  );

  const succTbl = styleTable([
    ['Tingkat Sukses (Marchewka)', 'Status & Bukti Nyata'],
    ['1. Project Management Success\n(Efisiensi Bl. 1–8)', 'BERHASIL TERKENDALI — Diterima akhir Bl. 8 pra-PPDB & dalam plafon Rp1,5 M lewat controlled de-scoping Bl. 4.'],
    ['2. Product Success\n(Kualitas & Adopsi)', 'BERHASIL KUAT — Validasi 96%, sync 3T ≥98%, pemahaman ≥85%, 0 bocor data anak, respons 55%→75%.'],
    ['3. Organizational Value\n(Realisasi MOV T+6/12)', 'TERCAPAI SEBAGIAN–KUAT — Bekerja (70%) & waktu (4 bln) tercapai; usaha 12m (45%) & gaji riil perlu intervensi inkubasi & sertifikasi.'],
  ]);
  s.addTable(succTbl, {
    x: 6.85,
    y: 1.32,
    w: 5.93,
    colW: [2.25, 3.68],
    border: { type: 'solid', color: C.border, pt: 0.6 },
  });

  addCard(
    s,
    6.85,
    4.88,
    5.93,
    2.02,
    'Transisi Operasional, PIR & Scale-Up 60 SMK / 12 Kampus',
    '• Handover ke Service Owner TI (OpEx Rp260–280 jt/th) & Benefits Owners (Ditjen Vokasi, Pemda, Sekolah).\n• PIR-1 (T+3 bln pasca-PPDB) & PIR-2 (T+6/12 bln).\n• Scale-up 2 gelombang (Th 2: 50%, Th 3: 100%) via Training-of-Trainers dari 9 operator pilot + penguatan mentoring inkubator pasca-T+6.',
    C.teal
  );
  s.addNotes('Soroti ketajaman analisis metodologis pada efek pergeseran komposisi responden 55% ke 75% dan pemisahan 3 tingkat keberhasilan Marchewka.');
}

// =========================================================================
// SLIDE 13: ARSITEKTUR APLIKASI OFFLINE-FIRST (DELIVERABLE 2)
// =========================================================================
{
  const s = pptx.addSlide();
  addHeader(s, 'Deliverable 2  •  Aplikasi Simulasi', 'Arsitektur Offline-First Android PWA + Dual-Mode Sync Server', 14);

  addCard(
    s,
    0.55,
    1.32,
    3.85,
    3.45,
    '1. Client HP Android (Mode 3T)',
    '• React + TypeScript + Vite PWA (Workbox Service Worker, precache 511 KiB).\n• Field Provisioning: Buka 1× di area sinyal → Install ke Home Screen → jalan 100% saat Mode Pesawat.\n• Database Lokal: IndexedDB (Dexie.js) + navigator.storage.persist().\n• Fakta Mitos 7 Hari: Batas hapus 7 hari HANYA di Safari/iOS non-PWA; Chrome Android + PWA menyimpan permanen + cadangan file CSV lokal.',
    C.teal
  );

  addCard(
    s,
    4.65,
    1.32,
    3.95,
    3.45,
    '2. Dual-Mode Sync Engine',
    '• JALUR 1 (Utama — In-App REST API):\n  Saat HP kembali ke sinyal → POST /api/sync/push idempoten (client_uuid, 0 duplikat) + Deteksi & UI Resolusi Konflik Versi.\n\n• JALUR 2 (Pedalaman Ekstrem — Sneakernet Relay):\n  Ekspor .CSV / .vokasilink.json saat Mode Pesawat → kirim via Bluetooth/Nearby Share ke 1 HP Kurir atau unggah langsung di Laptop Server!',
    C.amber,
    C.amberBg
  );

  addCard(
    s,
    8.85,
    1.32,
    3.93,
    3.45,
    '3. Server Pusat (Laptop Live Demo)',
    '• Node.js + Express + SQLite bawaan (node:sqlite — nol instalasi DB eksternal, 100% skema SQL portabel ke PostgreSQL).\n• Pre-seeded data pilot nyata: 6 SMK & 3 Kampus di Jatim, Sulsel, NTT (termasuk 3 prodi n<30).\n• Dashboard Auto-Refresh 5 dtk: Live MOV KPIs, Live Sync Monitor, QR Code HP, K-Anonymity & Ekspor Terbuka CSV/JSON.',
    C.emerald,
    C.emeraldBg
  );

  addCard(
    s,
    0.55,
    4.98,
    12.23,
    1.92,
    'Dua Mode Koneksi Demo HP Android Siap Pakai (DEMO_GUIDE.md)',
    '• MODE A (Ruangan Ada Internet — Paling Mulus): Jalankan `node server/index.js` + `cloudflared tunnel --url http://localhost:3000` → URL HTTPS otomatis → HP scan QR Code → Install PWA & Mode Pesawat jalan 100% native tanpa setting HP.\n• MODE B (Ruangan Murni Tanpa Internet / LAN Hotspot): Sambungkan Laptop & HP ke Hotspot lokal → buka IP LAN (mis. http://192.168.x.x:3000) + 1 flag Chrome Android → tetap jalan penuh offline!',
    C.tealDark,
    C.tealLight
  );
  s.addNotes('Slide ini menjawab langsung pertanyaan teknis tentang IndexedDB 7 hari, distribusi PWA di pedalaman, dan dual-mode sync API vs CSV.');
}

// =========================================================================
// SLIDE 14: KEAMANAN RBAC 5 POV, ROSTER & ANTI BRUTE-FORCE
// =========================================================================
{
  const s = pptx.addSlide();
  addHeader(s, 'Keamanan & Validasi Data', 'RBAC 5 POV, Token 90 Hari, Roster Lock & Anti Brute-Force', 15);

  const rbacTbl = styleTable([
    ['Akun Demo (PIN: 123456)', 'Peran (POV)', 'Hak Akses & Batasan Keamanan'],
    ['calon_siswa (tanpa PIN)', 'Calon Siswa / Ortu', 'Hanya Katalog Prospek (read-only); ditolak 403 bila coba sync/input.'],
    ['op_smk_ntt / op_smk_jtm', 'Operator SMK', 'Tracer terkunci ke sekolah sendiri + wajib Roster; verifikasi UMKM lokal.'],
    ['umkm_soe', 'Mitra UMKM', 'Input lowongan masuk PENDING_VERIFICATION; dilarang self-approve (403).'],
    ['pejabat_ntt', 'Pejabat Daerah', 'Dashboard wilayah & verifikasi UMKM; pengesahan anggaran pusat ditolak 403.'],
    ['pejabat_pusat', 'Pejabat Pusat (KPA)', 'Dashboard Nasional, verifikasi UMKM, & otoritas tunggal pengesahan insentif.'],
  ], { fontSize: 9.2 });
  s.addTable(rbacTbl, {
    x: 0.55,
    y: 1.32,
    w: 12.23,
    colW: [2.4, 2.35, 7.48],
    border: { type: 'solid', color: C.border, pt: 0.6 },
  });

  addCard(
    s,
    0.55,
    4.45,
    3.9,
    2.45,
    'Offline Signed Token (90 Hari)',
    '• Login 1× saat ada sinyal → server terbitkan token HMAC-SHA256 (berlaku 90 hari) terikat ke device_id.\n• Saat Mode Pesawat, sesi tetap aktif tanpa perlu login ke server.\n• Jika HP hilang: Admin panggil /api/auth/revoke-device → sync langsung diblokir 401.',
    C.teal
  );
  addCard(
    s,
    4.7,
    4.45,
    3.95,
    2.45,
    'Anti Brute-Force & Kunci Lokal',
    '• Server Lockout: 5× salah PIN → akun dikunci 15 menit (HTTP 429) + dicatat di audit log.\n• Kunci Layar Lokal Offline: Tombol "Kunci Lokal" memverifikasi hash PIN 100% offline; 5× salah PIN lokal otomatis menghapus Offline Token (local wipe)!',
    C.rose,
    C.roseBg
  );
  addCard(
    s,
    8.9,
    4.45,
    3.88,
    2.45,
    'Validasi Roster & UMKM',
    '• Anti-Impersonation: NISN dicek ke Roster resmi (NISN-NTT-001 sah; NISN-PALSU-999 ditolak di klien & server!).\n• Anti Lowongan Palsu: Lowongan UMKM wajib di-approve Operator SMK/Pejabat sebelum dihitung di analitik.',
    C.emerald,
    C.emeraldBg
  );
  s.addNotes('Slide ini menjawab langsung pertanyaan bagaimana mencegah orang random menginput atas nama orang lain dan proteksi anti brute-force PIN.');
}

// =========================================================================
// SLIDE 15: ALUR DEMO LANGSUNG & HASIL PENGUJIAN
// =========================================================================
{
  const s = pptx.addSlide();
  addHeader(s, 'Simulasi Kelas & Verifikasi', 'Alur Demo Langsung (10 Skenario) & Hasil Pengujian Otomatis', 16);

  const demoTbl = styleTable([
    ['Tahap Demo', 'Skenario yang Ditunjukkan', 'Bukti Langsung di Layar'],
    ['1. POV Pejabat & Siswa', 'Pejabat Pusat (1), Pejabat Daerah (2), Calon Siswa (3)', 'RBAC tab berbeda; Guard n<30 di Katalog; Pejabat Daerah & Auto-Approve ditolak 403.'],
    ['2. Tracer Online & Offline', 'Tracer Online (4) → Mode Pesawat → Online Sync (5)', 'Input tetap jalan saat Mode Pesawat + Validasi Roster Offline; KPI & Sync Monitor update live!'],
    ['3. Titip Offline (Relay)', 'Tracer Titip (6) & UMKM Titip (9) via CSV/JSON', 'Ekspor file saat Mode Pesawat → impor di HP Kurir / Server → jalur JSON/CSV Relay + 0 duplikat.'],
    ['4. Alur UMKM', 'UMKM Online (7) & Offline (8) → Verifikasi', 'Masuk status MENUNGGU VERIFIKASI → di-approve Operator/Pejabat → masuk analitik demand.'],
    ['5. Uji Keamanan & .pod', 'NISN Palsu, 5× Salah PIN, Konflik, ProjectLibre .pod (10)', 'NISN palsu ditolak, 5× salah → 429/local wipe, UI Resolusi Konflik, & Gantt 32 mgg di .pod.'],
  ], { fontSize: 9.2 });
  s.addTable(demoTbl, {
    x: 0.55,
    y: 1.32,
    w: 12.23,
    colW: [2.25, 4.45, 5.53],
    border: { type: 'solid', color: C.border, pt: 0.6 },
  });

  addKpiCard(s, 0.55, 5.1, 2.9, 1.75, 'Automated Backend Tests', '11 / 11 LULUS', 'Idempotency, UU PDP, Konflik, CSV, n<30, RBAC, Roster, UMKM, 90d HMAC, 429 Lockout, Revoke', C.emerald);
  addKpiCard(s, 3.65, 5.1, 2.9, 1.75, 'Produksi PWA Build', '511 KiB', 'tsc 0 error • dist/sw.js + manifest.webmanifest siap Mode Pesawat', C.teal);
  addKpiCard(s, 6.75, 5.1, 2.9, 1.75, 'ProjectLibre Native (.pod)', '32,0 Minggu', 'Round-trip verified • 23 WBS • Jalur Kritis tepat • Total Rp1.500.000.000', C.cyan);
  addKpiCard(s, 9.85, 5.1, 2.93, 1.75, 'Dokumen IPMP (.docx)', '50 / 50 Subsoal', '130 KB • 540 paragraf • 57 tabel/callout • Konsisten lintas Soal 1–10', C.amber);
  s.addNotes('Gunakan SKENARIO_DEMO_LENGKAP.md sebagai contekan urutan klik saat demonstrasi langsung di depan dosen.');
}

// =========================================================================
// SLIDE 16: PENUTUP & SINGLE SOURCE OF TRUTH
// =========================================================================
{
  const s = pptx.addSlide();
  s.background = { color: C.tealDark };
  s.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 0.45, h: 7.5, fill: { color: '22D3EE' } });
  s.addText('Terima Kasih — Siap Simulasi & Tanya Jawab', {
    x: 0.9,
    y: 0.95,
    w: 11.5,
    h: 0.75,
    fontSize: 34,
    bold: true,
    color: C.white,
    fontFace: 'Calibri',
  });
  s.addText('Seluruh Deliverable VokasiLink Indonesia (Varian G) Terintegrasi 100%:', {
    x: 0.9,
    y: 1.8,
    w: 11.0,
    h: 0.4,
    fontSize: 15,
    color: '67E8F9',
    bold: true,
    fontFace: 'Calibri',
  });

  const summaryItems = [
    ['1. Dokumen Perencanaan Proyek (Marchewka & PMBOK)', 'docs/VokasiLink_IPMP_Varian_G.docx  •  docs/VokasiLink_IPMP_Lengkap.md  •  docs/PANDUAN_LOKASI_JAWABAN_SOAL.md'],
    ['2. Jadwal Native ProjectLibre (.pod & .xml)', 'docs/VokasiLink_Schedule_ProjectLibre.pod (terverifikasi ProjectLibre 1.9.8: 32 minggu, Rp1,5 M)'],
    ['3. Aplikasi Simulasi Offline-First (Server + Android PWA)', 'app/server/index.js (SQLite + RBAC + 90-day HMAC + Roster + UMKM Gate)  •  app/client/ (Android PWA)'],
    ['4. Panduan Demo Kelas & 10 Skenario POV', 'docs/SKENARIO_DEMO_LENGKAP.md  •  app/DEMO_GUIDE.md (Mode HTTPS Tunnel & Mode LAN Offline)'],
  ];
  summaryItems.forEach(([h, d], i) => {
    const y = 2.4 + i * 1.05;
    s.addShape(pptx.ShapeType.roundRect, {
      x: 0.9,
      y,
      w: 11.5,
      h: 0.88,
      fill: { color: '134E63' },
      line: { color: '22D3EE', width: 0.7 },
      rectRadius: 0.08,
    });
    s.addText(h, {
      x: 1.15,
      y: y + 0.1,
      w: 11.0,
      h: 0.32,
      fontSize: 13.5,
      bold: true,
      color: C.white,
      fontFace: 'Calibri',
    });
    s.addText(d, {
      x: 1.15,
      y: y + 0.44,
      w: 11.0,
      h: 0.34,
      fontSize: 10.5,
      color: 'BAE6FD',
      fontFace: 'Calibri',
    });
  });

  s.addText('Slide 17 / 17  •  VokasiLink Indonesia (Varian G)', {
    x: 0.9,
    y: 6.85,
    w: 11.5,
    h: 0.3,
    fontSize: 10,
    color: '94A3B8',
    align: 'right',
    fontFace: 'Calibri',
  });
  s.addNotes('Tutup presentasi dan lanjutkan ke simulasi live aplikasi & ProjectLibre .pod.');
}

const outPath = path.join(docsDir, 'VokasiLink_Presentasi_Varian_G.pptx');
await pptx.writeFile({ fileName: outPath });
console.log('Generated PowerPoint:', outPath);
