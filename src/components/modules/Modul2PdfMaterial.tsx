import { useState } from 'react';
import {
  Sparkles,
  HelpCircle,
  Lightbulb,
  BookOpen,
  Zap,
  Battery,
  ChevronDown,
  ChevronUp,
  Layers,
} from 'lucide-react';
import MathFormula from '../ui/MathFormula.tsx';

interface Modul2PdfMaterialProps {
  stepNumber?: number;
  isSimulationStep?: boolean;
}

export default function Modul2PdfMaterial({
  stepNumber = 1,
  isSimulationStep = false,
}: Modul2PdfMaterialProps) {
  // Subtab yang aktif
  const [activeTab, setActiveTab] = useState<
    'daniell' | 'notasi' | 'deret' | 'hitung' | 'teknologi'
  >(stepNumber === 2 ? 'deret' : 'daniell');

  // Pada langkah simulasi (Langkah 3), materi dapat diciutkan/dibuka agar simulasi tetap di posisi utama
  const [isCollapsed, setIsCollapsed] = useState(isSimulationStep);
  const [prevStep, setPrevStep] = useState(stepNumber);

  // Sesuaikan tab otomatis saat langkah berubah (Langkah 1 -> daniell, Langkah 2 -> deret)
  if (stepNumber !== prevStep) {
    setPrevStep(stepNumber);
    setActiveTab(stepNumber === 2 ? 'deret' : 'daniell');
    setIsCollapsed(isSimulationStep);
  }

  return (
    <div className="bg-white border-2 border-sky-200 rounded-3xl p-5 sm:p-7 shadow-xs space-y-6">
      {/* Header Bahan Ajar Modul 2 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-sky-100 text-sky-800">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Bahan Ajar Resmi • Modul 2 Elektrokimia</span>
          </div>
          <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
            Bahan Ajar: Sel Volta &amp; Potensial Sel Standar
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Mengubah energi kimia reaksi redoks spontan menjadi arus listrik terukur dan prinsip kerja baterai.
          </p>
        </div>

        {/* Tombol Ciutkan/Buka jika di Langkah Simulasi */}
        {isSimulationStep && (
          <button
            type="button"
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200 transition-colors self-start sm:self-auto cursor-pointer"
          >
            <span>{isCollapsed ? 'Buka Teori PDF' : 'Ciutkan Teori'}</span>
            {isCollapsed ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
          </button>
        )}
      </div>

      {/* Jika dalam mode ciut di langkah simulasi, tampilkan preview singkat */}
      {isCollapsed && isSimulationStep ? (
        <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-between gap-3 text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-amber-500 shrink-0" />
            <span>
              Bahan ajar teori Modul 2 disembunyikan agar Anda dapat fokus menjalankan simulasi. Klik tombol di atas untuk membuka referensi rumus dan deret Volta.
            </span>
          </div>
          <button
            type="button"
            onClick={() => setIsCollapsed(false)}
            className="font-bold text-sky-600 hover:text-sky-700 whitespace-nowrap cursor-pointer"
          >
            Lihat Materi &rarr;
          </button>
        </div>
      ) : (
        <>
          {/* Tab Navigasi Subbab Modul 2 */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100/80 rounded-2xl border border-slate-200 text-xs font-bold">
            <button
              type="button"
              onClick={() => setActiveTab('daniell')}
              className={`px-3 py-2 rounded-xl transition-all cursor-pointer ${
                activeTab === 'daniell'
                  ? 'bg-white text-sky-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              🔋 2.1 Sel Daniell
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('notasi')}
              className={`px-3 py-2 rounded-xl transition-all cursor-pointer ${
                activeTab === 'notasi'
                  ? 'bg-white text-sky-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              ⚡ 2.2 Aliran &amp; Notasi
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('deret')}
              className={`px-3 py-2 rounded-xl transition-all cursor-pointer ${
                activeTab === 'deret'
                  ? 'bg-white text-sky-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              📊 2.3 Deret Volta &amp; E°
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('hitung')}
              className={`px-3 py-2 rounded-xl transition-all cursor-pointer ${
                activeTab === 'hitung'
                  ? 'bg-white text-sky-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              🧮 2.4 Perhitungan E°sel
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('teknologi')}
              className={`px-3 py-2 rounded-xl transition-all cursor-pointer ${
                activeTab === 'teknologi'
                  ? 'bg-white text-sky-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              📱 2.5 Baterai &amp; Rangkuman
            </button>
          </div>

          {/* =========================================================================
              TAB 1: 2.1 DARI REAKSI LANGSUNG KE SEL DANIELL
             ========================================================================= */}
          {activeTab === 'daniell' && (
            <div className="space-y-5 animate-in fade-in duration-150">
              {/* Pertanyaan Pemantik */}
              <div className="pixel-chemistry-warning p-4 bg-amber-50/80 border border-amber-200/90 rounded-2xl flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="text-xs sm:text-sm font-extrabold text-amber-950">
                    Pertanyaan Pemantik: Mengapa Baterai Bisa Menghasilkan Listrik?
                  </h4>
                  <p className="text-xs text-amber-900/90 leading-relaxed">
                    Baterai senter dapat menyalakan lampu tanpa dicolokkan ke stopkontak. Dari mana listriknya? Jawabannya ada pada reaksi redoks spontan: elektron yang dilepaskan satu zat dipaksa melewati kawat penghantar sebelum diterima zat lain.
                    <br />
                    Pada Modul 1, ketika logam Zn dicelupkan langsung ke dalam larutan CuSO₄, elektron berpindah langsung dan hanya menghasilkan panas (kalor). <strong>Bagaimana caranya agar energi tersebut dapat diubah menjadi listrik yang bermanfaat?</strong>
                  </p>
                </div>
              </div>

              {/* Solusi & Susunan Sel Daniell */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-sky-600" />
                  <h4 className="text-sm font-extrabold text-slate-900">
                    Solusi: Memisahkan Dua Setengah Reaksi (Sel Daniell)
                  </h4>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  Caranya adalah dengan <strong>memisahkan kedua setengah reaksi di dua tempat terpisah</strong>:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                    <span className="font-extrabold text-slate-900 block">1. Setengah Sel Anode:</span>
                    <p className="text-slate-600">
                      Batang logam <strong>Zn</strong> dicelupkan ke dalam larutan <strong>ZnSO₄</strong> (tempat terjadinya reaksi oksidasi).
                    </p>
                  </div>
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                    <span className="font-extrabold text-slate-900 block">2. Setengah Sel Katode:</span>
                    <p className="text-slate-600">
                      Batang logam <strong>Cu</strong> dicelupkan ke dalam larutan <strong>CuSO₄</strong> (tempat terjadinya reaksi reduksi).
                    </p>
                  </div>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Kedua elektrode logam dihubungkan kawat luar dengan voltmeter, dan kedua larutan dihubungkan oleh <strong>jembatan garam</strong>. Susunan rangkaian sel volta klasik ini disebut <strong>Sel Daniell</strong>.
                </p>
              </div>

              {/* Diagram Skematis Sel Daniell */}
              <div className="p-4 bg-sky-50/60 border border-sky-200 rounded-2xl space-y-3">
                <span className="text-xs font-extrabold text-sky-900 block">
                  Gambar 2.1 Skema Sel Daniell (Sel Volta Zn–Cu pada Kondisi Standar):
                </span>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-6 py-2">
                  {/* Ilustrasi Kotak Sel Daniell */}
                  <div className="pixel-daniell-figure w-full max-w-md bg-white border border-sky-300 rounded-xl p-4 shadow-2xs space-y-3 text-center">
                    <div className="flex items-center justify-between gap-2 px-2 text-xs font-extrabold">
                      <span className="pixel-daniell-electron flex items-center gap-1">
                        &larr; Aliran Elektron (e⁻)
                      </span>
                      <span className="px-2.5 py-0.5 rounded-md bg-amber-100 text-amber-900 border border-amber-300">
                        Voltmeter: 1,10 V
                      </span>
                    </div>

                    {/* Sketsa Bejana */}
                    <div className="grid grid-cols-2 gap-3 pt-2">
                      <div className="pixel-daniell-anode border-2 border-slate-300 bg-slate-100/70 rounded-lg p-2.5 space-y-1">
                        <span className="text-[11px] font-extrabold text-slate-800 block">Anode (−): Zn</span>
                        <div className="h-10 bg-slate-300 rounded flex items-center justify-center text-[10px] font-mono text-slate-700">
                          Batang Zn
                        </div>
                        <span className="text-[10px] text-slate-500 block">Larutan ZnSO₄ (Zn²⁺)</span>
                        <span className="text-[10px] font-bold text-rose-700 block">Massa Menipis</span>
                      </div>
                      <div className="pixel-daniell-cathode border-2 border-amber-300 bg-amber-50/50 rounded-lg p-2.5 space-y-1">
                        <span className="text-[11px] font-extrabold text-amber-900 block">Katode (+): Cu</span>
                        <div className="h-10 bg-amber-600 rounded flex items-center justify-center text-[10px] font-mono text-white">
                          Batang Cu
                        </div>
                        <span className="text-[10px] text-sky-600 block">Larutan CuSO₄ (Cu²⁺)</span>
                        <span className="text-[10px] font-bold text-emerald-700 block">Massa Menebal</span>
                      </div>
                    </div>
                    <div className="pixel-daniell-salt-bridge p-2 bg-slate-50 border border-dashed border-slate-300 rounded text-xs font-semibold">
                      Jembatan Garam (KNO₃ / KCl) Menghubungkan Kedua Larutan
                    </div>
                  </div>
                </div>
              </div>

              {/* Konsep Kunci */}
              <div className="p-4 bg-emerald-50/80 border border-emerald-200 rounded-2xl flex items-start gap-3">
                <Lightbulb className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="text-xs font-extrabold text-emerald-950 uppercase tracking-wide block">
                    Konsep Kunci Sel Volta
                  </span>
                  <ul className="text-xs text-emerald-900 space-y-1 list-disc list-inside leading-relaxed">
                    <li><strong>Anode</strong> adalah elektrode tempat terjadinya <strong>oksidasi</strong> (kutub negatif pada sel volta).</li>
                    <li><strong>Katode</strong> adalah elektrode tempat terjadinya <strong>reduksi</strong> (kutub positif pada sel volta).</li>
                    <li><strong>Elektron selalu mengalir</strong> di kawat penghantar dari <strong>anode menuju katode</strong>.</li>
                    <li><strong>Jembatan garam</strong> menghubungkan kedua larutan agar ion dapat bergerak dan muatan listrik tetap netral seimbang. <em>Tanpa jembatan garam, arus listrik seketika berhenti.</em></li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* =========================================================================
              TAB 2: 2.2 ALIRAN MUATAN DAN NOTASI SEL
             ========================================================================= */}
          {activeTab === 'notasi' && (
            <div className="space-y-5 animate-in fade-in duration-150">
              <div className="space-y-2">
                <h4 className="text-sm font-extrabold text-slate-900">
                  2.2 Aliran Muatan dan Peran Jembatan Garam
                </h4>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  Terdapat perbedaan mendasar antara pembawa muatan di kawat dan di larutan:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 bg-sky-50 border border-sky-100 rounded-xl space-y-1">
                    <span className="font-extrabold text-sky-950 block">⚡ Di Kawat Penghantar Luar:</span>
                    <p className="text-slate-700">
                      Muatan listrik dibawa oleh partikel <strong>elektron</strong> (mengalir dari kutub negatif anode ke kutub positif katode).
                    </p>
                  </div>
                  <div className="p-3 bg-teal-50 border border-teal-100 rounded-xl space-y-1">
                    <span className="font-extrabold text-teal-950 block">🧪 Di Dalam Larutan Elektrolit:</span>
                    <p className="text-slate-700">
                      Muatan listrik dibawa oleh pergerakan partikel <strong>ion</strong> (kation dan anion).
                    </p>
                  </div>
                </div>
              </div>

              {/* Mengapa Butuh Jembatan Garam */}
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2">
                <span className="text-xs font-extrabold text-slate-900 block">
                  Bagaimana Jembatan Garam Menyeimbangkan Muatan?
                </span>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Di sisi anode, ion Zn²⁺ terus bertambah akibat oksidasi sehingga larutan menjadi <strong>kelebihan muatan positif</strong>. Di sisi katode, ion Cu²⁺ terus berkurang karena tereduksi menjadi endapan sehingga larutan <strong>kekurangan muatan positif</strong> (kelebihan ion SO₄²⁻).
                </p>
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 font-medium">
                  <strong>Jembatan garam menyeimbangkan keduanya:</strong>
                  <ul className="list-disc list-inside mt-1 space-y-0.5">
                    <li><strong>Anion</strong> (seperti Cl⁻ atau NO₃⁻) bergerak ke arah <strong>anode</strong> untuk menetralkan kelebihan Zn²⁺.</li>
                    <li><strong>Kation</strong> (seperti K⁺ atau Na⁺) bergerak ke arah <strong>katode</strong> untuk menggantikan Cu²⁺ yang mengendap.</li>
                  </ul>
                </div>
              </div>

              {/* Notasi Sel Volta */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-sky-600" />
                  <h4 className="text-sm font-extrabold text-slate-900">
                    Kaidah Penulisan Notasi Sel (Diagram Sel)
                  </h4>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  Para ilmuwan meringkas susunan rangkaian sel volta dengan notasi standar internasional:
                </p>

                <div className="p-3.5 bg-indigo-50/80 border border-indigo-200 rounded-2xl space-y-2">
                  <span className="text-xs font-extrabold text-indigo-950 block">
                    Format Standar Notasi Sel:
                  </span>
                  <div className="text-center py-2 bg-white rounded-xl border border-indigo-100 shadow-2xs font-mono font-bold text-sm text-indigo-900">
                    <MathFormula formula="\text{Anode}(s) \mid \text{Ion Anode}(aq) \parallel \text{Ion Katode}(aq) \mid \text{Katode}(s)" />
                  </div>
                  <div className="text-xs text-slate-700 space-y-1">
                    <p>• <strong>Anode</strong> selalu ditulis di sisi kiri, sedangkan <strong>katode</strong> di sisi kanan.</p>
                    <p>• Garis tunggal (<code className="px-1 py-0.5 bg-indigo-100 rounded text-indigo-900 font-bold">|</code>) memisahkan fase yang berbeda (padat dan larutan).</p>
                    <p>• Garis ganda (<code className="px-1 py-0.5 bg-indigo-100 rounded text-indigo-900 font-bold">||</code>) menyatakan jembatan garam.</p>
                    <p className="font-semibold text-indigo-900 pt-1">
                      Contoh Sel Daniell: <code className="bg-indigo-100 px-2 py-0.5 rounded font-bold">Zn(s) | Zn²⁺(aq) || Cu²⁺(aq) | Cu(s)</code>
                    </p>
                  </div>
                </div>
              </div>

              {/* Tabel Ringkasan Komponen Sel */}
              <div className="space-y-2">
                <span className="text-xs font-extrabold text-slate-900 block">
                  Tabel 2.1 Ringkasan Bagian Sel Volta dan Fungsinya:
                </span>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-100 text-slate-900 border-b border-slate-200">
                        <th className="p-2.5 font-bold">Bagian Sel</th>
                        <th className="p-2.5 font-bold">Fungsi Utama</th>
                        <th className="p-2.5 font-bold">Arah Aliran / Keterangan</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      <tr className="hover:bg-slate-50">
                        <td className="p-2.5 font-bold text-slate-900">Anode (Zn)</td>
                        <td className="p-2.5 text-slate-700">Tempat berlangsungnya reaksi oksidasi</td>
                        <td className="p-2.5 text-rose-700 font-semibold">Kutub negatif (−); massa elektrode berkurang</td>
                      </tr>
                      <tr className="hover:bg-slate-50">
                        <td className="p-2.5 font-bold text-slate-900">Katode (Cu)</td>
                        <td className="p-2.5 text-slate-700">Tempat berlangsungnya reaksi reduksi</td>
                        <td className="p-2.5 text-emerald-700 font-semibold">Kutub positif (+); massa elektrode bertambah</td>
                      </tr>
                      <tr className="hover:bg-slate-50">
                        <td className="p-2.5 font-bold text-slate-900">Kawat Luar</td>
                        <td className="p-2.5 text-slate-700">Jalur aliran partikel elektron bebas</td>
                        <td className="p-2.5 text-sky-700 font-semibold">Mengalir dari anode menuju katode</td>
                      </tr>
                      <tr className="hover:bg-slate-50">
                        <td className="p-2.5 font-bold text-slate-900">Jembatan Garam</td>
                        <td className="p-2.5 text-slate-700">Menetralkan muatan listrik kedua larutan</td>
                        <td className="p-2.5 text-amber-800 font-semibold">Anion ke anode, kation ke katode</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* =========================================================================
              TAB 3: 2.3 POTENSIAL ELEKTRODE STANDAR (E°) & DERET VOLTA
             ========================================================================= */}
          {activeTab === 'deret' && (
            <div className="space-y-5 animate-in fade-in duration-150">
              {/* Pertanyaan Pemantik */}
              <div className="pixel-chemistry-warning p-4 bg-amber-50/80 border border-amber-200/90 rounded-2xl flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="text-xs sm:text-sm font-extrabold text-amber-950">
                    Pertanyaan Pemantik: Siapa yang Menjadi Anode dan Katode?
                  </h4>
                  <p className="text-xs text-amber-900/90 leading-relaxed">
                    Mengapa Zn selalu menjadi anode ketika dipasangkan dengan Cu? Mengapa Cu tidak bereaksi dengan asam klorida encer sedangkan Zn langsung bereaksi hebat mengeluarkan gelembung gas?
                  </p>
                </div>
              </div>

              {/* Definisi E° dan SHE */}
              <div className="space-y-2">
                <h4 className="text-sm font-extrabold text-slate-900">
                  Potensial Reduksi Standar (E°) &amp; Acuan SHE
                </h4>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  Kecenderungan suatu spesi untuk menarik dan menerima elektron dinyatakan dengan <strong>potensial reduksi standar (E°)</strong>. Nilai ini tidak dapat diukur sendiri secara mutlak, sehingga diukur terhadap elektrode acuan standar, yaitu <strong>Standard Hydrogen Electrode (SHE)</strong> yang disepakati bernilai <strong>0,00 V</strong>.
                </p>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs space-y-1">
                  <span className="font-extrabold text-slate-900 block">Kondisi Standar Pengukuran:</span>
                  <p className="text-slate-600">
                    Konsentrasi ion <strong>1 M</strong>, tekanan gas <strong>1 atm</strong>, dan suhu <strong>25 °C (298 K)</strong>.
                  </p>
                  <div className="font-mono text-sky-800 font-bold pt-1">
                    <MathFormula formula="2\text{H}^+(aq, 1\text{ M}) + 2e^- \rightarrow \text{H}_2(g, 1\text{ atm}) \quad (E^\circ = 0{,}00\text{ V})" />
                  </div>
                </div>
              </div>

              {/* Skala Deret Volta */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-sky-600" />
                  <h4 className="text-sm font-extrabold text-slate-900">
                    Gambar 2.2 Skala Potensial Reduksi Standar &amp; Deret Volta
                  </h4>
                </div>
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
                  <p className="text-xs text-slate-600">
                    Berikut adalah skala urutan E° beberapa pasangan redoks penting dari atas (paling positif) ke bawah (paling negatif):
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Visual Tangga E° */}
                    <div className="bg-white border border-slate-200 rounded-xl p-3 space-y-1.5 font-mono text-xs shadow-2xs">
                      <div className="flex items-center justify-between p-1.5 bg-emerald-50 text-emerald-950 rounded border border-emerald-200 font-bold">
                        <span>Ag⁺ / Ag</span>
                        <span className="text-emerald-700">+0,80 V</span>
                      </div>
                      <div className="flex items-center justify-between p-1.5 bg-emerald-50/60 text-emerald-900 rounded border border-emerald-100 font-bold">
                        <span>Cu²⁺ / Cu</span>
                        <span className="text-emerald-600">+0,34 V</span>
                      </div>
                      <div className="flex items-center justify-between p-1.5 bg-sky-100 text-sky-950 rounded border border-sky-300 font-extrabold">
                        <span>2H⁺ / H₂ (SHE Acuan)</span>
                        <span className="text-sky-800">0,00 V</span>
                      </div>
                      <div className="flex items-center justify-between p-1.5 bg-amber-50/60 text-amber-900 rounded border border-amber-100 font-bold">
                        <span>Fe²⁺ / Fe</span>
                        <span className="text-amber-700">−0,44 V</span>
                      </div>
                      <div className="flex items-center justify-between p-1.5 bg-amber-50 text-amber-950 rounded border border-amber-200 font-bold">
                        <span>Zn²⁺ / Zn</span>
                        <span className="text-amber-800">−0,76 V</span>
                      </div>
                      <div className="flex items-center justify-between p-1.5 bg-rose-50/60 text-rose-900 rounded border border-rose-100 font-bold">
                        <span>Al³⁺ / Al</span>
                        <span className="text-rose-700">−1,66 V</span>
                      </div>
                      <div className="flex items-center justify-between p-1.5 bg-rose-50 text-rose-950 rounded border border-rose-200 font-bold">
                        <span>Mg²⁺ / Mg</span>
                        <span className="text-rose-800">−2,37 V</span>
                      </div>
                      <div className="flex items-center justify-between p-1.5 bg-rose-100 text-rose-950 rounded border border-rose-300 font-extrabold">
                        <span>Li⁺ / Li</span>
                        <span className="text-rose-900">−3,04 V</span>
                      </div>
                    </div>

                    {/* Panduan Membaca Skala */}
                    <div className="flex flex-col justify-between gap-3 text-xs">
                      <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl space-y-1">
                        <span className="font-extrabold text-emerald-950 block">
                          &uarr; Makin Positif Nilai E° (Ke Atas):
                        </span>
                        <p className="text-emerald-900">
                          Spesi ion makin mudah menarik elektron dan tereduksi. Bertindak sebagai <strong>Oksidator Kuat</strong> (menjadi katode).
                        </p>
                      </div>

                      <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl space-y-1">
                        <span className="font-extrabold text-rose-950 block">
                          &darr; Makin Negatif Nilai E° (Ke Bawah):
                        </span>
                        <p className="text-rose-900">
                          Logam makin mudah melepas elektron dan teroksidasi. Bertindak sebagai <strong>Reduktor Kuat</strong> (menjadi anode).
                        </p>
                      </div>

                      <div className="p-3 bg-sky-50 border border-sky-200 rounded-xl text-sky-950 font-medium">
                        <strong>Urutan Deret Volta Lengkap:</strong>
                        <p className="font-mono text-[11px] mt-1 font-bold">
                          Li - K - Ba - Ca - Na - Mg - Al - Mn - Zn - Cr - Fe - Ni - Sn - Pb - (H) - Cu - Hg - Ag - Pt - Au
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Konsep Kunci E° Tidak Dikalikan Koefisien */}
              <div className="p-4 bg-amber-50/90 border border-amber-300 rounded-2xl flex items-start gap-3">
                <Lightbulb className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                <div className="space-y-1 text-xs text-amber-950">
                  <span className="font-extrabold uppercase tracking-wide block">
                    Konsep Kunci Penting: E° Sifat Intensif
                  </span>
                  <p className="leading-relaxed">
                    <strong>Nilai E° TIDAK PERNAH dikalikan koefisien reaksi.</strong>
                    <br />
                    Meskipun reaksi dikalikan 2 atau 3 untuk menyetarakan elektron, nilai potensial reduksi standarnya tetap sama.
                    <br />
                    <em>Contoh:</em> <code className="bg-amber-100 px-1 py-0.5 rounded font-bold">2Ag⁺ + 2e⁻ &rarr; 2Ag</code> tetap bernilai <strong>E° = +0,80 V</strong> (bukan +1,60 V).
                  </p>
                </div>
              </div>

              {/* Tiga Representasi Terhubung: Mengapa Cu Tidak Bereaksi dengan HCl? */}
              <div className="p-4 bg-indigo-50/70 border border-indigo-200 rounded-2xl space-y-2">
                <span className="text-xs font-extrabold text-indigo-950 block">
                  Tiga Representasi Terhubung: Reaksi Logam dengan Asam Klorida (HCl)
                </span>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Logam <strong>Zn</strong> bereaksi spontan dengan larutan HCl encer sambil menghasilkan gelembung gas <em>(makroskopik)</em> karena atom Zn memiliki kecenderungan melepas elektron lebih besar daripada gas H₂ <em>(submikroskopik)</em>. Hal ini tercermin dari nilai <MathFormula formula="E^\circ(\text{Zn}^{2+}/\text{Zn}) = -0{,}76\text{ V}" /> yang lebih negatif dibandingkan <MathFormula formula="E^\circ(2\text{H}^+/\text{H}_2) = 0{,}00\text{ V}" /> <em>(simbolik)</em>.
                  <br />
                  Sebaliknya, kepingan <strong>Cu</strong> tidak bereaksi dengan asam klorida karena <MathFormula formula="E^\circ(\text{Cu}^{2+}/\text{Cu}) = +0{,}34\text{ V}" /> lebih positif daripada hidrogen sehingga ion H⁺ tidak mampu mengoksidasi Cu.
                </p>
              </div>
            </div>
          )}

          {/* =========================================================================
              TAB 4: 2.4 MENGHITUNG E°SEL & MEMPREDIKSI SPONTANITAS
             ========================================================================= */}
          {activeTab === 'hitung' && (
            <div className="space-y-5 animate-in fade-in duration-150">
              <div className="space-y-2">
                <h4 className="text-sm font-extrabold text-slate-900">
                  2.4 Rumus Menghitung Potensial Sel Standar (E°sel)
                </h4>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  Elektrode dengan nilai E° lebih besar (lebih positif) selalu bertindak sebagai <strong>katode</strong> (mengalami reduksi), dan elektrode dengan nilai E° lebih kecil (lebih negatif) bertindak sebagai <strong>anode</strong> (mengalami oksidasi):
                </p>

                <div className="p-4 bg-sky-50 border-2 border-sky-300 rounded-2xl text-center space-y-2">
                  <span className="text-xs font-extrabold text-sky-900 uppercase tracking-wide block">
                    Rumus Potensial Sel Standar:
                  </span>
                  <div className="text-lg sm:text-xl font-bold font-mono text-sky-950">
                    <MathFormula formula="E^\circ_{\text{sel}} = E^\circ_{\text{katode}} - E^\circ_{\text{anode}}" />
                  </div>
                </div>
              </div>

              {/* Aturan Membaca Hasil */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl space-y-1">
                  <span className="font-extrabold text-emerald-950 block">
                    ✅ E°sel Bernilai Positif (&gt; 0):
                  </span>
                  <p className="text-emerald-900 leading-relaxed">
                    Reaksi berlangsung <strong>SPONTAN</strong>. Sel volta menghasilkan arus listrik terukur pada voltmeter dan lampu dapat menyala.
                  </p>
                </div>
                <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-xl space-y-1">
                  <span className="font-extrabold text-rose-950 block">
                    ❌ E°sel Bernilai Negatif (&le; 0):
                  </span>
                  <p className="text-rose-900 leading-relaxed">
                    Reaksi berlangsung <strong>TIDAK SPONTAN</strong>. Reaksi tidak dapat berjalan sendiri (reaksi arah sebaliknya yang berlangsung spontan).
                  </p>
                </div>
              </div>

              {/* Tiga Contoh Soal Terbimbing dari Bahan Ajar */}
              <div className="space-y-3">
                <h4 className="text-xs sm:text-sm font-extrabold text-slate-900">
                  Contoh Soal Terbimbing Bahan Ajar Modul 2:
                </h4>

                {/* Contoh 1 */}
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-md bg-sky-100 text-sky-800 font-extrabold">
                      Contoh 1
                    </span>
                    <span className="font-bold text-slate-900">Pasangan Sel Volta Zn–Cu</span>
                  </div>
                  <p className="text-slate-700">
                    Diketahui: E° Cu²⁺/Cu = +0,34 V dan E° Zn²⁺/Zn = −0,76 V.
                  </p>
                  <div className="p-3 bg-white border border-slate-200 rounded-xl font-mono text-slate-900 space-y-1">
                    <p>• Karena E° Cu (+0,34 V) &gt; E° Zn (−0,76 V), maka Cu = <strong>Katode</strong> dan Zn = <strong>Anode</strong>.</p>
                    <p>• E°sel = E°katode − E°anode = (+0,34) − (−0,76) = <strong>+1,10 V</strong></p>
                    <p className="text-emerald-700 font-bold">
                      &rarr; Kesimpulan: E°sel bernilai positif (+1,10 V) sehingga reaksi berlangsung <strong>SPONTAN</strong>.
                    </p>
                  </div>
                </div>

                {/* Contoh 2 */}
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-md bg-sky-100 text-sky-800 font-extrabold">
                      Contoh 2
                    </span>
                    <span className="font-bold text-slate-900">Pasangan Sel Volta Cu–Ag</span>
                  </div>
                  <p className="text-slate-700">
                    Diketahui: E° Ag⁺/Ag = +0,80 V dan E° Cu²⁺/Cu = +0,34 V.
                  </p>
                  <div className="p-3 bg-white border border-slate-200 rounded-xl font-mono text-slate-900 space-y-1">
                    <p>• Karena E° Ag (+0,80 V) &gt; E° Cu (+0,34 V), maka Ag = <strong>Katode</strong> dan Cu = <strong>Anode</strong>.</p>
                    <p>• E°sel = (+0,80) − (+0,34) = <strong>+0,46 V</strong> (Spontan)</p>
                    <p>• Reaksi Sel: <code className="font-bold">Cu(s) + 2Ag⁺(aq) &rarr; Cu²⁺(aq) + 2Ag(s)</code></p>
                    <p>• Notasi Sel: <code className="font-bold">Cu(s) | Cu²⁺(aq) || Ag⁺(aq) | Ag(s)</code></p>
                  </div>
                </div>

                {/* Contoh 3 */}
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 font-extrabold">
                      Contoh 3
                    </span>
                    <span className="font-bold text-slate-900">
                      Apakah Tembaga (Cu) Dapat Dimasukkan ke Larutan ZnSO₄?
                    </span>
                  </div>
                  <p className="text-slate-700">
                    Jika reaksi <code className="font-bold">Cu + Zn²⁺ &rarr; Cu²⁺ + Zn</code> terjadi, maka Zn²⁺ menjadi katode dan Cu menjadi anode:
                  </p>
                  <div className="p-3 bg-white border border-slate-200 rounded-xl font-mono text-slate-900 space-y-1">
                    <p>• E°sel = E°katode − E°anode = (−0,76) − (+0,34) = <strong>−1,10 V</strong></p>
                    <p className="text-rose-700 font-bold">
                      &rarr; Kesimpulan: E°sel bernilai negatif (−1,10 V) sehingga reaksi berlangsung <strong>TIDAK SPONTAN</strong>.
                    </p>
                    <p className="text-slate-600 font-sans mt-1">
                      Artinya batang Cu tidak dapat mengendapkan Zn dari larutan ZnSO₄. Batang Cu di dalam larutan ZnSO₄ sama sekali tidak berubah.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* =========================================================================
              TAB 5: 2.5 SEL VOLTA DALAM TEKNOLOGI & RANGKUMAN
             ========================================================================= */}
          {activeTab === 'teknologi' && (
            <div className="space-y-5 animate-in fade-in duration-150">
              <div className="space-y-2">
                <h4 className="text-sm font-extrabold text-slate-900">
                  2.5 Sel Volta dalam Teknologi: Baterai Praktis
                </h4>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  Baterai yang kita gunakan sehari-hari merupakan sel volta yang dikemas secara kompak dan praktis. Berdasarkan kemampuannya untuk diisi ulang, baterai dibedakan menjadi:
                </p>
              </div>

              {/* Tabel Jenis Baterai dalam Teknologi */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-100 text-slate-900 border-b border-slate-200">
                      <th className="p-2.5 font-bold">Jenis</th>
                      <th className="p-2.5 font-bold">Contoh Baterai</th>
                      <th className="p-2.5 font-bold">Reaksi Utama</th>
                      <th className="p-2.5 font-bold">Keterangan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr className="hover:bg-slate-50">
                      <td className="p-2.5 font-bold text-slate-900">Primer (Sekali Pakai)</td>
                      <td className="p-2.5 text-slate-700">Baterai Alkaline / Kering</td>
                      <td className="p-2.5 font-mono text-[11px] text-slate-800">
                        Anode: Zn + 2OH⁻ &rarr; ZnO + H₂O + 2e⁻<br />
                        Katode: 2MnO₂ + H₂O + 2e⁻ &rarr; Mn₂O₃ + 2OH⁻
                      </td>
                      <td className="p-2.5 text-slate-600">Reaksi tidak dapat dibalik secara efektif dengan pengisian ulang</td>
                    </tr>
                    <tr className="hover:bg-slate-50">
                      <td className="p-2.5 font-bold text-slate-900">Sekunder (Isi Ulang)</td>
                      <td className="p-2.5 text-slate-700">Aki Timbal-Asam (Lead-Acid)</td>
                      <td className="p-2.5 font-mono text-[11px] text-slate-800">
                        Pengosongan: Pb + PbO₂ + 2H₂SO₄ &rarr; 2PbSO₄ + 2H₂O
                      </td>
                      <td className="p-2.5 text-slate-600">Reaksi redoks dapat dibalik kembali melalui pengisian listrik luar (Modul 3)</td>
                    </tr>
                    <tr className="hover:bg-slate-50">
                      <td className="p-2.5 font-bold text-slate-900">Sekunder (Isi Ulang)</td>
                      <td className="p-2.5 text-slate-700">Baterai Litium-ion (Li-ion)</td>
                      <td className="p-2.5 text-slate-700">
                        Ion Li⁺ berpindah bolak-balik antara dua elektrode saat pengosongan dan pengisian
                      </td>
                      <td className="p-2.5 text-slate-600">Sangat ringan dan densitas energi tinggi; dipakai pada ponsel dan kendaraan listrik</td>
                    </tr>
                    <tr className="hover:bg-slate-50">
                      <td className="p-2.5 font-bold text-slate-900">Sel Bahan Bakar</td>
                      <td className="p-2.5 text-slate-700">Sel H₂–O₂ (Basa)</td>
                      <td className="p-2.5 font-mono text-[11px] text-slate-800">
                        Anode: H₂ + 2OH⁻ &rarr; 2H₂O + 2e⁻<br />
                        Katode: O₂ + 2H₂O + 4e⁻ &rarr; 4OH⁻
                      </td>
                      <td className="p-2.5 text-slate-600">Pereaksi dipasok kontinu dari luar; hasil samping air (ramah lingkungan)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Mengapa Baterai Bisa Habis? */}
              <div className="p-4 bg-amber-50/80 border border-amber-200 rounded-2xl flex items-start gap-3">
                <Battery className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                <div className="space-y-1 text-xs">
                  <span className="font-extrabold text-amber-950 block">
                    Mengapa Baterai Bisa Habis?
                  </span>
                  <p className="text-amber-900 leading-relaxed">
                    Seiring berjalannya waktu pemakaian, pereaksi aktif di permukaan elektrode semakin berkurang dan produk reaksi menumpuk. Akibatnya, beda potensial antar-kutub turun perlahan hingga arus listrik melemah dan lampu atau perangkat akhirnya meredup/mati.
                  </p>
                </div>
              </div>

              {/* Rangkuman Inti Modul 2 */}
              <div className="p-4 bg-sky-50/90 border border-sky-200 rounded-2xl space-y-2">
                <span className="text-xs font-extrabold text-sky-950 uppercase tracking-wide block">
                  📌 Rangkuman Konsep Inti Modul 2
                </span>
                <ul className="text-xs text-sky-900 space-y-1.5 list-disc list-inside leading-relaxed">
                  <li><strong>Sel Volta</strong> mengubah energi kimia dari reaksi redoks spontan menjadi energi listrik.</li>
                  <li><strong>Anode = Oksidasi (−)</strong>, <strong>Katode = Reduksi (+)</strong>. Elektron selalu mengalir melalui kawat luar dari anode menuju katode.</li>
                  <li><strong>Jembatan Garam</strong> berfungsi menetralkan kelebihan ion di kedua bejana agar arus listrik tidak terputus.</li>
                  <li><strong>Potensial Sel:</strong> <MathFormula formula="E^\circ_{\text{sel}} = E^\circ_{\text{katode}} - E^\circ_{\text{anode}}" />. Nilai positif menandakan reaksi spontan; nilai negatif menandakan tidak spontan.</li>
                  <li><strong>Baterai</strong> adalah aplikasi praktis sel volta; aki timbal-asam dan Li-ion dapat diisi ulang dengan membalik reaksinya menggunakan energi listrik luar.</li>
                </ul>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
