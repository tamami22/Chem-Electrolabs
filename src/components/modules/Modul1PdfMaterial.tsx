import { useState } from 'react';
import {
  Sparkles,
  HelpCircle,
  Lightbulb,
  Apple,
  TestTube2,
  BookOpen,
  Scale,
  ShieldAlert,
} from 'lucide-react';
import MathFormula from '../ui/MathFormula.tsx';

export default function Modul1PdfMaterial() {
  const [activeTab, setActiveTab] = useState<'fenomena' | 'oksred' | 'biloks' | 'penyetaraan'>('fenomena');

  return (
    <div className="bg-white border-2 border-sky-200 rounded-3xl p-5 sm:p-7 shadow-xs space-y-6">
      {/* Header Bahan Ajar Modul 1 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-sky-100 text-sky-800">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Bahan Ajar Resmi • Modul 1 Elektrokimia</span>
          </div>
          <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
            Bahan Ajar: Reaksi Redoks &amp; Transfer Elektron
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Menghubungkan gejala nyata di kehidupan, transfer elektron partikel, dan persamaan kimia.
          </p>
        </div>

        {/* Tab Navigasi Materi */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100/80 rounded-2xl border border-slate-200 text-xs font-bold">
          <button
            type="button"
            onClick={() => setActiveTab('fenomena')}
            className={`px-3 py-2 rounded-xl transition-all cursor-pointer ${
              activeTab === 'fenomena'
                ? 'bg-white text-sky-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            🍎 1.1 Apel &amp; Paku
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('oksred')}
            className={`px-3 py-2 rounded-xl transition-all cursor-pointer ${
              activeTab === 'oksred'
                ? 'bg-white text-sky-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            ⚡ 1.2 Oksidasi-Reduksi
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('biloks')}
            className={`px-3 py-2 rounded-xl transition-all cursor-pointer ${
              activeTab === 'biloks'
                ? 'bg-white text-sky-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            🔢 1.3 Aturan Biloks
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('penyetaraan')}
            className={`px-3 py-2 rounded-xl transition-all cursor-pointer ${
              activeTab === 'penyetaraan'
                ? 'bg-white text-sky-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            ⚖️ 1.4-1.5 Penyetaraan
          </button>
        </div>
      </div>

      {/* =========================================================================
          TAB 1: 1.1 APA YANG BERUBAH PADA APEL DAN PAKU?
         ========================================================================= */}
      {activeTab === 'fenomena' && (
        <div className="space-y-5 animate-in fade-in duration-150">
          {/* Pertanyaan Pemantik */}
          <div className="bg-amber-50/80 border border-amber-200 rounded-2xl p-4 sm:p-5 space-y-2">
            <div className="flex items-center gap-2 text-amber-800 text-xs sm:text-sm font-extrabold">
              <HelpCircle className="w-4 h-4 text-amber-600 shrink-0" />
              <span>Pertanyaan Pemantik:</span>
            </div>
            <p className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
              &ldquo;Mengapa apel yang dipotong berubah cokelat, sedangkan apel yang diberi air jeruk tetap pucat lebih lama?&rdquo;
            </p>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              Apel yang digigit lalu didiamkan berubah cokelat. Paku yang dicelup ke larutan biru ditutupi lapisan merah.
              Kedua kejadian ini tampak berbeda, tetapi sama-sama menunjukkan <strong>perpindahan elektron dari satu zat ke zat lain</strong>.
            </p>
          </div>

          {/* Grid Dua Fenomena: Apel vs Paku */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Fenomena 1: Apel Cokelat */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-red-100 text-red-700 flex items-center justify-center text-sm font-extrabold">
                  <Apple className="w-4 h-4" />
                </span>
                <h4 className="text-sm font-extrabold text-slate-900">
                  Apel yang Dipotong Menjadi Cokelat
                </h4>
              </div>

              <div className="space-y-2 text-xs text-slate-700 leading-relaxed">
                <div className="bg-white p-2.5 rounded-xl border border-slate-200">
                  <span className="font-bold text-slate-900 block mb-0.5">👁️ Pengamatan Langsung:</span>
                  Daging apel berubah dari krem menjadi cokelat, terutama di bagian yang bersentuhan dengan udara.
                </div>
                <div className="bg-white p-2.5 rounded-xl border border-slate-200">
                  <span className="font-bold text-slate-900 block mb-0.5">🔬 Proses Tingkat Partikel:</span>
                  Senyawa fenolik dalam apel melepas elektron yang diambil oksigen dari udara (dibantu enzim polifenol oksidase / PPO) membentuk zat cokelat (melanin).
                </div>
                <div className="bg-white p-2.5 rounded-xl border border-slate-200">
                  <span className="font-bold text-slate-900 block mb-0.5">🍋 Mengapa Air Jeruk Mencegahnya?</span>
                  Vitamin C (asam askorbat) di air jeruk <strong>lebih mudah melepas elektron</strong> daripada senyawa fenolik itu, sehingga vitamin C &ldquo;dikorbankan&rdquo; lebih dulu (bertindak sebagai reduktor/antioksidan).
                </div>
              </div>
            </div>

            {/* Fenomena 2: Paku Besi dalam Larutan CuSO4 */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-sky-100 text-sky-700 flex items-center justify-center text-sm font-extrabold">
                  <TestTube2 className="w-4 h-4" />
                </span>
                <h4 className="text-sm font-extrabold text-slate-900">
                  Paku Besi dalam Larutan CuSO₄ (±15 Menit)
                </h4>
              </div>

              <div className="space-y-2 text-xs text-slate-700 leading-relaxed">
                <div className="bg-white p-2.5 rounded-xl border border-slate-200">
                  <span className="font-bold text-slate-900 block mb-0.5">👁️ Pengamatan Langsung:</span>
                  Warna biru larutan CuSO₄ perlahan memudar dan permukaan paku abu-abu tertutup lapisan merah-cokelat (endapan tembaga murni).
                </div>
                <div className="bg-white p-2.5 rounded-xl border border-slate-200">
                  <span className="font-bold text-slate-900 block mb-0.5">🔬 Proses Tingkat Partikel:</span>
                  Warna biru berasal dari ion Cu²⁺. Saat atom Fe melepas 2 elektron ke kawat/permukaan, ion Cu²⁺ menangkapnya dan mengendap menjadi atom Cu, sementara atom Fe larut menjadi ion Fe²⁺.
                </div>
                <div className="bg-white p-2.5 rounded-xl border border-slate-200">
                  <span className="font-bold text-slate-900 block mb-0.5">✏️ Persamaan Reaksi:</span>
                  <div className="py-1 overflow-x-auto text-sky-900">
                    <MathFormula formula="\text{Fe(s)} + \text{Cu}^{2+}\text{(aq)} \rightarrow \text{Fe}^{2+}\text{(aq)} + \text{Cu(s)}" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Konsep Kunci */}
          <div className="bg-gradient-to-r from-sky-50 to-indigo-50 border border-sky-300 rounded-2xl p-4 flex items-start gap-3">
            <Lightbulb className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs sm:text-sm">
              <span className="font-extrabold text-slate-900 block">Konsep Kunci:</span>
              <p className="text-slate-700 leading-relaxed">
                Perubahan warna, endapan, gas, serta cahaya dan panas adalah petunjuk adanya reaksi kimia. Pada reaksi redoks, petunjuk itu muncul karena <strong>elektron berpindah dari satu spesi ke spesi lain</strong>.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 2: 1.2 OKSIDASI DAN REDUKSI
         ========================================================================= */}
      {activeTab === 'oksred' && (
        <div className="space-y-4 animate-in fade-in duration-150">
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            Dulu oksidasi dikenal sebagai &ldquo;bereaksi dengan oksigen&rdquo;. Definisi itu tidak cukup, karena Fe bereaksi dengan Cu²⁺ tanpa oksigen sama sekali. Definisi yang lebih umum memakai transfer elektron.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse border border-slate-200 rounded-xl overflow-hidden">
              <thead className="bg-slate-100 text-slate-800 font-extrabold">
                <tr>
                  <th className="p-3 border border-slate-200">Istilah</th>
                  <th className="p-3 border border-slate-200">Arti (Perpindahan Elektron)</th>
                  <th className="p-3 border border-slate-200">Perubahan Bilangan Oksidasi</th>
                  <th className="p-3 border border-slate-200">Contoh Setengah Reaksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700">
                <tr className="hover:bg-slate-50">
                  <td className="p-3 font-bold text-sky-800 border border-slate-200">Oksidasi</td>
                  <td className="p-3 border border-slate-200">Pelepasan elektron</td>
                  <td className="p-3 font-bold text-emerald-700 border border-slate-200">Naik (bertambah positif)</td>
                  <td className="p-3 border border-slate-200">
                    <MathFormula formula="\text{Fe} \rightarrow \text{Fe}^{2+} + 2e^-" />
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="p-3 font-bold text-indigo-800 border border-slate-200">Reduksi</td>
                  <td className="p-3 border border-slate-200">Penerimaan elektron</td>
                  <td className="p-3 font-bold text-red-700 border border-slate-200">Turun (berkurang)</td>
                  <td className="p-3 border border-slate-200">
                    <MathFormula formula="\text{Cu}^{2+} + 2e^- \rightarrow \text{Cu}" />
                  </td>
                </tr>
                <tr className="bg-sky-50/50 font-semibold">
                  <td className="p-3 font-extrabold text-slate-900 border border-slate-200">Redoks</td>
                  <td className="p-3 border border-slate-200" colSpan={2}>
                    Oksidasi dan reduksi terjadi bersamaan: <strong>Jumlah elektron yang dilepas = elektron yang diterima</strong>.
                  </td>
                  <td className="p-3 border border-slate-200">
                    <MathFormula formula="\text{Fe} + \text{Cu}^{2+} \rightarrow \text{Fe}^{2+} + \text{Cu}" />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 space-y-1.5 text-xs text-slate-700">
            <span className="font-extrabold text-slate-900 block">Contoh Pembakaran Magnesium:</span>
            <p>
              Pita Mg menyala putih terang dan menjadi serbuk putih MgO. Setiap atom Mg melepas 2 elektron menjadi Mg²⁺ (oksidasi), dan setiap atom O menerima elektron menjadi O²⁻ (reduksi).
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-4 text-sky-900 font-mono">
              <MathFormula formula="2\text{Mg} + \text{O}_2 \rightarrow 2\text{MgO}" />
              <span>|</span>
              <MathFormula formula="\text{Mg} \rightarrow \text{Mg}^{2+} + 2e^-" />
              <span>|</span>
              <MathFormula formula="\text{O}_2 + 4e^- \rightarrow 2\text{O}^{2-}" />
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 3: 1.3 BILANGAN OKSIDASI
         ========================================================================= */}
      {activeTab === 'biloks' && (
        <div className="space-y-4 animate-in fade-in duration-150">
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            Pada zat kovalen seperti CH₄, elektron tidak berpindah penuh, melainkan bergeser mendekati atom yang lebih elektronegatif. <strong>Bilangan oksidasi (biloks)</strong> adalah &ldquo;pembukuan&rdquo; elektron agar pergeseran itu dapat dilacak.
          </p>

          {/* Aturan Biloks */}
          <div className="bg-sky-50/60 border border-sky-200 rounded-2xl p-4 space-y-2">
            <h4 className="text-xs font-extrabold text-sky-900 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>4 Aturan Pokok Menentukan Biloks:</span>
            </h4>
            <ol className="list-decimal list-inside space-y-1 text-xs text-slate-800 leading-relaxed">
              <li><strong>Unsur bebas</strong> (misal Fe, O₂, Cl₂) bernilai <strong>0</strong>.</li>
              <li><strong>Ion monoatom</strong> bernilai sama dengan muatannya (misal Fe²⁺ = +2, Na⁺ = +1, Cl⁻ = −1).</li>
              <li><strong>Oksigen</strong> umumnya <strong>−2</strong>, dan <strong>hidrogen</strong> umumnya <strong>+1</strong>.</li>
              <li><strong>Jumlah biloks</strong> semua atom sama dengan muatan spesi (bernilai <strong>0</strong> untuk senyawa netral).</li>
            </ol>
          </div>

          {/* Tabel Contoh Perhitungan dari PDF */}
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse border border-slate-200 rounded-xl overflow-hidden">
              <thead className="bg-slate-100 text-slate-800 font-extrabold">
                <tr>
                  <th className="p-2.5 border border-slate-200">Spesi</th>
                  <th className="p-2.5 border border-slate-200">Atom yang Dicari</th>
                  <th className="p-2.5 border border-slate-200">Langkah Perhitungan</th>
                  <th className="p-2.5 border border-slate-200">Nilai Biloks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700 font-mono">
                <tr className="hover:bg-slate-50">
                  <td className="p-2.5 font-bold text-slate-900 border border-slate-200">KMnO₄</td>
                  <td className="p-2.5 border border-slate-200">Mn</td>
                  <td className="p-2.5 border border-slate-200">(+1) + Mn + 4(−2) = 0</td>
                  <td className="p-2.5 font-bold text-emerald-700 border border-slate-200">+7</td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="p-2.5 font-bold text-slate-900 border border-slate-200">Cr₂O₇²⁻</td>
                  <td className="p-2.5 border border-slate-200">Cr</td>
                  <td className="p-2.5 border border-slate-200">2Cr + 7(−2) = −2 &rarr; 2Cr = +12</td>
                  <td className="p-2.5 font-bold text-emerald-700 border border-slate-200">+6</td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="p-2.5 font-bold text-slate-900 border border-slate-200">SO₄²⁻</td>
                  <td className="p-2.5 border border-slate-200">S</td>
                  <td className="p-2.5 border border-slate-200">S + 4(−2) = −2 &rarr; S = +6</td>
                  <td className="p-2.5 font-bold text-emerald-700 border border-slate-200">+6</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-amber-50 border border-amber-300 rounded-xl p-3 flex items-start gap-2 text-xs text-amber-900">
            <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold">Hati-hati:</span> Biloks tidak selalu sama dengan muatan nyata pada senyawa kovalen. Biloks adalah alat hitung matematis formal untuk melacak alur perpindahan elektron.
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 4: 1.4 - 1.5 PENYETARAAN PERSAMAAN REDOKS
         ========================================================================= */}
      {activeTab === 'penyetaraan' && (
        <div className="space-y-4 animate-in fade-in duration-150">
          <div className="space-y-1.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
            <p>
              Zat yang menyebabkan zat lain teroksidasi disebut <strong>oksidator</strong> (ia sendiri mengalami reduksi). Zat yang menyebabkan zat lain tereduksi disebut <strong>reduktor</strong> (ia sendiri mengalami oksidasi).
            </p>
          </div>

          {/* Metode Setengah Reaksi */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
            <div className="flex items-center gap-2">
              <Scale className="w-4 h-4 text-indigo-600" />
              <h4 className="text-xs sm:text-sm font-extrabold text-slate-900">
                Tahapan Menyetarakan Persamaan Redoks (Metode Setengah Reaksi):
              </h4>
            </div>

            <ol className="list-decimal list-inside space-y-1.5 text-xs text-slate-700 leading-relaxed">
              <li><strong>Pisahkan reaksi</strong> menjadi dua setengah reaksi (reduksi dan oksidasi).</li>
              <li><strong>Setarakan atom O</strong> dengan menambahkan molekul H₂O pada ruas yang kekurangan oksigen.</li>
              <li><strong>Setarakan atom H</strong> dengan menambahkan ion H⁺ pada ruas yang kekurangan hidrogen (suasana asam).</li>
              <li><strong>Setarakan muatan</strong> dengan menambahkan elektron (e⁻) pada ruas yang lebih positif.</li>
              <li><strong>Samakan jumlah elektron</strong> pada kedua setengah reaksi (kalikan silang), lalu jumlahkan dan eliminasi elektron.</li>
            </ol>

            {/* Contoh Suasana Asam */}
            <div className="bg-white p-3.5 rounded-xl border border-slate-200 space-y-2 text-xs">
              <span className="font-bold text-sky-800 block">
                Contoh Suasana Asam: MnO₄⁻ + Fe²⁺ &rarr; Mn²⁺ + Fe³⁺ (Warna ungu memudar)
              </span>
              <div className="font-mono space-y-1 text-slate-800">
                <p>1. Reduksi: MnO₄⁻ &rarr; Mn²⁺ | Oksidasi: Fe²⁺ &rarr; Fe³⁺</p>
                <p>2. Setarakan O: MnO₄⁻ &rarr; Mn²⁺ + 4H₂O</p>
                <p>3. Setarakan H: MnO₄⁻ + 8H⁺ &rarr; Mn²⁺ + 4H₂O</p>
                <p>4. Setarakan Muatan: MnO₄⁻ + 8H⁺ + 5e⁻ &rarr; Mn²⁺ + 4H₂O | Fe²⁺ &rarr; Fe³⁺ + e⁻ (&times;5)</p>
                <div className="p-2 bg-sky-50 rounded-lg text-sky-900 font-extrabold border border-sky-200">
                  <MathFormula formula="\text{MnO}_4^- + 8\text{H}^+ + 5\text{Fe}^{2+} \rightarrow \text{Mn}^{2+} + 5\text{Fe}^{3+} + 4\text{H}_2\text{O}" />
                </div>
              </div>
            </div>

            {/* Contoh Suasana Basa */}
            <div className="bg-white p-3.5 rounded-xl border border-slate-200 space-y-1 text-xs">
              <span className="font-bold text-indigo-800 block">
                Contoh Suasana Basa: MnO₄⁻ + I⁻ &rarr; MnO₂ + I₂ (Pakai H₂O dan OH⁻)
              </span>
              <div className="p-2 bg-indigo-50 rounded-lg text-indigo-900 font-extrabold border border-indigo-200">
                <MathFormula formula="2\text{MnO}_4^- + 4\text{H}_2\text{O} + 6\text{I}^- \rightarrow 2\text{MnO}_2 + 8\text{OH}^- + 3\text{I}_2" />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
