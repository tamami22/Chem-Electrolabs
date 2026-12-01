import { salts, standardPotentials } from '../../data/index.ts';

const electrodes = standardPotentials
  .filter((electrode) => electrode.isVoltaElectrode)
  .sort((a, b) => a.standardPotential - b.standardPotential);

const voltaSaltByMetalId = new Map<string, string>();
salts.forEach((salt) => {
  if (salt.relatedMetalId && salt.category.includes('volta')) {
    voltaSaltByMetalId.set(salt.relatedMetalId, salt.formula);
  }
});

function getSaltFormula(metalId: string): string {
  const formula = voltaSaltByMetalId.get(metalId);
  if (!formula) {
    throw new Error(`Larutan elektrolit untuk elektrode ${metalId} tidak ditemukan.`);
  }
  return formula;
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };
    return entities[char];
  });
}

function formatChemicalFormula(formula: string): string {
  const subscriptDigits: Record<string, string> = {
    '0': '₀',
    '1': '₁',
    '2': '₂',
    '3': '₃',
    '4': '₄',
    '5': '₅',
    '6': '₆',
    '7': '₇',
    '8': '₈',
    '9': '₉',
  };
  return escapeHtml(formula).replace(/_(\d+)/g, (_, digits: string) =>
    [...digits].map((digit) => subscriptDigits[digit]).join('')
  );
}

function formatVoltage(value: number): string {
  const sign = value > 0 ? '+' : '';
  return `${sign}${value.toFixed(2).replace('.', ',')} V`;
}

export interface VoltaLkpdPair {
  anode: (typeof electrodes)[number];
  cathode: (typeof electrodes)[number];
  eCell: number;
}

export const VOLTA_LKPD_PAIRS: VoltaLkpdPair[] = electrodes.flatMap((anode, index) =>
  electrodes.slice(index + 1).map((cathode) => ({
    anode,
    cathode,
    eCell: Number((cathode.standardPotential - anode.standardPotential).toFixed(2)),
  }))
);

const pairRows = VOLTA_LKPD_PAIRS.map(({ anode, cathode, eCell }, index) => `
  <tr>
    <td>${index + 1}</td>
    <td>${escapeHtml(anode.symbol)}(s) | ${formatChemicalFormula(getSaltFormula(anode.id))} || ${formatChemicalFormula(getSaltFormula(cathode.id))} | ${escapeHtml(cathode.symbol)}(s)</td>
    <td>${escapeHtml(anode.name)} (${escapeHtml(anode.symbol)})</td>
    <td>${escapeHtml(cathode.name)} (${escapeHtml(cathode.symbol)})</td>
    <td>${formatVoltage(eCell)}</td>
    <td class="student-space"></td>
  </tr>`).join('');

const discussionQuestions = [
  [
    'Pada pasangan Mg–Zn, elektrode mana yang menjadi anode dan katode? Jelaskan dengan membandingkan E° reduksi.',
    'Mg memiliki E° lebih negatif, sehingga lebih mudah teroksidasi menjadi Mg²⁺ di anode; Zn²⁺ direduksi di katode.',
  ],
  [
    'Pada sel Zn–Cu, ke arah mana elektron mengalir melalui kawat luar? Tuliskan reaksi pada kedua elektrode.',
    'Elektron mengalir dari Zn (anode) ke Cu (katode). Zn → Zn²⁺ + 2e⁻; Cu²⁺ + 2e⁻ → Cu.',
  ],
  [
    'Apa fungsi jembatan garam, dan bagaimana arah perpindahan ionnya untuk sel Zn–Cu?',
    'Jembatan garam menjaga kenetralan muatan. K⁺ bergerak ke kompartemen katode dan anion bergerak ke kompartemen anode.',
  ],
  [
    'Mengapa pasangan elektrode yang sama, misalnya Zn–Zn, menghasilkan E°sel = 0,00 V?',
    'Kedua setengah sel memiliki potensial yang sama sehingga tidak ada beda potensial bersih dan tidak ada reaksi spontan yang menghasilkan arus.',
  ],
  [
    'Bandingkan nilai E°sel pasangan Mg–Ag, Zn–Cu, dan Cu–Ag. Apa hubungan selisih potensial dengan tegangan sel?',
    'E°sel = E°katode − E°anode. Selisih potensial reduksi yang lebih besar menghasilkan E°sel yang lebih besar pada kondisi standar.',
  ],
  [
    'Apa perubahan yang dapat diamati pada elektrode dan larutan saat Zn–Cu bekerja sebagai sel volta?',
    'Zn sebagai anode larut dan massanya berkurang; Cu mengendap pada katode dan larutan Cu²⁺ dapat memudar.',
  ],
  [
    'Mengapa jembatan garam KNO₃ lebih sesuai daripada KCl jika salah satu setengah sel mengandung Ag⁺?',
    'Cl⁻ dari KCl dapat membentuk endapan AgCl dengan Ag⁺; NO₃⁻ tidak membentuk endapan tersebut.',
  ],
  [
    'Sebutkan satu sumber perbedaan antara E° hasil teori dan tegangan yang ditampilkan simulasi atau diukur.',
    'Konsentrasi ion, suhu, kondisi permukaan elektrode, hambatan internal, dan ketelitian alat dapat menyebabkan perbedaan.',
  ],
];

export function buildVoltaLkpdHtml(): string {
  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="ProgId" content="Word.Document">
  <title>LKPD Praktikum Virtual Sel Volta</title>
  <style>
    @page { size: A4 landscape; margin: 12mm; }
    body { font-family: Arial, sans-serif; color: #172033; line-height: 1.45; font-size: 10pt; }
    h1, h2 { color: #0369a1; }
    h1 { font-size: 21pt; margin-bottom: 4px; }
    h2 { font-size: 15pt; margin: 22px 0 8px; }
    p { margin: 6px 0; }
    table { width: 100%; border-collapse: collapse; margin: 10px 0 16px; }
    th, td { border: 1px solid #94a3b8; padding: 6px; text-align: left; vertical-align: top; }
    th { background: #e0f2fe; }
    .meta { margin: 14px 0; }
    .student-space { min-width: 130px; height: 28px; }
    .teacher-key { color: #334155; }
    .question { margin: 12px 0; page-break-inside: avoid; }
    .answer-line { height: 30px; border-bottom: 1px solid #cbd5e1; }
    .note { background: #fff7ed; border-left: 4px solid #f59e0b; padding: 8px 10px; }
    thead { display: table-header-group; }
    tr { page-break-inside: avoid; }
    @media print { body { font-size: 9pt; } h2 { page-break-after: avoid; } }
  </style>
</head>
<body>
  <h1>LKPD Praktikum Virtual: Sel Volta</h1>
  <p><strong>Mata Pelajaran:</strong> Kimia Kelas XII SMA &nbsp; <strong>Tujuan:</strong> TP2 &amp; TP3</p>
  <p class="meta"><strong>Nama:</strong> ____________________ &nbsp; <strong>Kelas:</strong> __________ &nbsp; <strong>Tanggal:</strong> __________</p>
  <p><strong>Tujuan kegiatan:</strong> mengamati sel volta pada tiga level representasi, membandingkan seluruh pasangan logam yang tersedia pada simulasi, dan menghubungkan E°sel dengan arah reaksi.</p>
  <p><strong>Petunjuk:</strong> gunakan simulasi virtual, pilih larutan garam yang sesuai dengan elektrode, catat hasil, lalu bandingkan dengan kunci guru.</p>

  <h2>A. Pengamatan Tiga Representasi: Sel Daniell Zn–Cu</h2>
  <table>
    <thead><tr><th>Level</th><th>Hasil pengamatan siswa</th><th>Panduan kunci guru</th></tr></thead>
    <tbody>
      <tr><td>1. Makroskopik</td><td class="student-space"></td><td class="teacher-key">Voltmeter sekitar +1,10 V dan arus mengalir. Zn sebagai anode menyusut; Cu mengendap pada katode. Warna biru larutan CuSO₄ dapat memudar.</td></tr>
      <tr><td>2. Submikroskopik</td><td class="student-space"></td><td class="teacher-key">Zn teroksidasi melepas elektron yang mengalir melalui kawat menuju katode Cu. K⁺ bergerak ke kompartemen katode dan Cl⁻ ke kompartemen anode pada jembatan KCl.</td></tr>
      <tr><td>3. Simbolik</td><td class="student-space"></td><td class="teacher-key">Anode: Zn(s) → Zn²⁺(aq) + 2e⁻. Katode: Cu²⁺(aq) + 2e⁻ → Cu(s). Notasi: Zn(s) | Zn²⁺(aq) || Cu²⁺(aq) | Cu(s); E°sel = +1,10 V.</td></tr>
    </tbody>
  </table>

  <h2>B. Eksperimen Variasi Pasangan Logam</h2>
  <p>Simulasikan 28 pasangan berbeda dari delapan elektrode yang tersedia (Mg, Zn, Fe, Ni, Sn, Pb, Cu, Ag). Untuk setiap pasangan, tuliskan hasil tegangan atau pengamatan simulasi. Pasangan logam dengan E° reduksi lebih rendah menjadi anode; yang lebih tinggi menjadi katode.</p>
  <table>
    <thead><tr><th>No.</th><th>Pasangan elektrode dan larutan</th><th>Anode (kunci)</th><th>Katode (kunci)</th><th>E°sel (kunci)</th><th>Hasil simulasi siswa</th></tr></thead>
    <tbody>
      ${pairRows}
      <tr><td>Kontrol</td><td>Zn(s) | ZnSO₄ || ZnSO₄ | Zn(s)</td><td colspan="2">Tidak ada pasangan anode–katode bersih</td><td>0,00 V</td><td class="student-space"></td></tr>
    </tbody>
  </table>
  <p class="note"><strong>Catatan keselamatan:</strong> kegiatan ini menggunakan simulasi virtual. Larutan Pb(NO₃)₂ dan AgNO₃ pada pilihan elektrode memerlukan penanganan khusus dan tidak boleh disiapkan atau digunakan tanpa pengawasan serta prosedur laboratorium yang sesuai.</p>

  <h2>C. Pertanyaan Pembahasan</h2>
  ${discussionQuestions.map(([question, key], index) => `
    <div class="question">
      <p><strong>${index + 1}. ${escapeHtml(question)}</strong></p>
      <p class="teacher-key"><strong>Panduan guru:</strong> ${escapeHtml(key)}</p>
      <div class="answer-line"></div>
    </div>`).join('')}

  <h2>D. Kesimpulan</h2>
  <p>Bagaimana hubungan potensial reduksi standar, posisi anode–katode, dan spontanitas sel volta?</p>
  <div class="answer-line"></div><div class="answer-line"></div>
</body>
</html>`;
}
