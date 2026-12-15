import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  Table,
  TableRow,
  TableCell,
  WidthType,
  BorderStyle,
  ShadingType,
  AlignmentType,
  Header,
  Footer,
  PageNumber,
  PageBreak,
} from 'docx';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const docsDir = path.resolve(__dirname, '..');

const mdFiles = [
  '00_Executive_Summary_dan_Asumsi.md',
  '01_MOV_dan_Project_Initiation.md',
  '02_Business_Case_dan_Alternatif.md',
  '03_Stakeholder_dan_Governance.md',
  '04_Integrasi_PLC_SDLC_LLC.md',
  '05_Scope_dan_Arsitektur.md',
  '06_WBS_Jadwal_dan_Anggaran.md',
  '07_Tim_dan_Komunikasi.md',
  '08_Risiko_Kualitas_dan_Pengadaan.md',
  '09_Pengendalian_dan_Perubahan.md',
  '10_Penutupan_dan_Evaluasi_Manfaat.md',
];

const TEAL = '155E75';
const TEAL_DARK = '0E3F50';
const TEAL_LIGHT = 'ECFEFF';
const ZEBRA = 'F8FAFC';
const BORDER_GRAY = 'CBD5E1';
const TEXT_DARK = '1E293B';
const MUTED = '475569';

// Clean LaTeX inline expressions into clean Unicode readable in Word
function cleanMath(str) {
  return str
    .replace(/\$\$([^$]+)\$\$/g, (_, m) => cleanMathInner(m))
    .replace(/\$([^$]+)\$/g, (_, m) => cleanMathInner(m));
}

function cleanMathInner(m) {
  return m
    .replace(/\\text\{([^}]*)\}/g, '$1')
    .replace(/\\mathbf\{([^}]*)\}/g, '$1')
    .replace(/\\bar\{([^}]*)\}/g, '$1̄')
    .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, '($1) / ($2)')
    .replace(/\\left\(/g, '(')
    .replace(/\\right\)/g, ')')
    .replace(/\\Delta/g, 'Δ')
    .replace(/\\times/g, '×')
    .replace(/\\ge/g, '≥')
    .replace(/\\le/g, '≤')
    .replace(/\\parallel/g, ' || ')
    .replace(/\\;/g, ' ')
    .replace(/\{,\}/g, ',')
    .replace(/_\{([^}]*)\}/g, '_$1')
    .replace(/\^t/g, 'ᵗ')
    .replace(/\\mathbf/g, '')
    .trim();
}

// Parse inline markdown (bold, italic, inline code, links) into docx TextRuns
function parseInlineRuns(rawText, baseOpts = {}) {
  const text = cleanMath(rawText).replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
  const runs = [];
  const tokenRegex = /(\*\*\*[^*]+\*\*\*|\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
  let lastIdx = 0;
  let match;
  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIdx) {
      runs.push(
        new TextRun({
          text: text.slice(lastIdx, match.index),
          font: 'Calibri',
          size: baseOpts.size ?? 21,
          color: baseOpts.color ?? TEXT_DARK,
          bold: baseOpts.bold ?? false,
          italics: baseOpts.italics ?? false,
        })
      );
    }
    const tok = match[0];
    if (tok.startsWith('***') && tok.endsWith('***')) {
      runs.push(
        new TextRun({
          text: tok.slice(3, -3),
          font: 'Calibri',
          size: baseOpts.size ?? 21,
          color: baseOpts.color ?? TEXT_DARK,
          bold: true,
          italics: true,
        })
      );
    } else if (tok.startsWith('**') && tok.endsWith('**')) {
      runs.push(
        new TextRun({
          text: tok.slice(2, -2),
          font: 'Calibri',
          size: baseOpts.size ?? 21,
          color: baseOpts.color ?? TEXT_DARK,
          bold: true,
          italics: baseOpts.italics ?? false,
        })
      );
    } else if (tok.startsWith('*') && tok.endsWith('*')) {
      runs.push(
        new TextRun({
          text: tok.slice(1, -1),
          font: 'Calibri',
          size: baseOpts.size ?? 21,
          color: baseOpts.color ?? TEXT_DARK,
          bold: baseOpts.bold ?? false,
          italics: true,
        })
      );
    } else if (tok.startsWith('`') && tok.endsWith('`')) {
      runs.push(
        new TextRun({
          text: tok.slice(1, -1),
          font: 'Consolas',
          size: (baseOpts.size ?? 21) - 2,
          color: TEAL_DARK,
          bold: baseOpts.bold ?? false,
        })
      );
    }
    lastIdx = tokenRegex.lastIndex;
  }
  if (lastIdx < text.length) {
    runs.push(
      new TextRun({
        text: text.slice(lastIdx),
        font: 'Calibri',
        size: baseOpts.size ?? 21,
        color: baseOpts.color ?? TEXT_DARK,
        bold: baseOpts.bold ?? false,
        italics: baseOpts.italics ?? false,
      })
    );
  }
  return runs.length
    ? runs
    : [new TextRun({ text: '', font: 'Calibri', size: baseOpts.size ?? 21 })];
}

function makeTable(tableLines) {
  const rows = tableLines
    .map((line) =>
      line
        .trim()
        .replace(/^\|/, '')
        .replace(/\|$/, '')
        .split('|')
        .map((c) => c.trim())
    )
    .filter((_, idx) => idx !== 1); // skip separator row

  if (rows.length === 0) return null;
  const colCount = rows[0].length;
  const colWidthPct = Math.floor(100 / Math.max(1, colCount));

  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: {
      top: { style: BorderStyle.SINGLE, size: 6, color: TEAL },
      bottom: { style: BorderStyle.SINGLE, size: 6, color: TEAL },
      left: { style: BorderStyle.SINGLE, size: 4, color: BORDER_GRAY },
      right: { style: BorderStyle.SINGLE, size: 4, color: BORDER_GRAY },
      insideHorizontal: { style: BorderStyle.SINGLE, size: 4, color: BORDER_GRAY },
      insideVertical: { style: BorderStyle.SINGLE, size: 4, color: BORDER_GRAY },
    },
    rows: rows.map((cells, rIdx) => {
      const isHeader = rIdx === 0;
      const padded = [...cells];
      while (padded.length < colCount) padded.push('');
      return new TableRow({
        tableHeader: isHeader,
        cantSplit: true,
        children: padded.slice(0, colCount).map((cellText) => {
          return new TableCell({
            width: { size: colWidthPct, type: WidthType.PERCENTAGE },
            shading: isHeader
              ? { type: ShadingType.CLEAR, color: 'auto', fill: TEAL }
              : rIdx % 2 === 0
              ? { type: ShadingType.CLEAR, color: 'auto', fill: ZEBRA }
              : undefined,
            margins: { top: 80, bottom: 80, left: 100, right: 100 },
            children: [
              new Paragraph({
                spacing: { before: 20, after: 20 },
                children: parseInlineRuns(cellText, {
                  size: isHeader ? 18 : 17,
                  color: isHeader ? 'FFFFFF' : TEXT_DARK,
                  bold: isHeader,
                }),
              }),
            ],
          });
        }),
      });
    }),
  });
}

function parseMarkdownToDocxBlocks(mdContent, isFirstSection = false) {
  const blocks = [];
  const lines = mdContent.split(/\r?\n/);
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Horizontal rule -> subtle spacing divider
    if (/^---+$/.test(trimmed)) {
      i++;
      continue;
    }

    // Code block (including mermaid / ascii gantt / wbs tree)
    if (trimmed.startsWith('```')) {
      const lang = trimmed.slice(3).trim();
      const codeLines = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      i++; // closing ```
      const label =
        lang === 'mermaid'
          ? '[Diagram Skematik — Mermaid Source (dapat dirender langsung di Markdown/Mermaid Live)]'
          : '[Struktur / Jadwal Tekstual]';
      blocks.push(
        new Paragraph({
          spacing: { before: 120, after: 40 },
          children: [
            new TextRun({
              text: label,
              font: 'Calibri',
              size: 18,
              italics: true,
              color: TEAL,
              bold: true,
            }),
          ],
        })
      );
      blocks.push(
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          borders: {
            top: { style: BorderStyle.SINGLE, size: 4, color: BORDER_GRAY },
            bottom: { style: BorderStyle.SINGLE, size: 4, color: BORDER_GRAY },
            left: { style: BorderStyle.SINGLE, size: 16, color: TEAL },
            right: { style: BorderStyle.SINGLE, size: 4, color: BORDER_GRAY },
          },
          rows: [
            new TableRow({
              children: [
                new TableCell({
                  shading: { type: ShadingType.CLEAR, color: 'auto', fill: ZEBRA },
                  margins: { top: 100, bottom: 100, left: 140, right: 140 },
                  children: codeLines.map(
                    (cl) =>
                      new Paragraph({
                        spacing: { before: 10, after: 10, line: 220 },
                        children: [
                          new TextRun({
                            text: cl || ' ',
                            font: 'Consolas',
                            size: lang === 'mermaid' ? 15 : 14,
                            color: TEXT_DARK,
                          }),
                        ],
                      })
                  ),
                }),
              ],
            }),
          ],
        })
      );
      blocks.push(new Paragraph({ spacing: { after: 80 } }));
      continue;
    }

    // Table block
    if (trimmed.startsWith('|') && i + 1 < lines.length && lines[i + 1].trim().startsWith('|') && lines[i + 1].includes('---')) {
      const tblLines = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        tblLines.push(lines[i]);
        i++;
      }
      const tbl = makeTable(tblLines);
      if (tbl) {
        blocks.push(tbl);
        blocks.push(new Paragraph({ spacing: { after: 100 } }));
      }
      continue;
    }

    // Blockquote
    if (trimmed.startsWith('>')) {
      const quoteLines = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      blocks.push(
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          borders: {
            top: { style: BorderStyle.NONE },
            bottom: { style: BorderStyle.NONE },
            right: { style: BorderStyle.NONE },
            left: { style: BorderStyle.SINGLE, size: 24, color: TEAL },
          },
          rows: [
            new TableRow({
              children: [
                new TableCell({
                  shading: { type: ShadingType.CLEAR, color: 'auto', fill: TEAL_LIGHT },
                  margins: { top: 100, bottom: 100, left: 160, right: 140 },
                  children: quoteLines
                    .filter((ql) => ql.length > 0)
                    .map(
                      (ql) =>
                        new Paragraph({
                          spacing: { before: 30, after: 30 },
                          children: parseInlineRuns(ql, { size: 20, color: TEAL_DARK }),
                        })
                    ),
                }),
              ],
            }),
          ],
        })
      );
      blocks.push(new Paragraph({ spacing: { after: 100 } }));
      continue;
    }

    // Headings
    if (trimmed.startsWith('# ')) {
      if (!isFirstSection && blocks.length === 0) {
        blocks.push(new Paragraph({ children: [new PageBreak()] }));
      }
      blocks.push(
        new Paragraph({
          heading: HeadingLevel.HEADING_1,
          spacing: { before: 200, after: 120 },
          border: {
            bottom: { style: BorderStyle.SINGLE, size: 12, color: TEAL },
          },
          children: parseInlineRuns(trimmed.slice(2), { size: 30, bold: true, color: TEAL_DARK }),
        })
      );
      i++;
      continue;
    }
    if (trimmed.startsWith('## ')) {
      blocks.push(
        new Paragraph({
          heading: HeadingLevel.HEADING_2,
          spacing: { before: 200, after: 80 },
          children: parseInlineRuns(trimmed.slice(3), { size: 25, bold: true, color: TEAL }),
        })
      );
      i++;
      continue;
    }
    if (trimmed.startsWith('### ')) {
      blocks.push(
        new Paragraph({
          heading: HeadingLevel.HEADING_3,
          spacing: { before: 150, after: 60 },
          children: parseInlineRuns(trimmed.slice(4), { size: 22, bold: true, color: TEAL_DARK }),
        })
      );
      i++;
      continue;
    }

    // Display math line $$...$$
    if (trimmed.startsWith('$$') && trimmed.endsWith('$$')) {
      blocks.push(
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 80, after: 80 },
          children: [
            new TextRun({
              text: cleanMathInner(trimmed.slice(2, -2)),
              font: 'Cambria Math',
              size: 21,
              italics: true,
              color: TEAL_DARK,
            }),
          ],
        })
      );
      i++;
      continue;
    }

    // Bullet or checkbox list
    const bulletMatch = line.match(/^(\s*)[-*]\s+(\[[ xX]\]\s+)?(.*)$/);
    if (bulletMatch) {
      const indentLevel = Math.floor(bulletMatch[1].length / 2);
      const checkbox = bulletMatch[2] ? (bulletMatch[2].toLowerCase().includes('x') ? '☑ ' : '☐ ') : '• ';
      blocks.push(
        new Paragraph({
          indent: { left: 360 + indentLevel * 280, hanging: 180 },
          spacing: { before: 30, after: 40 },
          children: [
            new TextRun({ text: checkbox, font: 'Calibri', size: 21, color: TEAL, bold: true }),
            ...parseInlineRuns(bulletMatch[3]),
          ],
        })
      );
      i++;
      continue;
    }

    // Numbered list
    const numMatch = line.match(/^(\s*)(\d+\.)\s+(.*)$/);
    if (numMatch) {
      const indentLevel = Math.floor(numMatch[1].length / 2);
      blocks.push(
        new Paragraph({
          indent: { left: 360 + indentLevel * 280, hanging: 220 },
          spacing: { before: 30, after: 40 },
          children: [
            new TextRun({ text: numMatch[2] + ' ', font: 'Calibri', size: 21, color: TEAL_DARK, bold: true }),
            ...parseInlineRuns(numMatch[3]),
          ],
        })
      );
      i++;
      continue;
    }

    // Normal paragraph
    blocks.push(
      new Paragraph({
        spacing: { before: 40, after: 80, line: 260 },
        children: parseInlineRuns(trimmed),
      })
    );
    i++;
  }

  return blocks;
}

// 1. Build Combined Markdown
function buildCombinedMarkdown() {
  const tocLines = [
    '# INTEGRATED PROJECT MANAGEMENT PLAN (IPMP) — VOKASILINK INDONESIA (VARIAN G)',
    '',
    '> **Acuan Konseptual:** Jack T. Marchewka, *Information Technology Project Management*, 5th Edition; PMI *PMBOK® Guide*, 5th Edition.',
    '> **Konsistensi Artefak:** Seluruh 10 soal & 50 subsoal terintegrasi penuh dengan file jadwal ProjectLibre `VokasiLink_Schedule_ProjectLibre.pod` (serta `.xml`) dan prototipe aplikasi *offline-first* `app/`.',
    '',
    '## Daftar Isi',
    '0. [Ringkasan Eksekutif, Tabel Konsistensi & Asumsi](#dokumen-perencanaan-proyek-terintegrasi-integrated-project-management-plan)',
    '1. [Soal 1 — MOV dan Project Initiation (10%)](#soal-1--measurable-organizational-value-mov-dan-project-initiation)',
    '2. [Soal 2 — Business Case dan Analisis Alternatif (10%)](#soal-2--business-case-dan-analisis-alternatif)',
    '3. [Soal 3 — Stakeholder Management dan Governance (10%)](#soal-3--stakeholder-management-dan-tata-kelola-governance)',
    '4. [Soal 4 — Integrasi PLC, SDLC, dan LLC (15%)](#soal-4--integrasi-plc-sdlc-dan-llc)',
    '5. [Soal 5 — Scope Management dan Arsitektur Sistem (10%)](#soal-5--scope-management-dan-arsitektur-sistem)',
    '6. [Soal 6 — WBS, Jadwal, dan Anggaran (10%)](#soal-6--work-breakdown-structure-wbs-jadwal-dan-anggaran)',
    '7. [Soal 7 — Manajemen Tim Proyek dan Komunikasi (10%)](#soal-7--manajemen-tim-proyek-dan-komunikasi)',
    '8. [Soal 8 — Manajemen Risiko, Kualitas, dan Pengadaan (10%)](#soal-8--manajemen-risiko-kualitas-dan-pengadaan)',
    '9. [Soal 9 — Pengendalian Proyek (EVM) dan Perubahan (10%)](#soal-9--pengendalian-proyek-evm-dan-manajemen-perubahan-change-control)',
    '10. [Soal 10 — Penutupan Proyek dan Evaluasi Manfaat (5%)](#soal-10--penutupan-proyek-project-closure-dan-evaluasi-manfaat-benefits-realization)',
    '',
    '---',
    '',
  ];

  const parts = mdFiles.map((f) => fs.readFileSync(path.join(docsDir, f), 'utf8'));
  const combined = tocLines.join('\n') + parts.join('\n\n---\n\n');
  const outMd = path.join(docsDir, 'VokasiLink_IPMP_Lengkap.md');
  fs.writeFileSync(outMd, combined, 'utf8');
  console.log('Wrote combined markdown:', outMd);
  return parts;
}

// 2. Build Word (.docx)
async function buildDocx(parts) {
  const coverBlocks = [
    new Paragraph({ spacing: { before: 1200 } }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [
        new TextRun({
          text: 'MANAJEMEN PROYEK PERANGKAT LUNAK / TI — VARIAN G',
          font: 'Calibri',
          size: 22,
          bold: true,
          color: TEAL,
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 240, after: 120 },
      children: [
        new TextRun({
          text: 'INTEGRATED PROJECT MANAGEMENT PLAN',
          font: 'Calibri',
          size: 44,
          bold: true,
          color: TEAL_DARK,
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 360 },
      children: [
        new TextRun({
          text: 'VokasiLink Indonesia: Ekosistem Pendidikan Kejuruan Berorientasi Kebekerjaan dan Daya Dorong Ekonomi',
          font: 'Calibri',
          size: 26,
          italics: true,
          color: MUTED,
        }),
      ],
    }),
    new Table({
      width: { size: 90, type: WidthType.PERCENTAGE },
      alignment: AlignmentType.CENTER,
      borders: {
        top: { style: BorderStyle.SINGLE, size: 12, color: TEAL },
        bottom: { style: BorderStyle.SINGLE, size: 12, color: TEAL },
        left: { style: BorderStyle.SINGLE, size: 4, color: BORDER_GRAY },
        right: { style: BorderStyle.SINGLE, size: 4, color: BORDER_GRAY },
        insideHorizontal: { style: BorderStyle.SINGLE, size: 4, color: BORDER_GRAY },
        insideVertical: { style: BorderStyle.SINGLE, size: 4, color: BORDER_GRAY },
      },
      rows: [
        ['Acuan Konseptual', 'Jack T. Marchewka, IT Project Management (5th Ed.) & PMI PMBOK® Guide (5th Ed.)'],
        ['Alternatif Terpilih', 'Alternatif 3 — Kustomisasi Open Source + Modul Offline-First PWA 3T'],
        ['Batas Proyek (BAC / Durasi)', 'Rp1.500 juta (terpisah dari intervensi pendidikan) / 8 Bulan (32 Minggu) / Maks. 8 Personel Inti'],
        ['Cakupan Pilot', '6 SMK & 3 Perguruan Tinggi Vokasi (D1–D4) di Jawa Timur, Sulawesi Selatan, dan NTT'],
        ['Artefak Pendukung', 'Jadwal Native ProjectLibre (VokasiLink_Schedule_ProjectLibre.pod & .xml) & Aplikasi Offline-First (app/)'],
      ].map(
        ([k, v]) =>
          new TableRow({
            children: [
              new TableCell({
                width: { size: 35, type: WidthType.PERCENTAGE },
                shading: { type: ShadingType.CLEAR, color: 'auto', fill: TEAL_LIGHT },
                margins: { top: 80, bottom: 80, left: 120, right: 120 },
                children: [
                  new Paragraph({
                    children: [new TextRun({ text: k, font: 'Calibri', size: 20, bold: true, color: TEAL_DARK })],
                  }),
                ],
              }),
              new TableCell({
                width: { size: 65, type: WidthType.PERCENTAGE },
                margins: { top: 80, bottom: 80, left: 120, right: 120 },
                children: [
                  new Paragraph({
                    children: [new TextRun({ text: v, font: 'Calibri', size: 20, color: TEXT_DARK })],
                  }),
                ],
              }),
            ],
          })
      ),
    }),
    new Paragraph({ children: [new PageBreak()] }),
  ];

  const bodyBlocks = [];
  parts.forEach((md, idx) => {
    bodyBlocks.push(...parseMarkdownToDocxBlocks(md, idx === 0));
  });

  const doc = new Document({
    creator: 'VokasiLink Indonesia PM Team',
    title: 'Integrated Project Management Plan — VokasiLink Indonesia (Varian G)',
    description: 'Dokumen Perencanaan Proyek Terintegrasi berbasis Marchewka 5th Ed & PMBOK 5th Ed',
    sections: [
      {
        properties: {
          page: {
            margin: { top: 1134, bottom: 1134, left: 1134, right: 1134 }, // ~2cm margins
          },
        },
        headers: {
          default: new Header({
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: BORDER_GRAY } },
                children: [
                  new TextRun({
                    text: 'MANAJEMEN PROYEK TI / VARIAN G  •  VOKASILINK INDONESIA',
                    font: 'Calibri',
                    size: 16,
                    color: MUTED,
                  }),
                ],
              }),
            ],
          }),
        },
        footers: {
          default: new Footer({
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                border: { top: { style: BorderStyle.SINGLE, size: 4, color: BORDER_GRAY } },
                children: [
                  new TextRun({
                    text: 'VokasiLink Indonesia — Integrated Project Management Plan  |  Halaman ',
                    font: 'Calibri',
                    size: 16,
                    color: MUTED,
                  }),
                  new TextRun({
                    children: [PageNumber.CURRENT],
                    font: 'Calibri',
                    size: 16,
                    bold: true,
                    color: TEAL_DARK,
                  }),
                  new TextRun({
                    text: ' dari ',
                    font: 'Calibri',
                    size: 16,
                    color: MUTED,
                  }),
                  new TextRun({
                    children: [PageNumber.TOTAL_PAGES],
                    font: 'Calibri',
                    size: 16,
                    bold: true,
                    color: TEAL_DARK,
                  }),
                ],
              }),
            ],
          }),
        },
        children: [...coverBlocks, ...bodyBlocks],
      },
    ],
  });

  const buffer = await Packer.toBuffer(doc);
  const outDocx = path.join(docsDir, 'VokasiLink_IPMP_Varian_G.docx');
  fs.writeFileSync(outDocx, buffer);
  console.log(`Wrote Word document: ${outDocx} (${(buffer.length / 1024).toFixed(1)} KB)`);
}

// 3. Build ProjectLibre-compatible MS Project XML (MSPDI)
function addWorkWeeks(startDate, weeks) {
  const d = new Date(startDate.getTime());
  d.setUTCDate(d.getUTCDate() + weeks * 7);
  return d;
}

function fmtIso(date, hour = '08:00:00') {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${day}T${hour}`;
}

function endOfPrevFriday(startDate, efWeeks) {
  // efWeeks=2 from Mon -> Fri of week 2 = start + 14 - 3 = start + 11 days at 17:00
  const d = new Date(startDate.getTime());
  d.setUTCDate(d.getUTCDate() + efWeeks * 7 - 3);
  return d;
}

function xmlEsc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildProjectLibreXml() {
  const projectStart = new Date(Date.UTC(2026, 9, 5)); // Mon 5 Oct 2026
  const projectFinish = endOfPrevFriday(projectStart, 32); // Fri 14 May 2027 (32 weeks)

  // StandardRate set to 0 because WBS package budgets are modeled via FixedCost (prevents double-counting in ProjectLibre)
  const resources = [
    { uid: 1, name: 'Project Manager (PM)', initials: 'PM', rate: 0 },
    { uid: 2, name: 'Business Analyst & Vocational Specialist', initials: 'BA', rate: 0 },
    { uid: 3, name: 'Solution Architect & Tech Lead', initials: 'TL', rate: 0 },
    { uid: 4, name: 'Frontend & Offline-First PWA Engineer', initials: 'FE', rate: 0 },
    { uid: 5, name: 'Backend & Data Integration Engineer', initials: 'BE', rate: 0 },
    { uid: 6, name: 'Data Analyst & Privacy (UU PDP) Specialist', initials: 'DA', rate: 0 },
    { uid: 7, name: 'QA Engineer & UX Researcher', initials: 'QA', rate: 0 },
    { uid: 8, name: 'Field Implementation & Training Lead', initials: 'FL', rate: 0 },
    { uid: 9, name: 'Vendor Kustomisasi Open-Source (Kontrak FFP)', initials: 'VN', rate: 0 },
  ];

  // Tasks matching Soal 6 exact WBS & CPM (Stage Gate milestones at OutlineLevel 1 to prevent cross-summary cycle)
  const items = [
    { uid: 1, wbs: '1', level: 1, summary: 1, name: '1.0 Inisiasi, Tata Kelola & Desain Arsitektur', es: 0, ef: 8, cost: 215000000 },
    { uid: 2, wbs: '1.1', level: 2, name: 'A - Inisiasi, Charter, Governance & MOV Alignment', es: 0, ef: 2, durW: 2, preds: [], cost: 50000000, res: [1, 2], crit: 1 },
    { uid: 3, wbs: '1.2', level: 2, name: 'B - Analisis Kebutuhan, Pemetaan SKKNI/KKNI & Privasi UU PDP', es: 2, ef: 5, durW: 3, preds: [2], cost: 75000000, res: [2, 6], crit: 1 },
    { uid: 4, wbs: '1.3', level: 2, name: 'C - Desain Arsitektur Hybrid Offline-First, Skema Kohort & ADR', es: 5, ef: 8, durW: 3, preds: [3], cost: 90000000, res: [3, 4, 5], crit: 1 },

    { uid: 6, wbs: '2', level: 1, summary: 1, name: '2.0 Infrastruktur Open-Source & Iterasi 1: Fondasi & Katalog', es: 2, ef: 15, cost: 295000000 },
    { uid: 7, wbs: '2.1', level: 2, name: 'D - Pengadaan & Setup Platform Open-Source Inti + Server Cloud', es: 2, ef: 5, durW: 3, preds: [2], cost: 90000000, res: [1, 3, 5, 9], crit: 0 },
    { uid: 5, wbs: '2.2', level: 2, milestone: 1, name: 'M2 / STAGE GATE 1: Charter, ADR & Readiness Disetujui', es: 8, ef: 8, durW: 0, preds: [4, 7], cost: 0, res: [1], crit: 1 },
    { uid: 8, wbs: '2.3', level: 2, name: 'E - Iterasi 1: Katalog Program, Identitas Kohort & RBAC/Privasi Anak', es: 8, ef: 13, durW: 5, preds: [4, 7], cost: 175000000, res: [3, 4, 5, 9], crit: 1 },
    { uid: 9, wbs: '2.4', level: 2, name: 'F - Uji Eksperimen LLC-1 (Pemahaman Calon Siswa & Validasi Program)', es: 13, ef: 15, durW: 2, preds: [8], cost: 30000000, res: [2, 7], crit: 0 },

    { uid: 10, wbs: '3', level: 1, summary: 1, name: '3.0 Iterasi 2: Offline-First Tracer PWA, Sync 3T & Portal Mitra', es: 13, ef: 22, cost: 425000000 },
    { uid: 11, wbs: '3.1', level: 2, name: 'G - Modul Tracer Study Offline-First PWA, Outbox & Sync API/CSV', es: 13, ef: 19, durW: 6, preds: [8], cost: 210000000, res: [4, 5, 9], crit: 1 },
    { uid: 12, wbs: '3.2', level: 2, name: 'H - Portal Mitra Industri/UMKM (60 dtk) & Adapter Batch Administratif', es: 13, ef: 18, durW: 5, preds: [8], cost: 125000000, res: [5, 8, 9], crit: 0 },
    { uid: 13, wbs: '3.3', level: 2, milestone: 1, name: 'M3 / STAGE GATE 2: Tinjauan EVM Bulan 4 & Pilot Check (Soal 9)', es: 16, ef: 16, durW: 0, preds: [9], cost: 0, res: [1], crit: 0 },
    { uid: 14, wbs: '3.4', level: 2, name: 'I - Uji Lapangan & LLC-2 (Simulasi Offline 3T NTT/Sulsel & Sync)', es: 19, ef: 22, durW: 3, preds: [9, 11, 12], cost: 90000000, res: [7, 8], crit: 0 },

    { uid: 15, wbs: '4', level: 1, summary: 1, name: '4.0 Iterasi 3: Analitik Kebijakan, Usaha Baru & Jaminan Kualitas', es: 19, ef: 27, cost: 250000000 },
    { uid: 16, wbs: '4.1', level: 2, name: 'J - Dashboard Kesenjangan SKKNI, Pelacakan Usaha & Simulator Insentif', es: 19, ef: 24, durW: 5, preds: [11, 12], cost: 175000000, res: [5, 6, 9], crit: 1 },
    { uid: 17, wbs: '4.2', level: 2, milestone: 1, name: 'M4 / STAGE GATE 3: Sync >=98% & Katalog Siap Seleksi Kampus', es: 24, ef: 24, durW: 0, preds: [14, 16], cost: 0, res: [1], crit: 1 },
    { uid: 18, wbs: '4.3', level: 2, name: 'K - Pengujian Terpadu (UAT 9 Institusi, Pentest UU PDP & Exit Drill)', es: 24, ef: 27, durW: 3, preds: [14, 16], cost: 75000000, res: [3, 6, 7], crit: 1 },

    { uid: 19, wbs: '5', level: 1, summary: 1, name: '5.0 Peluncuran Pilot Pra-PPDB, Transfer Pengetahuan & Penutupan', es: 27, ef: 32, cost: 165000000 },
    { uid: 20, wbs: '5.1', level: 2, name: 'L - Pelatihan Operator, Provisioning HP 6 SMK+3 Kampus & Go-Live Pilot', es: 27, ef: 30, durW: 3, preds: [18], cost: 120000000, res: [2, 8], crit: 1 },
    { uid: 21, wbs: '5.2', level: 2, milestone: 1, name: 'M5 / STAGE GATE 4: Go-Live Pilot Siap Puncak PPDB SMK', es: 30, ef: 30, durW: 0, preds: [20], cost: 0, res: [1], crit: 1 },
    { uid: 22, wbs: '5.3', level: 2, name: 'M - Serah Terima Operasional, Knowledge Transfer & Closure Report', es: 30, ef: 32, durW: 2, preds: [20], cost: 45000000, res: [1, 3, 8], crit: 1 },

    { uid: 23, wbs: '6', level: 1, summary: 0, name: '6.0 Contingency Reserve Terkelola (10% BAC - Risiko Aktif Bl. 2-8)', es: 4, ef: 32, durW: 28, preds: [2], cost: 150000000, res: [1], crit: 0 },
  ];

  const tasksXml = [
    `    <Task>
      <UID>0</UID>
      <ID>0</ID>
      <Name>Proyek Platform VokasiLink Indonesia (Pilot 6 SMK &amp; 3 Kampus)</Name>
      <Type>1</Type>
      <IsNull>0</IsNull>
      <WBS>0</WBS>
      <OutlineNumber>0</OutlineNumber>
      <OutlineLevel>0</OutlineLevel>
      <Start>${fmtIso(projectStart, '08:00:00')}</Start>
      <Finish>${fmtIso(projectFinish, '17:00:00')}</Finish>
      <Duration>PT1280H0M0S</Duration>
      <DurationFormat>7</DurationFormat>
      <RemainingDuration>PT1280H0M0S</RemainingDuration>
      <Summary>1</Summary>
      <Critical>1</Critical>
      <Cost>150000000000</Cost>
    </Task>`,
  ];

  const assignmentsXml = [];
  let assignUid = 1;

  items.forEach((t, idx) => {
    const id = idx + 1;
    const startDt = addWorkWeeks(projectStart, t.es);
    const finishDt = t.milestone ? startDt : endOfPrevFriday(projectStart, t.ef);
    const hours = (t.durW ?? t.ef - t.es) * 40;
    const resCount = !t.summary && t.res ? t.res.length : 0;
    const totalWorkHours = resCount > 0 ? hours * resCount : hours;
    // MSPDI currency values in ProjectLibre 1.9.8 (MPXJ) are stored in hundredths (x100)
    const mspdiCost = t.summary ? 0 : t.cost * 100;
    const predsXml = (t.preds || [])
      .map(
        (pUid) => `      <PredecessorLink>
        <PredecessorUID>${pUid}</PredecessorUID>
        <Type>1</Type>
      </PredecessorLink>`
      )
      .join('\n');

    tasksXml.push(`    <Task>
      <UID>${t.uid}</UID>
      <ID>${id}</ID>
      <Name>${xmlEsc(t.name)}</Name>
      <Type>1</Type>
      <IsNull>0</IsNull>
      <WBS>${t.wbs}</WBS>
      <OutlineNumber>${t.wbs}</OutlineNumber>
      <OutlineLevel>${t.level}</OutlineLevel>
      <Start>${fmtIso(startDt, '08:00:00')}</Start>
      <Finish>${fmtIso(finishDt, t.milestone ? '08:00:00' : '17:00:00')}</Finish>
      <Duration>PT${hours}H0M0S</Duration>
      <DurationFormat>7</DurationFormat>
      <RemainingDuration>PT${hours}H0M0S</RemainingDuration>
      <Work>PT${totalWorkHours}H0M0S</Work>
      <RemainingWork>PT${totalWorkHours}H0M0S</RemainingWork>
      <EffortDriven>0</EffortDriven>
      <Milestone>${t.milestone ? 1 : 0}</Milestone>
      <Summary>${t.summary ? 1 : 0}</Summary>
      <Critical>${t.crit ? 1 : 0}</Critical>
      <PercentComplete>0</PercentComplete>
      <ConstraintType>0</ConstraintType>
      <CalendarUID>1</CalendarUID>
      <FixedCostAccrual>3</FixedCostAccrual>
      <FixedCost>${mspdiCost}</FixedCost>
      <Cost>${t.cost * 100}</Cost>
${predsXml}
    </Task>`);

    if (!t.summary && t.res && t.res.length) {
      t.res.forEach((rUid) => {
        assignmentsXml.push(`    <Assignment>
      <UID>${assignUid++}</UID>
      <TaskUID>${t.uid}</TaskUID>
      <ResourceUID>${rUid}</ResourceUID>
      <Start>${fmtIso(startDt, '08:00:00')}</Start>
      <Finish>${fmtIso(finishDt, t.milestone ? '08:00:00' : '17:00:00')}</Finish>
      <Units>1</Units>
      <Work>PT${hours}H0M0S</Work>
      <RemainingWork>PT${hours}H0M0S</RemainingWork>
    </Assignment>`);
      });
    }
  });

  const resourcesXml = resources
    .map(
      (r) => `    <Resource>
      <UID>${r.uid}</UID>
      <ID>${r.uid}</ID>
      <Name>${xmlEsc(r.name)}</Name>
      <Type>1</Type>
      <Initials>${r.initials}</Initials>
      <MaxUnits>1.0</MaxUnits>
      <StandardRate>${r.rate}</StandardRate>
      <StandardRateFormat>2</StandardRateFormat>
    </Resource>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Project xmlns="http://schemas.microsoft.com/project">
  <Name>VokasiLink_Indonesia_Varian_G</Name>
  <Title>Proyek Platform VokasiLink Indonesia (Pilot 6 SMK &amp; 3 Kampus — 8 Bulan / Rp1,5 Miliar)</Title>
  <Author>Project Manager VokasiLink Indonesia</Author>
  <ScheduleFromStart>1</ScheduleFromStart>
  <StartDate>${fmtIso(projectStart, '08:00:00')}</StartDate>
  <FinishDate>${fmtIso(projectFinish, '17:00:00')}</FinishDate>
  <CurrencyCode>IDR</CurrencyCode>
  <CurrencySymbol>Rp</CurrencySymbol>
  <MinutesPerDay>480</MinutesPerDay>
  <MinutesPerWeek>2400</MinutesPerWeek>
  <DaysPerMonth>20</DaysPerMonth>
  <CalendarUID>1</CalendarUID>
  <Calendars>
    <Calendar>
      <UID>1</UID>
      <Name>Standard</Name>
      <IsBaseCalendar>1</IsBaseCalendar>
      <WeekDays>
        <WeekDay><DayType>1</DayType><DayWorking>0</DayWorking></WeekDay>
        <WeekDay><DayType>2</DayType><DayWorking>1</DayWorking><WorkingTimes><WorkingTime><FromTime>08:00:00</FromTime><ToTime>12:00:00</ToTime></WorkingTime><WorkingTime><FromTime>13:00:00</FromTime><ToTime>17:00:00</ToTime></WorkingTime></WorkingTimes></WeekDay>
        <WeekDay><DayType>3</DayType><DayWorking>1</DayWorking><WorkingTimes><WorkingTime><FromTime>08:00:00</FromTime><ToTime>12:00:00</ToTime></WorkingTime><WorkingTime><FromTime>13:00:00</FromTime><ToTime>17:00:00</ToTime></WorkingTime></WorkingTimes></WeekDay>
        <WeekDay><DayType>4</DayType><DayWorking>1</DayWorking><WorkingTimes><WorkingTime><FromTime>08:00:00</FromTime><ToTime>12:00:00</ToTime></WorkingTime><WorkingTime><FromTime>13:00:00</FromTime><ToTime>17:00:00</ToTime></WorkingTime></WorkingTimes></WeekDay>
        <WeekDay><DayType>5</DayType><DayWorking>1</DayWorking><WorkingTimes><WorkingTime><FromTime>08:00:00</FromTime><ToTime>12:00:00</ToTime></WorkingTime><WorkingTime><FromTime>13:00:00</FromTime><ToTime>17:00:00</ToTime></WorkingTime></WorkingTimes></WeekDay>
        <WeekDay><DayType>6</DayType><DayWorking>1</DayWorking><WorkingTimes><WorkingTime><FromTime>08:00:00</FromTime><ToTime>12:00:00</ToTime></WorkingTime><WorkingTime><FromTime>13:00:00</FromTime><ToTime>17:00:00</ToTime></WorkingTime></WorkingTimes></WeekDay>
        <WeekDay><DayType>7</DayType><DayWorking>0</DayWorking></WeekDay>
      </WeekDays>
    </Calendar>
  </Calendars>
  <Tasks>
${tasksXml.join('\n')}
  </Tasks>
  <Resources>
${resourcesXml}
  </Resources>
  <Assignments>
${assignmentsXml.join('\n')}
  </Assignments>
</Project>
`;

  const outXml = path.join(docsDir, 'VokasiLink_Schedule_ProjectLibre.xml');
  fs.writeFileSync(outXml, xml, 'utf8');
  console.log('Wrote ProjectLibre XML:', outXml);
}

// 2b. Build DPPL / Software Design Document (.docx) — IEEE 1016
async function buildDpplDocx() {
  const dpplPath = path.join(docsDir, 'DPPL_SDD_VokasiLink.md');
  if (!fs.existsSync(dpplPath)) {
    console.warn('DPPL_SDD_VokasiLink.md not found, skipping DPPL docx.');
    return;
  }
  const dpplMd = fs.readFileSync(dpplPath, 'utf8');

  const coverMeta = [
    ['Kode Dokumen', 'VLK-DPPL-SDD-2026-VG (Versi 1.0 — Final Design Baseline)'],
    ['Standar Acuan', 'IEEE Std 1016-2009 (SDD) & IPMP Marchewka (5th Ed.)'],
    ['Dokumen Induk', 'VokasiLink_IPMP_Varian_G.docx (Soal 5 — Scope & Arsitektur)'],
    ['Cakupan Teknis', 'Arsitektur 4 Lapis, ERD 7 Tabel SQL + 6 Store IndexedDB, 20 Endpoint REST API, Sequence Diagram, RBAC & Design Traceability'],
    ['Implementasi Referensi', 'Prototipe Offline-First PWA (React/Dexie.js) & Node.js/Express/SQLite (app/)'],
    ['Kepatuhan Regulasi', 'UU No. 27/2022 (UU PDP & Data Anak <18 th), SKKNI/KKNI, KBJI'],
  ];

  const coverBlocks = [
    new Paragraph({ spacing: { before: 1200 } }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [
        new TextRun({
          text: 'DESKRIPSI PERANCANGAN PERANGKAT LUNAK (DPPL)',
          font: 'Calibri',
          size: 22,
          bold: true,
          color: TEAL,
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 220, after: 140 },
      children: [
        new TextRun({
          text: 'SOFTWARE DESIGN DOCUMENT (SDD)',
          font: 'Calibri',
          size: 46,
          bold: true,
          color: TEAL_DARK,
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 360 },
      children: [
        new TextRun({
          text: 'Platform Ekosistem Pendidikan Vokasi — VokasiLink Indonesia (Varian G)',
          font: 'Calibri',
          size: 28,
          italics: true,
          color: MUTED,
        }),
      ],
    }),
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      borders: {
        top: { style: BorderStyle.SINGLE, size: 8, color: TEAL },
        bottom: { style: BorderStyle.SINGLE, size: 8, color: TEAL },
        left: { style: BorderStyle.SINGLE, size: 4, color: BORDER_GRAY },
        right: { style: BorderStyle.SINGLE, size: 4, color: BORDER_GRAY },
        insideHorizontal: { style: BorderStyle.SINGLE, size: 4, color: BORDER_GRAY },
        insideVertical: { style: BorderStyle.SINGLE, size: 4, color: BORDER_GRAY },
      },
      rows: coverMeta.map(
        ([k, v]) =>
          new TableRow({
            children: [
              new TableCell({
                width: { size: 32, type: WidthType.PERCENTAGE },
                shading: { type: ShadingType.CLEAR, color: 'auto', fill: TEAL_LIGHT },
                margins: { top: 80, bottom: 80, left: 120, right: 120 },
                children: [
                  new Paragraph({
                    children: [new TextRun({ text: k, font: 'Calibri', size: 20, bold: true, color: TEAL_DARK })],
                  }),
                ],
              }),
              new TableCell({
                width: { size: 68, type: WidthType.PERCENTAGE },
                margins: { top: 80, bottom: 80, left: 120, right: 120 },
                children: [
                  new Paragraph({
                    children: [new TextRun({ text: v, font: 'Calibri', size: 20, color: TEXT_DARK })],
                  }),
                ],
              }),
            ],
          })
      ),
    }),
    new Paragraph({ children: [new PageBreak()] }),
  ];

  const bodyBlocks = parseMarkdownToDocxBlocks(dpplMd, true);

  const doc = new Document({
    creator: 'VokasiLink Indonesia Architecture & Engineering Team',
    title: 'DPPL / Software Design Document — VokasiLink Indonesia (Varian G)',
    description: 'Deskripsi Perancangan Perangkat Lunak (IEEE 1016) sinkron dengan IPMP Marchewka & prototipe app/',
    sections: [
      {
        properties: {
          page: {
            margin: { top: 1134, bottom: 1134, left: 1134, right: 1134 },
          },
        },
        headers: {
          default: new Header({
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: BORDER_GRAY } },
                children: [
                  new TextRun({
                    text: 'DPPL / SOFTWARE DESIGN DOCUMENT (IEEE 1016)  •  VOKASILINK INDONESIA',
                    font: 'Calibri',
                    size: 16,
                    color: MUTED,
                  }),
                ],
              }),
            ],
          }),
        },
        footers: {
          default: new Footer({
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                border: { top: { style: BorderStyle.SINGLE, size: 4, color: BORDER_GRAY } },
                children: [
                  new TextRun({
                    text: 'VokasiLink Indonesia — DPPL / Software Design Document  |  Halaman ',
                    font: 'Calibri',
                    size: 16,
                    color: MUTED,
                  }),
                  new TextRun({
                    children: [PageNumber.CURRENT],
                    font: 'Calibri',
                    size: 16,
                    bold: true,
                    color: TEAL_DARK,
                  }),
                  new TextRun({
                    text: ' dari ',
                    font: 'Calibri',
                    size: 16,
                    color: MUTED,
                  }),
                  new TextRun({
                    children: [PageNumber.TOTAL_PAGES],
                    font: 'Calibri',
                    size: 16,
                    bold: true,
                    color: TEAL_DARK,
                  }),
                ],
              }),
            ],
          }),
        },
        children: [...coverBlocks, ...bodyBlocks],
      },
    ],
  });

  const buffer = await Packer.toBuffer(doc);
  const outDocx = path.join(docsDir, 'VokasiLink_DPPL_SDD_Varian_G.docx');
  fs.writeFileSync(outDocx, buffer);
  console.log('Wrote DPPL/SDD Word document:', outDocx, `(${Math.round(buffer.length / 1024)} KB)`);
}

const parts = buildCombinedMarkdown();
await buildDocx(parts);
await buildDpplDocx();
buildProjectLibreXml();
