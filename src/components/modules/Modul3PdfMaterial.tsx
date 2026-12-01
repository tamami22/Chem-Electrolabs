import { useState } from 'react';
import {
  HelpCircle,
  Lightbulb,
  BookOpen,
  Zap,
  Factory,
  FlaskConical,
} from 'lucide-react';
import MathFormula from '../ui/MathFormula.tsx';

interface Modul3PdfMaterialProps {
  stepNumber?: number;
  onSelectStep?: (stepIndex: number) => void;
}

export default function Modul3PdfMaterial({
  stepNumber = 1,
  onSelectStep,
}: Modul3PdfMaterialProps) {
  // Tentukan default tab berdasarkan langkah pembelajaran
  const getInitialTab = (step: number): 'konsep' | 'katode' | 'anode' | 'reaksi' | 'industri' => {
    if (step === 2) return 'katode';
    if (step === 3) return 'anode';
    return 'konsep';
  };

  const [activeTab, setActiveTab] = useState<
    'konsep' | 'katode' | 'anode' | 'reaksi' | 'industri'
  >(getInitialTab(stepNumber));
  const [prevStep, setPrevStep] = useState(stepNumber);

  // Sinkronisasi otomatis saat langkah aktif berpindah
  if (stepNumber !== prevStep) {
    setPrevStep(stepNumber);
    setActiveTab(getInitialTab(stepNumber));
  }

  return (
    <div className="bg-white border-2 border-sky-200 rounded-3xl p-5 sm:p-7 shadow-xs space-y-6">
      {/* Header Bahan Ajar Modul 3 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-sky-100 text-sky-800">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Bahan Ajar Resmi • Modul 3 Elektrokimia</span>
          </div>
          <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
            Bahan Ajar: Sel Elektrolisis &amp; Aturan Reaksi Elektrode
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Menggunakan energi listrik arus searah (DC) untuk memicu reaksi kimia non-spontan, pemurnian logam, dan penyepuhan.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setActiveTab('anode');
            onSelectStep?.(2);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 transition-colors self-start sm:self-auto cursor-pointer"
        >
          <Zap className="w-3.5 h-3.5 text-amber-600" />
          <span>Ke Lab Virtual (Langkah 3) &darr;</span>
        </button>
      </div>

      {/* Tab Navigasi Subbab Modul 3 */}
      <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100/80 rounded-2xl border border-slate-200 text-xs font-bold">
        <button
          type="button"
          onClick={() => {
            setActiveTab('konsep');
            onSelectStep?.(0);
          }}
          className={`px-3 py-2 rounded-xl transition-all cursor-pointer ${
            activeTab === 'konsep'
              ? 'bg-white text-sky-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          ⚡ 3.1 Konsep &amp; Perbedaan
        </button>
        <button
          type="button"
          onClick={() => {
            setActiveTab('katode');
            onSelectStep?.(1);
          }}
          className={`px-3 py-2 rounded-xl transition-all cursor-pointer ${
            activeTab === 'katode'
              ? 'bg-white text-sky-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          🔵 3.2 Aturan Katode
        </button>
        <button
          type="button"
          onClick={() => {
            setActiveTab('anode');
            onSelectStep?.(2);
          }}
          className={`px-3 py-2 rounded-xl transition-all cursor-pointer ${
            activeTab === 'anode'
              ? 'bg-white text-sky-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          🔴 3.3 Aturan Anode
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('reaksi')}
          className={`px-3 py-2 rounded-xl transition-all cursor-pointer ${
            activeTab === 'reaksi'
              ? 'bg-white text-sky-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          🧪 3.4 Reaksi Larutan
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('industri')}
          className={`px-3 py-2 rounded-xl transition-all cursor-pointer ${
            activeTab === 'industri'
              ? 'bg-white text-sky-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          🏭 3.5 Industri &amp; Rangkuman
        </button>
      </div>

      {/* =========================================================================
          TAB 1: 3.1 MEMBALIK ARAH: LISTRIK MEMAKSA REAKSI NONSPONTAN
         ========================================================================= */}
      {activeTab === 'konsep' && (
        <div className="space-y-5 animate-in fade-in duration-150">
          {/* Pertanyaan Pemantik */}
          <div className="p-4 bg-amber-50/80 border border-amber-200/90 rounded-2xl flex items-start gap-3">
            <HelpCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h4 className="text-xs sm:text-sm font-extrabold text-amber-950">
                Pertanyaan Pemantik: Bagaimana Reaksi Non-spontan Dipaksa Berjalan?
              </h4>
              <p className="text-xs text-amber-900/90 leading-relaxed">
                Saat ponsel pintar diisi daya, reaksi kimia di dalam baterai dibalik. Saat sendok dilapisi perak, atom logam dipaksa mengendap pada permukaan sendok. Keduanya menggunakan arus listrik searah (DC) dari luar untuk menjalankan reaksi kimia yang tidak dapat berlangsung sendiri.
                <br />
                Pada Modul 2, reaksi seng dan tembaga <code className="font-bold">Zn + Cu²⁺ &rarr; Zn²⁺ + Cu</code> berlangsung spontan menghasilkan tegangan 1,10 V. Jika kita memasang sumber listrik DC dengan tegangan lebih besar dari 1,10 V dengan arah berlawanan, reaksi akan dibalik: <strong>tembaga larut dan seng dipaksa mengendap</strong>. Peristiwa inilah yang disebut <strong>elektrolisis</strong>.
              </p>
            </div>
          </div>

          {/* Tabel Perbandingan Sel Volta vs Sel Elektrolisis */}
          <div className="space-y-2">
            <h4 className="text-sm font-extrabold text-slate-900">
              Tabel 3.1 Perbandingan Karakteristik Sel Volta dan Sel Elektrolisis:
            </h4>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-100 text-slate-900 border-b border-slate-200">
                    <th className="p-2.5 font-bold">Karakteristik</th>
                    <th className="p-2.5 font-bold">Sel Volta (Sel Galvani)</th>
                    <th className="p-2.5 font-bold">Sel Elektrolisis</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr className="hover:bg-slate-50">
                    <td className="p-2.5 font-bold text-slate-900">Sumber Energi</td>
                    <td className="p-2.5 text-slate-700">Reaksi redoks spontan menghasilkan listrik</td>
                    <td className="p-2.5 text-sky-800 font-semibold">Memerlukan listrik DC dari catu daya luar</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-2.5 font-bold text-slate-900">Kespontanan Reaksi</td>
                    <td className="p-2.5 text-emerald-700 font-semibold">Spontan (E°sel bernilai positif)</td>
                    <td className="p-2.5 text-rose-700 font-semibold">Non-spontan (membutuhkan energi paksa)</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-2.5 font-bold text-slate-900">Anode</td>
                    <td className="p-2.5 text-slate-700">Oksidasi; kutub <strong>negatif (−)</strong></td>
                    <td className="p-2.5 text-indigo-900 font-semibold">Oksidasi; kutub <strong>positif (+)</strong></td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-2.5 font-bold text-slate-900">Katode</td>
                    <td className="p-2.5 text-slate-700">Reduksi; kutub <strong>positif (+)</strong></td>
                    <td className="p-2.5 text-indigo-900 font-semibold">Reduksi; kutub <strong>negatif (−)</strong></td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-2.5 font-bold text-slate-900">Penerapan Nyata</td>
                    <td className="p-2.5 text-slate-700">Baterai alkaline, aki saat pengosongan</td>
                    <td className="p-2.5 text-slate-700">Penyepuhan sendok, pemurnian tembaga, pengisian aki</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Konsep Kunci Polaritas */}
          <div className="p-4 bg-emerald-50/80 border border-emerald-200 rounded-2xl flex items-start gap-3">
            <Lightbulb className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs">
              <span className="font-extrabold text-emerald-950 uppercase tracking-wide block">
                Konsep Kunci: Prinsip Reaksi Tetap Sama!
              </span>
              <p className="text-emerald-900 leading-relaxed">
                Di kedua jenis sel, <strong>oksidasi SELALU terjadi di anode</strong> dan <strong>reduksi SELALU terjadi di katode</strong> (ingat prinsip <em>KRAO: Katode Reduksi, Anode Oksidasi</em>).
                <br />
                Yang berubah hanyalah <strong>tanda polaritas muatan elektrode</strong>: pada sel elektrolisis, katode dihubungkan ke kutub negatif baterai (menarik kation), dan anode dihubungkan ke kutub positif (menarik anion).
              </p>
            </div>
          </div>

          {/* Contoh Paling Sederhana: Elektrolisis Lelehan NaCl */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
            <div className="flex items-center gap-2">
              <FlaskConical className="w-4 h-4 text-sky-600" />
              <h4 className="text-xs sm:text-sm font-extrabold text-slate-900">
                Contoh Dasar: Elektrolisis Lelehan NaCl (Murni Tanpa Air)
              </h4>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Elektrolisis lelehan (cairan/leburan) garam murni adalah contoh paling sederhana karena hanya terdapat satu jenis kation (Na⁺) dan satu jenis anion (Cl⁻), tanpa adanya persaingan molekul air:
            </p>
            <div className="p-3 bg-white border border-slate-200 rounded-xl space-y-2 text-xs font-mono">
              <div className="flex items-center justify-between border-b border-slate-100 pb-1.5">
                <span className="font-bold text-sky-900">Katode (−):</span>
                <span className="text-slate-800">2Na⁺(l) + 2e⁻ &rarr; 2Na(l)</span>
                <span className="text-[11px] font-sans text-slate-500">(Logam Na cair terbentuk)</span>
              </div>
              <div className="flex items-center justify-between border-b border-slate-100 pb-1.5">
                <span className="font-bold text-amber-900">Anode (+):</span>
                <span className="text-slate-800">2Cl⁻(l) &rarr; Cl₂(g) + 2e⁻</span>
                <span className="text-[11px] font-sans text-slate-500">(Gas Cl₂ kuning kehijauan)</span>
              </div>
              <div className="flex items-center justify-between pt-0.5 font-bold text-emerald-900">
                <span>Reaksi Total:</span>
                <span>2NaCl(l) &rarr; 2Na(l) + Cl₂(g)</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 2: 3.2 ATURAN DI KATODE: SIAPA YANG MENERIMA ELEKTRON?
         ========================================================================= */}
      {activeTab === 'katode' && (
        <div className="space-y-5 animate-in fade-in duration-150">
          <div className="space-y-2">
            <h4 className="text-sm font-extrabold text-slate-900">
              3.2 Aturan Reaksi di Katode (Persaingan Kation vs Air)
            </h4>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              Pada larutan elektrolit, terdapat dua kandidat penerima elektron di katode: <strong>kation terlarut</strong> dan <strong>molekul pelarut air (H₂O)</strong>. Pemenangnya ditentukan oleh nilai potensial reduksi: <strong>spesi dengan nilai E° lebih positif lebih mudah tereduksi</strong>.
            </p>
          </div>

          {/* Aturan Praktis Katode */}
          <div className="p-4 bg-sky-50/80 border border-sky-200 rounded-2xl space-y-3">
            <span className="text-xs font-extrabold text-sky-950 uppercase tracking-wide block">
              Pedoman Praktis Menentukan Reaksi di Katode:
            </span>
            <div className="space-y-2.5 text-xs text-slate-800">
              <div className="p-3 bg-white border border-sky-100 rounded-xl space-y-1">
                <span className="font-extrabold text-rose-700 block">
                  1. Kation Golongan IA, IIA, Al³⁺, dan Mn²⁺ (Logam Aktif):
                </span>
                <p className="text-slate-600">
                  Kation-kation ini <strong>TIDAK TEREDUKSI</strong> dalam larutan air karena memiliki E° sangat negatif. Yang tereduksi adalah molekul air:
                </p>
                <div className="p-2 bg-slate-50 rounded font-mono font-bold text-sky-900 text-center">
                  <MathFormula formula="2\text{H}_2\text{O}(l) + 2e^- \rightarrow \text{H}_2(g) + 2\text{OH}^-(aq) \quad (E^\circ = -0{,}83\text{ V})" />
                </div>
                <span className="text-[11px] text-slate-500 block">
                  Ciri pengamatan: timbul gelembung gas H₂ dan larutan di sekitar katode bersifat basa (OH⁻).
                </span>
              </div>

              <div className="p-3 bg-white border border-sky-100 rounded-xl space-y-1">
                <span className="font-extrabold text-emerald-700 block">
                  2. Kation Logam Lain (Cu²⁺, Ag⁺, Ni²⁺, Zn²⁺, Fe²⁺, dll.):
                </span>
                <p className="text-slate-600">
                  Memiliki E° lebih positif daripada air sehingga <strong>kation logam tersebut yang tereduksi</strong> mengendap menjadi logam padat:
                </p>
                <div className="p-2 bg-slate-50 rounded font-mono font-bold text-emerald-900 text-center">
                  <MathFormula formula="\text{M}^{n+}(aq) + ne^- \rightarrow \text{M}(s)" />
                </div>
              </div>

              <div className="p-3 bg-white border border-sky-100 rounded-xl space-y-1">
                <span className="font-extrabold text-indigo-700 block">
                  3. Larutan Asam (Mengandung Ion H⁺):
                </span>
                <p className="text-slate-600">
                  Ion H⁺ langsung menangkap elektron membentuk gas hidrogen:
                </p>
                <div className="p-2 bg-slate-50 rounded font-mono font-bold text-indigo-900 text-center">
                  <MathFormula formula="2\text{H}^+(aq) + 2e^- \rightarrow \text{H}_2(g) \quad (E^\circ = 0{,}00\text{ V})" />
                </div>
              </div>

              <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl space-y-1 text-amber-950">
                <span className="font-extrabold block">
                  4. Pada Lelehan / Leburan Garam (Tanpa Air):
                </span>
                <p>
                  Karena tidak ada molekul pelarut air, <strong>kation apa pun (termasuk Na⁺, K⁺, Al³⁺) dipaksa tereduksi</strong> menjadi logamnya.
                </p>
              </div>
            </div>
          </div>

          {/* Penjelasan Ilmiah E° */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2 text-xs">
            <span className="font-extrabold text-slate-900 block">
              Mengapa Ion Logam Golongan Utama Kalah Berebut Elektron?
            </span>
            <p className="text-slate-700 leading-relaxed">
              Nilai <MathFormula formula="E^\circ(\text{Na}^+/\text{Na}) = -2{,}71\text{ V}" /> jauh lebih negatif daripada potensial reduksi air (<MathFormula formula="E^\circ = -0{,}83\text{ V}" />), sehingga molekul air jauh lebih mudah menerima elektron daripada Na⁺. Sebaliknya, nilai <MathFormula formula="E^\circ(\text{Cu}^{2+}/\text{Cu}) = +0{,}34\text{ V}" /> jauh lebih positif daripada air, sehingga Cu²⁺ yang berhasil tereduksi.
            </p>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 3: 3.3 ATURAN DI ANODE: SIAPA YANG MELEPAS ELEKTRON?
         ========================================================================= */}
      {activeTab === 'anode' && (
        <div className="space-y-5 animate-in fade-in duration-150">
          <div className="space-y-2">
            <h4 className="text-sm font-extrabold text-slate-900">
              3.3 Aturan Reaksi di Anode (Pengaruh Jenis Elektrode &amp; Anion)
            </h4>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              Di anode terjadi reaksi pelepasan elektron (oksidasi). Yang menentukan reaksi di anode adalah <strong>jenis material elektrode</strong> dan <strong>jenis anion dalam larutan</strong>.
            </p>
          </div>

          {/* Pembedaan Elektrode Inert vs Aktif */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 bg-slate-50 border-2 border-slate-300 rounded-2xl space-y-1">
              <span className="font-extrabold text-slate-900 block">Elektrode Inert (Pt, Karbon/Grafit, Au):</span>
              <p className="text-slate-600 leading-relaxed">
                Elektrode inert <strong>TIDAK IKUT BEREAKSI</strong>. Elektrode hanya bertindak sebagai konduktor perantara untuk mengalirkan elektron dari anion atau air ke sirkuit luar.
              </p>
            </div>
            <div className="p-3.5 bg-amber-50 border-2 border-amber-300 rounded-2xl space-y-1">
              <span className="font-extrabold text-amber-950 block">Elektrode Aktif (Cu, Ni, Ag, Fe, Zn, dll.):</span>
              <p className="text-amber-900 leading-relaxed">
                Logam elektrode itu sendiri yang <strong>IKUT TEROKSIDASI</strong> melarut menjadi kation (mis. <code className="font-bold">Cu &rarr; Cu²⁺ + 2e⁻</code>), mengabaikan anion di dalam larutan.
              </p>
            </div>
          </div>

          {/* Aturan Praktis Anode */}
          <div className="p-4 bg-sky-50/80 border border-sky-200 rounded-2xl space-y-3">
            <span className="text-xs font-extrabold text-sky-950 uppercase tracking-wide block">
              Pedoman Reaksi pada Elektrode Inert (C atau Pt):
            </span>
            <div className="space-y-2.5 text-xs text-slate-800">
              <div className="p-3 bg-white border border-sky-100 rounded-xl space-y-1">
                <span className="font-extrabold text-rose-700 block">
                  1. Sisa Asam Oksi (SO₄²⁻, NO₃⁻, PO₄³⁻):
                </span>
                <p className="text-slate-600">
                  Atom pusat pada anion oksi sudah berada pada tingkat oksidasi tertingginya sehingga <strong>TIDAK DAPAT TEROKSIDASI</strong>. Pelarut air yang teroksidasi:
                </p>
                <div className="p-2 bg-slate-50 rounded font-mono font-bold text-rose-900 text-center">
                  <MathFormula formula="2\text{H}_2\text{O}(l) \rightarrow \text{O}_2(g) + 4\text{H}^+(aq) + 4e^-" />
                </div>
                <span className="text-[11px] text-slate-500 block">
                  Ciri pengamatan: timbul gelembung gas oksigen (O₂) dan larutan di sekitar anode bersifat asam (H⁺).
                </span>
              </div>

              <div className="p-3 bg-white border border-sky-100 rounded-xl space-y-1">
                <span className="font-extrabold text-emerald-700 block">
                  2. Anion Halida (Cl⁻, Br⁻, I⁻):
                </span>
                <p className="text-slate-600">
                  Anion halida lebih mudah melepas elektron daripada air sehingga <strong>halida teroksidasi menjadi molekul gas halogen</strong>:
                </p>
                <div className="p-2 bg-slate-50 rounded font-mono font-bold text-emerald-900 text-center">
                  <MathFormula formula="2\text{X}^-(aq) \rightarrow \text{X}_2 + 2e^- \quad (\text{misal } 2\text{Cl}^- \rightarrow \text{Cl}_2 + 2e^-)" />
                </div>
              </div>

              <div className="p-3 bg-white border border-sky-100 rounded-xl space-y-1">
                <span className="font-extrabold text-indigo-700 block">
                  3. Larutan Basa (Mengandung Ion OH⁻):
                </span>
                <p className="text-slate-600">
                  Ion hidroksida langsung teroksidasi menghasilkan gas oksigen dan air:
                </p>
                <div className="p-2 bg-slate-50 rounded font-mono font-bold text-indigo-900 text-center">
                  <MathFormula formula="4\text{OH}^-(aq) \rightarrow \text{O}_2(g) + 2\text{H}_2\text{O}(l) + 4e^-" />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 4: 3.4 MENYUSUN REAKSI ELEKTROLISIS LARUTAN
         ========================================================================= */}
      {activeTab === 'reaksi' && (
        <div className="space-y-5 animate-in fade-in duration-150">
          <div className="space-y-2">
            <h4 className="text-sm font-extrabold text-slate-900">
              3.4 Langkah Sistematis Menyusun Persamaan Reaksi Elektrolisis
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 text-xs text-center font-bold">
              <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl">
                1. Tuliskan Spesi
              </div>
              <div className="p-2.5 bg-sky-50 border border-sky-200 text-sky-900 rounded-xl">
                2. Reaksi Katode
              </div>
              <div className="p-2.5 bg-indigo-50 border border-indigo-200 text-indigo-900 rounded-xl">
                3. Reaksi Anode
              </div>
              <div className="p-2.5 bg-purple-50 border border-purple-200 text-purple-900 rounded-xl">
                4. Setarakan Elektron
              </div>
              <div className="p-2.5 bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-xl">
                5. Tentukan Perubahan pH
              </div>
            </div>
          </div>

          {/* Tabel 5 Contoh Elektrolisis Larutan */}
          <div className="space-y-2">
            <span className="text-xs font-extrabold text-slate-900 block">
              Tabel 3.2 Contoh Reaksi Elektrolisis Larutan &amp; Hasil Pengamatannya:
            </span>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-100 text-slate-900 border-b border-slate-200">
                    <th className="p-2.5 font-bold">Larutan &amp; Elektrode</th>
                    <th className="p-2.5 font-bold">Reaksi di Katode (−)</th>
                    <th className="p-2.5 font-bold">Reaksi di Anode (+)</th>
                    <th className="p-2.5 font-bold">Hasil &amp; Pengamatan Teramati</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr className="hover:bg-slate-50">
                    <td className="p-2.5 font-bold text-slate-900">CuSO₄, elektrode C (inert)</td>
                    <td className="p-2.5 font-mono text-emerald-800">Cu²⁺ + 2e⁻ &rarr; Cu</td>
                    <td className="p-2.5 font-mono text-rose-800">2H₂O &rarr; O₂ + 4H⁺ + 4e⁻</td>
                    <td className="p-2.5 text-slate-700">Endapan merah tembaga; gelembung gas O₂; larutan makin asam</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-2.5 font-bold text-slate-900">Na₂SO₄, elektrode C (inert)</td>
                    <td className="p-2.5 font-mono text-sky-800">2H₂O + 2e⁻ &rarr; H₂ + 2OH⁻</td>
                    <td className="p-2.5 font-mono text-rose-800">2H₂O &rarr; O₂ + 4H⁺ + 4e⁻</td>
                    <td className="p-2.5 text-slate-700">Gelembung gas H₂ dan O₂ (penguraian air: 2H₂O &rarr; 2H₂ + O₂)</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-2.5 font-bold text-slate-900">NaCl pekat, elektrode C</td>
                    <td className="p-2.5 font-mono text-sky-800">2H₂O + 2e⁻ &rarr; H₂ + 2OH⁻</td>
                    <td className="p-2.5 font-mono text-amber-800">2Cl⁻ &rarr; Cl₂ + 2e⁻</td>
                    <td className="p-2.5 text-slate-700">Gas H₂ dan gas Cl₂; larutan di sekitar katode bersifat basa</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-2.5 font-bold text-slate-900">KI, elektrode C (inert)</td>
                    <td className="p-2.5 font-mono text-sky-800">2H₂O + 2e⁻ &rarr; H₂ + 2OH⁻</td>
                    <td className="p-2.5 font-mono text-amber-800">2I⁻ &rarr; I₂ + 2e⁻</td>
                    <td className="p-2.5 text-slate-700">Katode merah muda (PP); anode cairan cokelat I₂ (biru dg amilum)</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-2.5 font-bold text-slate-900">CuSO₄, anode aktif Cu</td>
                    <td className="p-2.5 font-mono text-emerald-800">Cu²⁺ + 2e⁻ &rarr; Cu</td>
                    <td className="p-2.5 font-mono text-emerald-800">Cu &rarr; Cu²⁺ + 2e⁻</td>
                    <td className="p-2.5 text-slate-700">Batang anode Cu menipis; katode Cu menebal; konsentrasi ion Cu²⁺ tetap</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Tiga Representasi Terhubung CuSO4 elektrode C */}
          <div className="p-4 bg-indigo-50/70 border border-indigo-200 rounded-2xl space-y-2">
            <span className="text-xs font-extrabold text-indigo-950 block">
              Tiga Representasi Terhubung: Elektrolisis Larutan CuSO₄ Elektrode Grafit (C)
            </span>
            <p className="text-xs text-slate-700 leading-relaxed">
              Katode ditutupi endapan tembaga merah dan anode mengeluarkan gelembung gas <em>(makroskopik)</em>; ion Cu²⁺ menang berebut elektron di katode dan molekul air melepaskan elektron di permukaan anode <em>(submikroskopik)</em>; keduanya dirangkum dalam reaksi sel total:
            </p>
            <div className="p-2.5 bg-white rounded-xl border border-indigo-100 text-center font-bold text-xs text-indigo-950 font-mono">
              <MathFormula formula="2\text{Cu}^{2+}(aq) + 2\text{H}_2\text{O}(l) \rightarrow 2\text{Cu}(s) + \text{O}_2(g) + 4\text{H}^+(aq)" />
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 5: 3.5 ELEKTROLISIS DALAM INDUSTRI & RANGKUMAN
         ========================================================================= */}
      {activeTab === 'industri' && (
        <div className="space-y-5 animate-in fade-in duration-150">
          <div className="space-y-2">
            <h4 className="text-sm font-extrabold text-slate-900">
              3.5 Penerapan Elektrolisis dalam Industri dan Kehidupan Nyata
            </h4>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              Elektrolisis memegang peranan krusial dalam manufaktur kimia modern, pemurnian logam berharga, dan teknologi pelapisan:
            </p>
          </div>

          {/* Tabel Penerapan Industri */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-100 text-slate-900 border-b border-slate-200">
                  <th className="p-2.5 font-bold">Penerapan Industri</th>
                  <th className="p-2.5 font-bold">Prinsip &amp; Persamaan Reaksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr className="hover:bg-slate-50">
                  <td className="p-2.5 font-bold text-slate-900">1. Industri Klor-Alkali</td>
                  <td className="p-2.5 text-slate-700">
                    Elektrolisis larutan NaCl menghasilkan gas Cl₂, gas H₂, dan larutan basa NaOH:<br />
                    <code className="font-mono text-sky-900 font-bold">2NaCl + 2H₂O &rarr; 2NaOH + Cl₂ + H₂</code>
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="p-2.5 font-bold text-slate-900">2. Pemurnian Tembaga</td>
                  <td className="p-2.5 text-slate-700">
                    Anode Cu tak murni larut sebagai Cu²⁺, Cu murni mengendap di katode. Pengotor logam mulia (Ag, Au, Pt) jatuh sebagai <strong>lumpur anode</strong> bernilai ekonomis tinggi.
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="p-2.5 font-bold text-slate-900">3. Penyepuhan (Electroplating)</td>
                  <td className="p-2.5 text-slate-700">
                    Benda yang dilapisi dijadikan <strong>katode</strong>, logam pelapis sebagai <strong>anode</strong>. Anode: Ag &rarr; Ag⁺ + e⁻; Katode: Ag⁺ + e⁻ &rarr; Ag.
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="p-2.5 font-bold text-slate-900">4. Produksi Aluminium (Hall–Héroult)</td>
                  <td className="p-2.5 text-slate-700">
                    Al₂O₃ dilarutkan dalam lelehan kriolit (Na₃AlF₆). Katode: Al³⁺ + 3e⁻ &rarr; Al; Anode karbon: C + 2O²⁻ &rarr; CO₂ + 4e⁻. Total: <code className="font-mono text-indigo-900 font-bold">2Al₂O₃ + 3C &rarr; 4Al + 3CO₂</code>.
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="p-2.5 font-bold text-slate-900">5. Pengisian Aki</td>
                  <td className="p-2.5 text-slate-700">
                    Arus DC dari alternator/charger membalik reaksi pengosongan sehingga endapan PbSO₄ di kedua elektrode kembali diubah menjadi Pb dan PbO₂.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Mengapa Logam Aluminium Tidak Dibuat dari Larutan Garamnya? */}
          <div className="p-4 bg-amber-50/80 border border-amber-200 rounded-2xl flex items-start gap-3">
            <Factory className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs">
              <span className="font-extrabold text-amber-950 block">
                Mengapa Aluminium Tidak Dielektrolisis dari Larutan Garamnya?
              </span>
              <p className="text-amber-900 leading-relaxed">
                Karena pada larutan berair, nilai E° reduksi air (−0,83 V) jauh lebih positif daripada ion Al³⁺ (−1,66 V). Akibatnya, molekul air yang tereduksi menghasilkan gas H₂, bukan logam aluminium. Oleh karena itu, industri Hall–Héroult harus meleburkan bauksit murni dalam kriolit lelehan tanpa pelarut air.
              </p>
            </div>
          </div>

          {/* Rangkuman Konsep Inti Modul 3 */}
          <div className="p-4 bg-sky-50/90 border border-sky-200 rounded-2xl space-y-2">
            <span className="text-xs font-extrabold text-sky-950 uppercase tracking-wide block">
              📌 Rangkuman Konsep Inti Modul 3
            </span>
            <ul className="text-xs text-sky-900 space-y-1.5 list-disc list-inside leading-relaxed">
              <li><strong>Elektrolisis</strong> menggunakan energi listrik arus searah (DC) untuk memaksa reaksi redoks non-spontan; oksidasi tetap di anode, reduksi tetap di katode.</li>
              <li><strong>Reaksi di Katode:</strong> Kation logam aktif (IA, IIA, Al, Mn) tidak tereduksi di larutan (air yang tereduksi); kation logam lain tereduksi menjadi endapan logam.</li>
              <li><strong>Reaksi di Anode:</strong> Jika anode inert (C, Pt), sisa asam oksi tidak teroksidasi (air yang teroksidasi), sedangkan halida teroksidasi menjadi halogen X₂. Jika anode aktif, logam anode itu sendiri yang larut.</li>
              <li><strong>Penerapan:</strong> Elektrolisis digunakan luas untuk menghasilkan gas kimia murni (klor-alkali), memurnikan tembaga, mengekstraksi aluminium, dan menyepuh perhiasan.</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
