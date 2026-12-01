import type { TripleRepLevel } from '../../content/types.ts';
import VoltaStepVisuals from './VoltaStepVisuals.tsx';

export interface StepTripleVisualsProps {
  moduleId?: string;
  stepNumber?: number;
  level: TripleRepLevel;
}

export default function StepTripleVisuals({
  moduleId,
  stepNumber = 1,
  level,
}: StepTripleVisualsProps) {
  if (!moduleId) return null;

  // =========================================================================
  // MODUL 1: REAKSI REDOKS (2 Langkah x 3 Level = 6 Visual Unik)
  // =========================================================================
  if (moduleId === 'modul-1') {
    if (stepNumber === 1 && level === 'makroskopik') {
      return (
        <div className="bg-amber-50/60 border border-amber-200 rounded-2xl p-3 sm:p-4">
          <svg viewBox="0 0 560 205" className="w-full h-auto" role="img" aria-label="Ilustrasi makroskopik reaksi seng dalam larutan CuSO4 biru memudar dengan endapan tembaga cokelat kemerahan">
            <text x="145" y="22" textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="800">Awal Reaksi (t = 0)</text>
            <rect x="65" y="45" width="160" height="110" rx="8" fill="#38bdf8" opacity="0.55" />
            <path d="M 65 35 L 65 150 Q 65 156 71 156 L 219 156 Q 225 156 225 150 L 225 35" fill="none" stroke="#475569" strokeWidth="2.5" />
            <rect x="132" y="28" width="26" height="100" rx="3" fill="#94a3b8" stroke="#334155" strokeWidth="2" />
            <text x="145" y="75" textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="900">Zn</text>
            <text x="145" y="178" textAnchor="middle" fill="#0369a1" fontSize="10" fontWeight="700">Larutan CuSO₄ Biru Terang</text>

            <text x="280" y="98" textAnchor="middle" fill="#b45309" fontSize="22" fontWeight="900">→</text>
            <text x="280" y="116" textAnchor="middle" fill="#475569" fontSize="9.5" fontWeight="700">Spontan</text>

            <text x="415" y="22" textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="800">Setelah Bereaksi</text>
            <rect x="335" y="45" width="160" height="110" rx="8" fill="#e2e8f0" opacity="0.55" />
            <path d="M 335 35 L 335 150 Q 335 156 341 156 L 489 156 Q 495 156 495 150 L 495 35" fill="none" stroke="#475569" strokeWidth="2.5" />
            <rect x="405" y="28" width="20" height="98" rx="3" fill="#94a3b8" stroke="#334155" strokeWidth="2" />
            <path d="M 402 96 L 428 96 L 428 128 L 402 128 Z" fill="#b45309" opacity="0.9" />
            <ellipse cx="415" cy="148" rx="45" ry="6" fill="#9a3412" />
            <text x="415" y="178" textAnchor="middle" fill="#b45309" fontSize="10" fontWeight="700">Endapan Cu &amp; ZnSO₄ Jernih</text>
          </svg>
        </div>
      );
    }
    if (stepNumber === 1 && level === 'submikroskopik') {
      return (
        <div className="bg-sky-50/60 border border-sky-200 rounded-2xl p-3 sm:p-4 space-y-2">
          <svg viewBox="0 0 560 175" className="w-full h-auto" role="img" aria-label="Model partikel atom Zn melepas dua elektron langsung ke ion Cu2+ di permukaan lempeng">
            <rect x="40" y="22" width="140" height="135" rx="10" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
            <text x="110" y="44" textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="800">Kisi Seng (Zn)</text>
            <circle cx="110" cy="96" r="22" fill="#94a3b8" stroke="#334155" strokeWidth="2" />
            <text x="110" y="101" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="900">Zn</text>

            <path d="M 135 82 Q 230 42 330 82" fill="none" stroke="#d97706" strokeWidth="3" strokeDasharray="5,4" />
            <circle cx="232" cy="60" r="11" fill="#f59e0b" />
            <text x="232" y="64" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="900">2e⁻</text>
            <text x="232" y="40" textAnchor="middle" fill="#b45309" fontSize="10" fontWeight="800">Transfer Langsung</text>

            <rect x="290" y="22" width="230" height="135" rx="10" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="2" />
            <text x="405" y="44" textAnchor="middle" fill="#0369a1" fontSize="11" fontWeight="800">Antarmuka Larutan CuSO₄</text>
            <circle cx="350" cy="96" r="20" fill="#38bdf8" stroke="#0284c7" strokeWidth="2" />
            <text x="350" y="100" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="900">Cu²⁺</text>
            <text x="402" y="100" textAnchor="middle" fill="#0f172a" fontSize="18" fontWeight="900">→</text>
            <circle cx="458" cy="96" r="22" fill="#b45309" stroke="#78350f" strokeWidth="2" />
            <text x="458" y="101" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="900">Cu(s)</text>
          </svg>
          <p className="text-center text-xs font-bold text-slate-700">
            Atom Zn melepas 2e⁻ larut sebagai Zn²⁺(aq) • Ion Cu²⁺ menangkap 2e⁻ mengendap menjadi atom Cu(s)
          </p>
        </div>
      );
    }
    if (stepNumber === 1 && level === 'simbolik') {
      return (
        <div
          role="img"
          aria-label="Skema perubahan bilangan oksidasi Zn dari 0 menjadi +2 dan Cu dari +2 menjadi 0"
          className="bg-indigo-50/60 border border-indigo-200 rounded-2xl p-4 space-y-3"
        >
          <p className="text-center text-xs font-extrabold text-indigo-950">
            Pelacakan Perubahan Bilangan Oksidasi (Biloks) Reaksi Zn + Cu²⁺
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-center">
            <div className="p-3.5 bg-white border-2 border-red-400 rounded-xl space-y-1">
              <span className="text-[11px] font-extrabold text-red-700 uppercase block">Oksidasi (Biloks Naik)</span>
              <div className="text-base font-extrabold text-slate-900 font-mono">Zn (0) &rarr; Zn²⁺ (+2)</div>
              <span className="text-xs text-slate-500 block">Melepas 2e⁻ &bull; Bertindak sebagai Reduktor</span>
            </div>
            <div className="p-3.5 bg-white border-2 border-sky-500 rounded-xl space-y-1">
              <span className="text-[11px] font-extrabold text-sky-700 uppercase block">Reduksi (Biloks Turun)</span>
              <div className="text-base font-extrabold text-slate-900 font-mono">Cu²⁺ (+2) &rarr; Cu (0)</div>
              <span className="text-xs text-slate-500 block">Menangkap 2e⁻ &bull; Bertindak sebagai Oksidator</span>
            </div>
          </div>
        </div>
      );
    }
    if (stepNumber === 2 && level === 'makroskopik') {
      return (
        <div
          role="img"
          aria-label="Perbandingan gejala makroskopik oksidasi logam menyusut vs reduksi membentuk endapan atau gas"
          className="bg-amber-50/60 border border-amber-200 rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-center"
        >
          <div className="p-4 bg-white border-2 border-amber-400 rounded-xl space-y-1">
            <span className="text-xs font-extrabold text-amber-800 block">Ciri Makroskopik Oksidasi</span>
            <p className="text-sm font-bold text-slate-900">Massa logam aktif menyusut</p>
            <p className="text-xs text-slate-600">Atom logam larut membentuk kation di dalam air</p>
          </div>
          <div className="p-4 bg-white border-2 border-emerald-500 rounded-xl space-y-1">
            <span className="text-xs font-extrabold text-emerald-800 block">Ciri Makroskopik Reduksi</span>
            <p className="text-sm font-bold text-slate-900">Terbentuk endapan atau gas H₂</p>
            <p className="text-xs text-slate-600">Kation mengendap menambah massa permukaan</p>
          </div>
        </div>
      );
    }
    if (stepNumber === 2 && level === 'submikroskopik') {
      return (
        <div
          role="img"
          aria-label="Skema donor elektron reduktor dan akseptor elektron oksidator terjadi bersamaan"
          className="bg-sky-50/60 border border-sky-200 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-center"
        >
          <div className="flex-1 w-full p-3.5 bg-red-50 border-2 border-red-400 rounded-xl space-y-1">
            <span className="text-xs font-extrabold text-red-800 block">REDUKTOR</span>
            <span className="text-xs font-bold text-red-900 block">Pendonor Elektron</span>
            <span className="text-[11px] text-slate-600 block">Mengalami Oksidasi</span>
          </div>
          <div className="flex flex-col items-center px-2 shrink-0">
            <span className="text-[11px] font-extrabold text-amber-700">Berlangsung Serentak</span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-500 text-white text-xs font-extrabold mt-1">
              e⁻ &rarr;
            </span>
          </div>
          <div className="flex-1 w-full p-3.5 bg-blue-50 border-2 border-blue-500 rounded-xl space-y-1">
            <span className="text-xs font-extrabold text-blue-800 block">OKSIDATOR</span>
            <span className="text-xs font-bold text-blue-900 block">Akseptor Elektron</span>
            <span className="text-[11px] text-slate-600 block">Mengalami Reduksi</span>
          </div>
        </div>
      );
    }
    return (
      <div
        role="img"
        aria-label="Peta 4 peran reaksi redoks dari Zn + Cu2+ menjadi Zn2+ + Cu"
        className="bg-indigo-50/60 border border-indigo-200 rounded-2xl p-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center"
      >
        {[
          { title: 'Reduktor', val: 'Zn(s)', sub: '0 → +2', cls: 'border-red-400 text-red-700' },
          { title: 'Oksidator', val: 'Cu²⁺(aq)', sub: '+2 → 0', cls: 'border-blue-500 text-blue-700' },
          { title: 'Hasil Oksidasi', val: 'Zn²⁺(aq)', sub: 'Biloks +2', cls: 'border-amber-400 text-amber-700' },
          { title: 'Hasil Reduksi', val: 'Cu(s)', sub: 'Biloks 0', cls: 'border-emerald-500 text-emerald-700' },
        ].map((c) => (
          <div key={c.title} className={`p-3 bg-white border-2 rounded-xl space-y-1 ${c.cls}`}>
            <span className="text-[11px] font-extrabold block">{c.title}</span>
            <div className="text-sm font-extrabold text-slate-900 font-mono">{c.val}</div>
            <span className="text-[11px] text-slate-500 font-semibold block">{c.sub}</span>
          </div>
        ))}
      </div>
    );
  }

  // =========================================================================
  // MODUL 2: SEL VOLTA (3 Langkah x 3 Level = 9 Visual Unik)
  // =========================================================================
  if (moduleId === 'modul-2') {
    if (stepNumber === 1 && level === 'makroskopik') {
      return <VoltaStepVisuals type="volta-macro" />;
    }
    if (stepNumber === 1 && level === 'submikroskopik') {
      return <VoltaStepVisuals type="volta-submicro" />;
    }
    if (stepNumber === 1 && level === 'simbolik') {
      return (
        <div
          role="img"
          aria-label="Anatomi penulisan Notasi Sel Volta Standar: Anoda garis ion garis ganda ion katoda garis katoda"
          className="bg-indigo-50/60 border border-indigo-200 rounded-2xl p-4 space-y-3"
        >
          <p className="text-center text-xs font-extrabold text-indigo-950">
            Struktur Penulisan Notasi Sel Volta Standar (IUPAC)
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 text-center">
            <div className="px-3 py-2 bg-red-50 border-2 border-red-400 rounded-xl">
              <div className="text-sm font-extrabold text-red-900 font-mono">Zn(s)</div>
              <div className="text-[10px] font-bold text-red-700">Anoda (−)</div>
            </div>
            <span className="text-xl font-black text-slate-700" title="Batas Fase">|</span>
            <div className="px-3 py-2 bg-amber-50 border-2 border-amber-400 rounded-xl">
              <div className="text-sm font-extrabold text-amber-900 font-mono">Zn²⁺(aq)</div>
              <div className="text-[10px] font-bold text-amber-700">Ion Anoda</div>
            </div>
            <div className="flex flex-col items-center px-1">
              <span className="text-xl font-black text-sky-700">‖</span>
              <span className="text-[10px] font-extrabold text-sky-700">Jembatan Garam</span>
            </div>
            <div className="px-3 py-2 bg-sky-50 border-2 border-sky-400 rounded-xl">
              <div className="text-sm font-extrabold text-sky-900 font-mono">Cu²⁺(aq)</div>
              <div className="text-[10px] font-bold text-sky-700">Ion Katoda</div>
            </div>
            <span className="text-xl font-black text-slate-700" title="Batas Fase">|</span>
            <div className="px-3 py-2 bg-emerald-50 border-2 border-emerald-500 rounded-xl">
              <div className="text-sm font-extrabold text-emerald-900 font-mono">Cu(s)</div>
              <div className="text-[10px] font-bold text-emerald-700">Katoda (+)</div>
            </div>
          </div>
        </div>
      );
    }
    if (stepNumber === 2 && level === 'makroskopik') {
      return (
        <div
          role="img"
          aria-label="Perbandingan indikator voltmeter dan lampu antara reaksi spontan +1,10 V dan non-spontan 0 V"
          className="bg-amber-50/60 border border-amber-200 rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-center"
        >
          <div className="p-4 bg-white border-2 border-emerald-500 rounded-xl space-y-2">
            <span className="text-xs font-extrabold text-emerald-800 block">Sel Spontan (Zn / Cu)</span>
            <div className="inline-block px-4 py-1.5 bg-slate-900 text-emerald-400 font-mono font-extrabold text-sm rounded-lg">
              +1,10 V &bull; Lampu ON
            </div>
            <p className="text-xs text-emerald-800 font-semibold">Reaksi berlangsung &amp; arus listrik mengalir</p>
          </div>
          <div className="p-4 bg-white border-2 border-slate-300 rounded-xl space-y-2">
            <span className="text-xs font-extrabold text-slate-700 block">Non-Spontan (Cu + Zn²⁺)</span>
            <div className="inline-block px-4 py-1.5 bg-slate-900 text-rose-400 font-mono font-extrabold text-sm rounded-lg">
              0,00 V &bull; Lampu OFF
            </div>
            <p className="text-xs text-rose-700 font-semibold">E°sel &le; 0 &bull; Tidak ada arus listrik</p>
          </div>
        </div>
      );
    }
    if (stepNumber === 2 && level === 'submikroskopik') {
      return <VoltaStepVisuals type="volta-series" />;
    }
    if (stepNumber === 2 && level === 'simbolik') {
      return (
        <div
          role="img"
          aria-label="Rumus E sel standar dan aturan prediksi kespontanan reaksi"
          className="bg-indigo-50/60 border border-indigo-200 rounded-2xl p-4 space-y-3 text-center"
        >
          <div className="p-3 bg-slate-900 text-sky-300 rounded-xl font-mono font-extrabold text-xs sm:text-sm">
            E°sel = E°katoda (lebih positif) &minus; E°anoda (lebih negatif)
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3 bg-emerald-50 border-2 border-emerald-500 rounded-xl">
              <div className="text-xs font-extrabold text-emerald-900">Jika E°sel &gt; 0</div>
              <div className="text-xs text-emerald-800">Reaksi Spontan (Menghasilkan Listrik)</div>
            </div>
            <div className="p-3 bg-rose-50 border-2 border-rose-400 rounded-xl">
              <div className="text-xs font-extrabold text-rose-900">Jika E°sel &le; 0</div>
              <div className="text-xs text-rose-800">Tidak Spontan (Butuh Sumber Listrik DC)</div>
            </div>
          </div>
        </div>
      );
    }
    // Step 3 (Simulasi Sel Volta)
    return (
      <div
        role="img"
        aria-label="Alur 3 tahap praktikum virtual simulasi sel volta"
        className="bg-slate-50 border border-slate-200 rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-center"
      >
        <div className="p-3 bg-white border-2 border-sky-400 rounded-xl space-y-1">
          <div className="text-xs font-extrabold text-sky-700">1. Pilih Pasangan</div>
          <div className="text-xs text-slate-600">Atur elektrode kiri &amp; kanan</div>
        </div>
        <div className="p-3 bg-white border-2 border-amber-400 rounded-xl space-y-1">
          <div className="text-xs font-extrabold text-amber-700">2. Uji Pemahaman</div>
          <div className="text-xs text-slate-600">Tentukan anoda, katoda, &amp; E°sel</div>
        </div>
        <div className="p-3 bg-white border-2 border-emerald-500 rounded-xl space-y-1">
          <div className="text-xs font-extrabold text-emerald-700">3. Jalankan Simulasi</div>
          <div className="text-xs text-slate-600">
            {level === 'makroskopik'
              ? 'Amati nyala lampu & voltmeter'
              : level === 'submikroskopik'
              ? 'Amati aliran e⁻ & ion K⁺/Cl⁻'
              : 'Verifikasi notasi sel & reaksi'}
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // MODUL 3: SEL ELEKTROLISIS (3 Langkah x 3 Level = 9 Visual Unik)
  // =========================================================================
  if (moduleId === 'modul-3') {
    if (stepNumber === 1 && level === 'makroskopik') {
      return (
        <div className="bg-amber-50/60 border border-amber-200 rounded-2xl p-3 sm:p-4">
          <svg viewBox="0 0 560 215" className="w-full h-auto" role="img" aria-label="Susunan alat sel elektrolisis satu bejana terhubung baterai DC katode negatif dan anode positif">
            <rect x="210" y="12" width="140" height="40" rx="8" fill="#0f172a" stroke="#f59e0b" strokeWidth="2" />
            <text x="280" y="29" textAnchor="middle" fill="#fde047" fontSize="9.5" fontWeight="900">SUMBER DC (BATERAI)</text>
            <text x="235" y="45" textAnchor="middle" fill="#38bdf8" fontSize="11" fontWeight="900">−</text>
            <text x="325" y="45" textAnchor="middle" fill="#f87171" fontSize="11" fontWeight="900">+</text>

            <path d="M 210 32 L 170 32 L 170 95" fill="none" stroke="#334155" strokeWidth="3.5" />
            <path d="M 350 32 L 390 32 L 390 95" fill="none" stroke="#334155" strokeWidth="3.5" />

            <rect x="115" y="108" width="330" height="80" rx="8" fill="#e0f2fe" opacity="0.8" />
            <path d="M 115 95 L 115 184 Q 115 190 121 190 L 439 190 Q 445 190 445 184 L 445 95" fill="none" stroke="#475569" strokeWidth="2.5" />

            <rect x="158" y="88" width="24" height="86" rx="3" fill="#475569" />
            <text x="170" y="207" textAnchor="middle" fill="#0284c7" fontSize="10" fontWeight="800">Katoda (−) • Reduksi</text>
            <rect x="378" y="88" width="24" height="86" rx="3" fill="#475569" />
            <text x="390" y="207" textAnchor="middle" fill="#dc2626" fontSize="10" fontWeight="800">Anoda (+) • Oksidasi</text>
          </svg>
        </div>
      );
    }
    if (stepNumber === 1 && level === 'submikroskopik') {
      return (
        <div
          role="img"
          aria-label="Baterai memompa elektron dari anode positif ke katode negatif, kation ke katode dan anion ke anode"
          className="bg-sky-50/60 border border-sky-200 rounded-2xl p-4 space-y-3 text-center"
        >
          <div className="inline-block px-4 py-1.5 rounded-xl bg-amber-500 text-white text-xs font-extrabold">
            Pompa Elektron DC: e⁻ ditarik dari Anoda (+) &rarr; dipompa ke Katoda (−)
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 bg-blue-50 border-2 border-blue-400 rounded-xl space-y-1">
              <span className="text-xs font-extrabold text-blue-900 block">Kation (+) menuju Katoda (−)</span>
              <span className="text-xs text-blue-800 block">Menangkap elektron (reaksi reduksi)</span>
            </div>
            <div className="p-3.5 bg-red-50 border-2 border-red-400 rounded-xl space-y-1">
              <span className="text-xs font-extrabold text-red-900 block">Anion (−) menuju Anoda (+)</span>
              <span className="text-xs text-red-800 block">Melepaskan elektron (reaksi oksidasi)</span>
            </div>
          </div>
        </div>
      );
    }
    if (stepNumber === 1 && level === 'simbolik') {
      return (
        <div
          role="img"
          aria-label="Perbandingan simbolik kutub dan perubahan energi Sel Volta vs Sel Elektrolisis"
          className="bg-indigo-50/60 border border-indigo-200 rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-center"
        >
          <div className="p-4 bg-white border-2 border-sky-400 rounded-xl space-y-1">
            <span className="text-xs font-extrabold text-sky-800 block">SEL VOLTA (Spontan)</span>
            <p className="text-xs font-bold text-slate-900">Energi Kimia &rarr; Energi Listrik</p>
            <p className="text-xs font-extrabold text-slate-600">Katoda (+) &bull; Anoda (−)</p>
          </div>
          <div className="p-4 bg-white border-2 border-amber-400 rounded-xl space-y-1">
            <span className="text-xs font-extrabold text-amber-800 block">SEL ELEKTROLISIS (Dipaksa)</span>
            <p className="text-xs font-bold text-slate-900">Energi Listrik &rarr; Energi Kimia</p>
            <p className="text-xs font-extrabold text-slate-600">Katoda (−) &bull; Anoda (+) (KNAP)</p>
          </div>
        </div>
      );
    }
    if (stepNumber === 2 && level === 'makroskopik') {
      return (
        <div className="bg-amber-50/60 border border-amber-200 rounded-2xl p-3 sm:p-4">
          <svg viewBox="0 0 560 145" className="w-full h-auto" role="img" aria-label="Pengamatan katoda larutan NaCl muncul gelembung gas hidrogen dan warna merah muda indikator PP">
            <rect x="75" y="15" width="410" height="112" rx="14" fill="#fdf2f8" stroke="#ec4899" strokeWidth="2" />
            <rect x="115" y="25" width="26" height="82" rx="4" fill="#475569" />
            <circle cx="155" cy="52" r="5" fill="#7dd3fc" stroke="#0284c7" />
            <circle cx="163" cy="36" r="6" fill="#7dd3fc" stroke="#0284c7" />
            <circle cx="152" cy="72" r="4.5" fill="#7dd3fc" stroke="#0284c7" />
            <text x="320" y="48" textAnchor="middle" fill="#be185d" fontSize="12" fontWeight="900">Pengamatan di Katoda Larutan NaCl</text>
            <text x="320" y="74" textAnchor="middle" fill="#0f172a" fontSize="10.5" fontWeight="700">• Timbul Gelembung Gas H₂ Tak Berwarna</text>
            <text x="320" y="96" textAnchor="middle" fill="#be185d" fontSize="10.5" fontWeight="700">• Larutan Merah Muda PP (Suasana Basa OH⁻)</text>
          </svg>
        </div>
      );
    }
    if (stepNumber === 2 && level === 'submikroskopik') {
      return (
        <div
          role="img"
          aria-label="Kompetisi reduksi di katoda antara air dan ion Na+ yang menunjukkan air menang karena E derajat lebih besar"
          className="bg-sky-50/60 border border-sky-200 rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-center"
        >
          <div className="p-4 bg-emerald-50 border-2 border-emerald-500 rounded-xl space-y-1">
            <span className="text-xs font-extrabold text-emerald-900 block">Molekul Air (H₂O) TEREDUKSI</span>
            <p className="text-xs font-bold text-slate-900">E° = −0,83 V (Lebih Positif)</p>
            <p className="text-xs font-mono text-emerald-800">2H₂O + 2e⁻ &rarr; H₂(g) + 2OH⁻</p>
          </div>
          <div className="p-4 bg-slate-100 border-2 border-dashed border-slate-400 rounded-xl space-y-1">
            <span className="text-xs font-extrabold text-slate-700 block">Ion Na⁺ (Hanya Penonton)</span>
            <p className="text-xs font-bold text-slate-600">E° = −2,71 V (Sangat Negatif)</p>
            <p className="text-xs text-slate-600">Kalah bersaing dengan air dalam larutan</p>
          </div>
        </div>
      );
    }
    if (stepNumber === 2 && level === 'simbolik') {
      return (
        <div
          role="img"
          aria-label="Aturan reaksi katoda untuk kation logam aktif, logam transisi, asam, dan lelehan"
          className="bg-indigo-50/60 border border-indigo-200 rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-center"
        >
          {[
            { h: '1. IA, IIA, Al, Mn', r: 'Air tereduksi → gas H₂ + OH⁻', cls: 'border-sky-500 text-sky-800' },
            { h: '2. Logam Lain (Cu²⁺)', r: 'Kation logam mengendap (Cu)', cls: 'border-amber-500 text-amber-800' },
            { h: '3. Larutan Asam (H⁺)', r: 'Ion H⁺ tereduksi → gas H₂', cls: 'border-purple-500 text-purple-800' },
            { h: '4. Lelehan (Tanpa Air)', r: 'Kation langsung tereduksi', cls: 'border-emerald-500 text-emerald-800' },
          ].map((k) => (
            <div key={k.h} className={`p-3 bg-white border-2 rounded-xl space-y-1 ${k.cls}`}>
              <div className="text-xs font-extrabold">{k.h}</div>
              <div className="text-xs text-slate-800 font-semibold leading-snug">{k.r}</div>
            </div>
          ))}
        </div>
      );
    }
    if (stepNumber === 3 && level === 'makroskopik') {
      return (
        <div
          role="img"
          aria-label="Perbandingan pengamatan makroskopik anoda inert menghasilkan gas vs anoda aktif tembaga terkikis"
          className="bg-amber-50/60 border border-amber-200 rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-center"
        >
          <div className="p-4 bg-white border-2 border-slate-500 rounded-xl space-y-1">
            <span className="text-xs font-extrabold text-slate-900 block">Anoda Inert (C, Pt, Au)</span>
            <p className="text-xs font-bold text-sky-700">Batang elektrode utuh (tidak larut)</p>
            <p className="text-xs text-slate-600">Muncul gelembung gas O₂ / Cl₂ atau warna I₂</p>
          </div>
          <div className="p-4 bg-white border-2 border-amber-600 rounded-xl space-y-1">
            <span className="text-xs font-extrabold text-amber-900 block">Anoda Aktif (Cu, Ag, Ni)</span>
            <p className="text-xs font-bold text-amber-800">Batang anoda terkikis &amp; menipis</p>
            <p className="text-xs text-slate-600">Logam anoda larut sebagai kation (Cu²⁺)</p>
          </div>
        </div>
      );
    }
    if (stepNumber === 3 && level === 'submikroskopik') {
      return (
        <div
          role="img"
          aria-label="Pelepasan elektron di anoda oleh anion halida/air pada grafit vs atom Cu pada anoda aktif"
          className="bg-sky-50/60 border border-sky-200 rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-center"
        >
          <div className="p-4 bg-white border-2 border-sky-400 rounded-xl space-y-1">
            <span className="text-xs font-extrabold text-sky-800 block">Di Grafit Inert (C)</span>
            <p className="text-xs font-bold text-slate-900">Ion Cl⁻ atau molekul H₂O melepas e⁻</p>
            <p className="text-xs text-slate-600">Membentuk gas Cl₂ atau O₂ + ion H⁺</p>
          </div>
          <div className="p-4 bg-orange-50 border-2 border-orange-500 rounded-xl space-y-1">
            <span className="text-xs font-extrabold text-orange-800 block">Di Anoda Tembaga (Cu)</span>
            <p className="text-xs font-bold text-slate-900">Atom Cu melepas 2e⁻ ke kawat</p>
            <p className="text-xs text-orange-900">Larut menjadi ion Cu²⁺(aq) bebas</p>
          </div>
        </div>
      );
    }
    return (
      <div
        role="img"
        aria-label="Aturan reaksi anoda berdasarkan jenis elektrode aktif dan anion larutan"
        className="bg-indigo-50/60 border border-indigo-200 rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-center"
      >
        <div className="p-3.5 bg-white border-2 border-orange-500 rounded-xl space-y-1.5">
          <span className="text-xs font-extrabold text-orange-700 block">1. Elektrode Aktif</span>
          <p className="text-xs font-bold text-slate-900">Logam anoda teroksidasi</p>
          <p className="text-xs font-mono text-slate-700 break-words">M(s) &rarr; Mⁿ⁺ + ne⁻</p>
        </div>
        <div className="p-3.5 bg-white border-2 border-sky-500 rounded-xl space-y-1.5">
          <span className="text-xs font-extrabold text-sky-700 block">2. Inert + Halida (Cl⁻, Br⁻, I⁻)</span>
          <p className="text-xs font-bold text-slate-900">Anion halida teroksidasi</p>
          <p className="text-xs font-mono text-slate-700 break-words">2X⁻ &rarr; X₂ + 2e⁻</p>
        </div>
        <div className="p-3.5 bg-white border-2 border-purple-500 rounded-xl space-y-1.5">
          <span className="text-xs font-extrabold text-purple-700 block">3. Inert + Sisa Asam Oksi</span>
          <p className="text-xs font-bold text-slate-900">Pelarut air teroksidasi</p>
          <p className="text-xs font-mono text-slate-700 break-words">2H₂O &rarr; O₂ + 4H⁺ + 4e⁻</p>
        </div>
      </div>
    );
  }

  // =========================================================================
  // MODUL 4: HUKUM FARADAY (2 Langkah x 3 Level = 6 Visual Unik)
  // =========================================================================
  if (moduleId === 'modul-4') {
    if (stepNumber === 1 && level === 'makroskopik') {
      return (
        <div
          role="img"
          aria-label="Timbangan analitik menunjukkan massa endapan tembaga berbanding lurus dengan kuat arus dan waktu"
          className="bg-amber-50/60 border border-amber-200 rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-center"
        >
          <div className="p-4 bg-white border-2 border-sky-400 rounded-xl space-y-2">
            <span className="text-xs font-extrabold text-sky-800 block">Percobaan A: Arus 1 A (10 menit)</span>
            <div className="inline-block px-4 py-1 bg-slate-900 text-sky-300 font-mono font-extrabold text-sm rounded-lg">
              +0,20 g Cu
            </div>
          </div>
          <div className="p-4 bg-white border-2 border-emerald-500 rounded-xl space-y-2">
            <span className="text-xs font-extrabold text-emerald-800 block">Percobaan B: Arus 2 A (10 menit)</span>
            <div className="inline-block px-4 py-1 bg-slate-900 text-emerald-300 font-mono font-extrabold text-sm rounded-lg">
              +0,40 g Cu (2&times;)
            </div>
          </div>
        </div>
      );
    }
    if (stepNumber === 1 && level === 'submikroskopik') {
      return (
        <div
          role="img"
          aria-label="Stoikiometri partikel 2 mol elektron bergabung dengan 1 mol ion Cu2+ menghasilkan 1 mol atom tembaga"
          className="bg-sky-50/60 border border-sky-200 rounded-2xl p-4 space-y-3 text-center"
        >
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <span className="px-3.5 py-2 rounded-full bg-amber-500 text-white font-extrabold text-xs">2 mol e⁻</span>
            <span className="text-lg font-black text-slate-700">+</span>
            <span className="px-3.5 py-2 rounded-full bg-sky-600 text-white font-extrabold text-xs">1 mol Cu²⁺</span>
            <span className="text-lg font-black text-slate-700">&rarr;</span>
            <span className="px-4 py-2 rounded-xl bg-amber-800 text-white font-extrabold text-xs">1 mol Cu (63,5 g)</span>
          </div>
          <p className="text-xs font-extrabold text-sky-900">
            1 Faraday = 1 mol e⁻ = 96.500 Coulomb
          </p>
        </div>
      );
    }
    if (stepNumber === 1 && level === 'simbolik') {
      return (
        <div
          role="img"
          aria-label="Alur 4 tahap perhitungan Hukum Faraday I dari kuat arus hingga massa endapan"
          className="bg-indigo-50/60 border border-indigo-200 rounded-2xl p-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center"
        >
          {[
            { t: '1. Arus & Waktu', f: 'Q = I × t' },
            { t: '2. Mol Elektron', f: 'Q / 96.500' },
            { t: '3. Mol Zat', f: 'mol e⁻ / n' },
            { t: '4. Massa / Vol', f: 'mol × Ar' },
          ].map((s) => (
            <div key={s.t} className="p-3 bg-white border-2 border-indigo-500 rounded-xl space-y-1">
              <div className="text-[11px] font-extrabold text-indigo-700">{s.t}</div>
              <div className="text-xs sm:text-sm font-extrabold text-slate-900 font-mono">{s.f}</div>
            </div>
          ))}
        </div>
      );
    }
    if (stepNumber === 2 && level === 'makroskopik') {
      return (
        <div
          role="img"
          aria-label="Dua bejana AgNO3 dan CuSO4 dirangkai seri pada satu sumber DC menghasilkan endapan Ag jauh lebih berat dari Cu"
          className="bg-amber-50/60 border border-amber-200 rounded-2xl p-4 space-y-3 text-center"
        >
          <div className="inline-block px-4 py-1.5 rounded-lg bg-slate-900 text-amber-300 text-xs font-extrabold">
            CATU DAYA DC (RANGKAIAN SERI • ARUS IDENTIK)
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 bg-white border-2 border-slate-400 rounded-xl space-y-1">
              <div className="text-xs font-extrabold text-slate-900">Sel 1: Larutan AgNO₃</div>
              <div className="text-xs font-bold text-sky-700">Endapan Ag lebih tebal (e = 108)</div>
            </div>
            <div className="p-3.5 bg-sky-50 border-2 border-sky-500 rounded-xl space-y-1">
              <div className="text-xs font-extrabold text-slate-900">Sel 2: Larutan CuSO₄</div>
              <div className="text-xs font-bold text-amber-800">Endapan Cu lebih tipis (e = 31,75)</div>
            </div>
          </div>
        </div>
      );
    }
    if (stepNumber === 2 && level === 'submikroskopik') {
      return (
        <div
          role="img"
          aria-label="Paket elektron yang sama melewati dua sel seri: 1 elektron per atom Ag dan 2 elektron per atom Cu"
          className="bg-sky-50/60 border border-sky-200 rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-center"
        >
          <div className="p-3.5 bg-white border-2 border-sky-500 rounded-xl space-y-1">
            <div className="text-xs font-extrabold text-sky-800">Katoda Sel 1 (Ag⁺ + 1e⁻)</div>
            <div className="text-xs font-bold text-slate-900">1 mol e⁻ &rarr; 1 mol Ag (108 g)</div>
            <div className="text-[11px] text-slate-500">Massa ekuivalen e = 108 / 1 = 108</div>
          </div>
          <div className="p-3.5 bg-white border-2 border-amber-500 rounded-xl space-y-1">
            <div className="text-xs font-extrabold text-amber-800">Katoda Sel 2 (Cu²⁺ + 2e⁻)</div>
            <div className="text-xs font-bold text-slate-900">1 mol e⁻ &rarr; 0,5 mol Cu (31,75 g)</div>
            <div className="text-[11px] text-slate-500">Massa ekuivalen e = 63,5 / 2 = 31,75</div>
          </div>
        </div>
      );
    }
    return (
      <div
        role="img"
        aria-label="Rumus Hukum Faraday II perbandingan massa berbanding lurus massa ekuivalen"
        className="bg-slate-900 text-white rounded-2xl p-4 text-center space-y-1.5"
      >
        <div className="text-base sm:text-lg font-extrabold text-sky-300 font-mono">
          w₁ / e₁ = w₂ / e₂ &emsp; (dengan e = Ar / n)
        </div>
        <p className="text-xs text-slate-300">
          Muatan Q identik pada rangkaian seri &rarr; massa endapan sebanding massa ekuivalen
        </p>
      </div>
    );
  }

  // =========================================================================
  // MODUL 5: KOROSI LOGAM (2 Langkah x 3 Level = 6 Visual Unik)
  // =========================================================================
  if (moduleId === 'modul-5') {
    if (stepNumber === 1 && level === 'makroskopik') {
      return (
        <div
          role="img"
          aria-label="Perbandingan paku besi kering atau minyak tetap mengilap vs paku di air garam berkarat cokelat kemerahan"
          className="bg-amber-50/60 border border-amber-200 rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-center"
        >
          <div className="p-4 bg-white border-2 border-emerald-500 rounded-xl space-y-2">
            <span className="text-xs font-extrabold text-emerald-800 block">Kering / Dalam Minyak</span>
            <div className="h-3.5 w-32 mx-auto rounded bg-slate-400 border border-slate-600" />
            <p className="text-xs font-semibold text-emerald-700">Tidak berkarat (tanpa H₂O atau O₂)</p>
          </div>
          <div className="p-4 bg-orange-50 border-2 border-orange-600 rounded-xl space-y-2">
            <span className="text-xs font-extrabold text-orange-900 block">Air Lembap + O₂ / Garam</span>
            <div className="h-3.5 w-32 mx-auto rounded bg-amber-700 border border-dashed border-amber-950" />
            <p className="text-xs font-semibold text-rose-800">Kerak karat rapuh Fe₂O₃·xH₂O</p>
          </div>
        </div>
      );
    }
    if (stepNumber === 1 && level === 'submikroskopik') {
      return (
        <div className="bg-sky-50/60 border border-sky-200 rounded-2xl p-3 sm:p-4">
          <svg viewBox="0 0 560 190" className="w-full h-auto" role="img" aria-label="Tetesan air di permukaan besi bertindak sebagai sel volta mini: pusat menjadi anode dan tepi menjadi katode">
            <path d="M 105 120 Q 280 15 455 120 Z" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" opacity="0.85" />
            <rect x="40" y="120" width="480" height="45" rx="6" fill="#64748b" />
            <text x="280" y="76" textAnchor="middle" fill="#0369a1" fontSize="11" fontWeight="900">Tetesan Air + Ion Terlarut</text>
            <text x="280" y="96" textAnchor="middle" fill="#9a3412" fontSize="10" fontWeight="800">Endapan Karat Fe₂O₃·xH₂O</text>

            <text x="125" y="146" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="800">Katode: O₂ → OH⁻</text>
            <text x="280" y="146" textAnchor="middle" fill="#fde047" fontSize="10" fontWeight="900">Anode: Fe → Fe²⁺ + 2e⁻</text>
            <text x="435" y="146" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="800">Katode: O₂ → OH⁻</text>
            <text x="280" y="182" textAnchor="middle" fill="#0f172a" fontSize="10" fontWeight="700">← e⁻ mengalir di dalam logam besi →</text>
          </svg>
        </div>
      );
    }
    if (stepNumber === 1 && level === 'simbolik') {
      return (
        <div
          role="img"
          aria-label="Perhitungan E sel korosi besi bernilai positif +0,84 V menandakan proses spontan"
          className="bg-slate-900 text-white rounded-2xl p-4 text-center space-y-1.5 font-mono"
        >
          <div className="text-xs text-rose-300 font-bold">Anode: Fe &rarr; Fe²⁺ + 2e⁻ (E° = −0,44 V)</div>
          <div className="text-xs text-sky-300 font-bold">Katode: O₂ + 2H₂O + 4e⁻ &rarr; 4OH⁻ (E° = +0,40 V)</div>
          <div className="text-sm sm:text-base text-emerald-400 font-extrabold pt-1">
            E°sel = +0,40 − (−0,44) = +0,84 V (SPONTAN)
          </div>
        </div>
      );
    }
    if (stepNumber === 2 && level === 'makroskopik') {
      return (
        <div
          role="img"
          aria-label="Pipa baja bawah tanah dilindungi balok anode tumbal Magnesium yang dihubungkan kawat"
          className="bg-amber-50 border border-amber-300 rounded-2xl p-4 space-y-3 text-center"
        >
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <div className="px-5 py-3 bg-slate-700 text-white rounded-xl font-extrabold text-xs">
              Pipa Baja (Fe) Terlindungi
            </div>
            <span className="text-xs font-extrabold text-sky-800">&larr; Aliran Elektron e⁻ &larr;</span>
            <div className="px-5 py-3 bg-emerald-600 text-white rounded-xl">
              <div className="font-extrabold text-xs">Balok Mg</div>
              <div className="text-[10px] text-emerald-100">Anode Tumbal</div>
            </div>
          </div>
          <p className="text-xs text-amber-900 font-semibold">
            Tanah Lembap &bull; Balok Mg diganti berkala setelah habis terkorosi
          </p>
        </div>
      );
    }
    if (stepNumber === 2 && level === 'submikroskopik') {
      return (
        <div
          role="img"
          aria-label="Elektron dari atom Mg mengalir ke kisi besi Fe sehingga Fe berperan sebagai katode dan tidak teroksidasi"
          className="bg-sky-50/60 border border-sky-200 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-center"
        >
          <div className="flex-1 w-full p-3.5 bg-emerald-50 border-2 border-emerald-500 rounded-xl space-y-1">
            <span className="text-xs font-extrabold text-emerald-900 block">Atom Mg Berkorban</span>
            <span className="text-xs font-mono text-emerald-800 block">Mg &rarr; Mg²⁺ + 2e⁻ (larut)</span>
          </div>
          <span className="px-3 py-1 rounded-full bg-amber-500 text-white text-xs font-extrabold shrink-0">
            Suplai e⁻ &rarr;
          </span>
          <div className="flex-1 w-full p-3.5 bg-sky-50 border-2 border-sky-500 rounded-xl space-y-1">
            <span className="text-xs font-extrabold text-sky-900 block">Kisi Besi (Katode)</span>
            <span className="text-xs text-sky-800 block">O₂ direduksi, Fe tetap aman</span>
          </div>
        </div>
      );
    }
    return (
      <div
        role="img"
        aria-label="Urutan nilai E derajat Mg, Zn, Fe, dan Sn menentukan proteksi vs percepatan korosi"
        className="bg-indigo-50/60 border border-indigo-200 rounded-2xl p-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center"
      >
        {[
          { sym: 'Mg (−2,37 V)', role: 'Anode Kurban Terbaik', cls: 'bg-emerald-50 border-emerald-600 text-emerald-800' },
          { sym: 'Zn (−0,76 V)', role: 'Galvanisasi Aman', cls: 'bg-emerald-50 border-emerald-400 text-emerald-700' },
          { sym: 'Fe (−0,44 V)', role: 'Logam Utama', cls: 'bg-slate-100 border-slate-500 text-slate-700' },
          { sym: 'Sn (−0,14 V)', role: 'Fe Karat Jika Tergores', cls: 'bg-rose-50 border-rose-500 text-rose-700' },
        ].map((item) => (
          <div key={item.sym} className={`p-3 border-2 rounded-xl space-y-1 ${item.cls}`}>
            <div className="text-xs font-extrabold text-slate-900">{item.sym}</div>
            <div className="text-[11px] font-bold leading-snug">{item.role}</div>
          </div>
        ))}
      </div>
    );
  }

  return null;
}
