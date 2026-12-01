import { useState } from 'react';
import {
  HelpCircle,
  BookOpen,
  Scale,
  Layers,
  Battery,
} from 'lucide-react';
import MathFormula from '../ui/MathFormula.tsx';

interface Modul4PdfMaterialProps {
  stepNumber?: number;
}

export default function Modul4PdfMaterial({
  stepNumber = 1,
}: Modul4PdfMaterialProps) {
  // Tentukan default tab berdasarkan langkah pembelajaran modul 4
  const getInitialTab = (step: number): 'arus' | 'stoikiometri' | 'faraday' | 'gas' | 'ph' => {
    if (step === 2) return 'faraday';
    if (step === 3) return 'gas';
    return 'arus';
  };

  const [activeTab, setActiveTab] = useState<
    'arus' | 'stoikiometri' | 'faraday' | 'gas' | 'ph'
  >(getInitialTab(stepNumber));
  const [prevStep, setPrevStep] = useState(stepNumber);

  // Sinkronisasi otomatis saat langkah aktif berpindah
  if (stepNumber !== prevStep) {
    setPrevStep(stepNumber);
    setActiveTab(getInitialTab(stepNumber));
  }

  return (
    <div className="bg-white border-2 border-sky-200 rounded-3xl p-5 sm:p-7 shadow-xs space-y-6">
      {/* Header Bahan Ajar Modul 4 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-sky-100 text-sky-800">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Bahan Ajar Resmi • Modul 4 Elektrokimia</span>
          </div>
          <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
            Bahan Ajar: Hukum Faraday &amp; Stoikiometri Elektrokimia
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Menghitung secara kuantitatif hubungan antara arus listrik, waktu, mol elektron, massa zat yang mengendap, volume gas, dan perubahan pH larutan.
          </p>
        </div>

        <div className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-extrabold bg-slate-100 text-slate-700 border border-slate-200 self-start sm:self-auto">
          <Scale className="w-3.5 h-3.5 text-sky-600" />
          <span>Kuantitatif &amp; Stoikiometri</span>
        </div>
      </div>

      {/* Tab Navigasi Subbab Modul 4 */}
      <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100/80 rounded-2xl border border-slate-200 text-xs font-bold">
        <button
          type="button"
          onClick={() => setActiveTab('arus')}
          className={`px-3 py-2 rounded-xl transition-all cursor-pointer ${
            activeTab === 'arus'
              ? 'bg-white text-sky-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          ⚡ 4.1 Arus &amp; Mol Elektron
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('stoikiometri')}
          className={`px-3 py-2 rounded-xl transition-all cursor-pointer ${
            activeTab === 'stoikiometri'
              ? 'bg-white text-sky-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          🔢 4.2 Mol Elektron ke Zat
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('faraday')}
          className={`px-3 py-2 rounded-xl transition-all cursor-pointer ${
            activeTab === 'faraday'
              ? 'bg-white text-sky-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          📜 4.3 Hukum Faraday I &amp; II
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('gas')}
          className={`px-3 py-2 rounded-xl transition-all cursor-pointer ${
            activeTab === 'gas'
              ? 'bg-white text-sky-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          🎈 4.4 Volume Gas
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('ph')}
          className={`px-3 py-2 rounded-xl transition-all cursor-pointer ${
            activeTab === 'ph'
              ? 'bg-white text-sky-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          🧪 4.5 Soal pH &amp; Rangkuman
        </button>
      </div>

      {/* =========================================================================
          TAB 1: 4.1 DARI ARUS LISTRIK KE JUMLAH ELEKTRON
         ========================================================================= */}
      {activeTab === 'arus' && (
        <div className="space-y-5 animate-in fade-in duration-150">
          {/* Pertanyaan Pemantik */}
          <div className="p-4 bg-amber-50/80 border border-amber-200/90 rounded-2xl flex items-start gap-3">
            <HelpCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h4 className="text-xs sm:text-sm font-extrabold text-amber-950">
                Pertanyaan Pemantik: Berapa Lama Harus Melakukan Elektrolisis?
              </h4>
              <p className="text-xs text-amber-900/90 leading-relaxed">
                Berapa lama sendok harus dicelupkan ke dalam larutan elektrolisis agar terlapisi perak setebal yang diinginkan? Berapa liter gas hidrogen yang dihasilkan dari elektrolisis air selama 1 jam? Pertanyaan-pertanyaan praktis ini dijawab dengan <strong>menghitung jumlah partikel elektron yang mengalir</strong>.
              </p>
            </div>
          </div>

          {/* Diagram Alur Jalur Perhitungan (Gambar 4.1) */}
          <div className="p-4 bg-sky-50/70 border border-sky-200 rounded-2xl space-y-3">
            <span className="text-xs font-extrabold text-sky-950 block">
              Gambar 4.1 Jalur Perhitungan Elektrolisis (Dari Arus &amp; Waktu Menuju Massa / Volume):
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center text-xs">
              <div className="p-2.5 bg-white border border-sky-200 rounded-xl space-y-1 shadow-2xs">
                <span className="font-extrabold text-sky-900 block">Kuat Arus &amp; Waktu</span>
                <span className="font-mono text-slate-600 text-[11px]">I (A), t (s)</span>
              </div>
              <div className="p-2.5 bg-white border border-sky-200 rounded-xl space-y-1 shadow-2xs">
                <span className="font-extrabold text-sky-900 block">Muatan Listrik</span>
                <span className="font-mono text-slate-800 text-[11px]">Q = I &times; t (C)</span>
              </div>
              <div className="p-2.5 bg-sky-100 border border-sky-300 rounded-xl space-y-1 shadow-2xs">
                <span className="font-extrabold text-sky-950 block">Mol Elektron</span>
                <span className="font-mono text-sky-900 text-[11px] font-bold">mol e⁻ = Q / 96.500</span>
              </div>
              <div className="p-2.5 bg-indigo-50 border border-indigo-200 rounded-xl space-y-1 shadow-2xs">
                <span className="font-extrabold text-indigo-900 block">Mol Zat</span>
                <span className="font-mono text-indigo-800 text-[11px]">mol zat = mol e⁻ / n</span>
              </div>
              <div className="p-2.5 bg-emerald-50 border border-emerald-200 rounded-xl space-y-1 shadow-2xs col-span-2 sm:col-span-1">
                <span className="font-extrabold text-emerald-900 block">Hasil Akhir</span>
                <span className="font-mono text-emerald-800 text-[10px]">massa = mol &times; Ar<br />volume = mol &times; Vm</span>
              </div>
            </div>
          </div>

          {/* Konsep Muatan Listrik & Tetapan Faraday */}
          <div className="space-y-3">
            <h4 className="text-sm font-extrabold text-slate-900">
              Konsep Muatan Listrik (Q) dan Tetapan Faraday (F)
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5">
                <span className="font-extrabold text-slate-900 block">1. Menghitung Muatan Listrik (Q):</span>
                <p className="text-slate-600 leading-relaxed">
                  Arus listrik adalah banyaknya muatan yang mengalir per detik. Muatan total (Q, dalam coulomb) dihitung dengan rumus:
                </p>
                <div className="p-2 bg-white rounded font-mono font-bold text-sky-900 text-center border border-slate-200">
                  <MathFormula formula="Q = I \times t \quad (\text{Coulomb})" />
                </div>
                <span className="text-[11px] text-slate-500 block">
                  *Catatan: waktu (t) wajib diubah ke satuan detik/sekon (1 menit = 60 s, 1 jam = 3.600 s).
                </span>
              </div>

              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5">
                <span className="font-extrabold text-slate-900 block">2. Menghitung Mol Elektron:</span>
                <p className="text-slate-600 leading-relaxed">
                  Satu mol elektron membawa muatan listrik sebesar <strong>1 Faraday (F) = 96.500 Coulomb</strong>. Sehingga jumlah mol elektron adalah:
                </p>
                <div className="p-2 bg-white rounded font-mono font-bold text-sky-900 text-center border border-slate-200">
                  <MathFormula formula="\text{mol } e^- = \frac{Q}{96.500} = \frac{I \times t}{96.500}" />
                </div>
              </div>
            </div>
          </div>

          {/* Contoh & Fenomena Nyata Sehari-hari */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-2xl space-y-2">
              <span className="font-extrabold text-emerald-950 block">Contoh Perhitungan:</span>
              <p className="text-emerald-900 leading-relaxed">
                Arus sebesar <strong>2 A</strong> dialirkan selama <strong>965 detik</strong>.
                <br />
                <code className="font-bold">Q = 2 &times; 965 = 1.930 Coulomb</code>
                <br />
                <code className="font-bold">mol e⁻ = 1.930 / 96.500 = 0,02 mol elektron</code>.
              </p>
            </div>

            <div className="p-4 bg-amber-50/70 border border-amber-200 rounded-2xl space-y-2">
              <div className="flex items-center gap-1.5 text-amber-950 font-extrabold">
                <Battery className="w-4 h-4 text-amber-600" />
                <span>Fenomena Nyata: Kapasitas Baterai (mAh)</span>
              </div>
              <p className="text-amber-900 leading-relaxed">
                Kapasitas baterai ponsel tertulis dalam <strong>mAh (miliampere-jam)</strong>, yang merupakan satuan muatan listrik!
                <br />
                Baterai 3.000 mAh = 3 A&middot;jam = <code className="font-bold">3 &times; 3.600 = 10.800 Coulomb</code>, atau setara dengan <strong>0,112 mol elektron</strong>.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 2: 4.2 DARI MOL ELEKTRON KE MOL ZAT
         ========================================================================= */}
      {activeTab === 'stoikiometri' && (
        <div className="space-y-5 animate-in fade-in duration-150">
          <div className="space-y-2">
            <h4 className="text-sm font-extrabold text-slate-900">
              4.2 Hubungan Mol Elektron dengan Mol Zat (Nilai n)
            </h4>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              Persamaan reaksi setengah sel menunjukkan berapa mol elektron yang diperlukan untuk menghasilkan setiap satu mol zat. Jumlah elektron ini disimbolkan dengan <strong>n</strong>:
            </p>
          </div>

          {/* Tabel Nilai n dan Hubungan Mol */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-100 text-slate-900 border-b border-slate-200">
                  <th className="p-2.5 font-bold">Persamaan Setengah Reaksi</th>
                  <th className="p-2.5 font-bold">Nilai n (mol e⁻ per mol zat)</th>
                  <th className="p-2.5 font-bold">Hubungan Mol Zat</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr className="hover:bg-slate-50">
                  <td className="p-2.5 font-mono font-bold text-slate-900">Ag⁺ + e⁻ &rarr; Ag</td>
                  <td className="p-2.5 font-bold text-sky-800">1</td>
                  <td className="p-2.5 text-slate-700 font-mono">mol Ag = mol e⁻ / 1</td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="p-2.5 font-mono font-bold text-slate-900">Cu²⁺ + 2e⁻ &rarr; Cu</td>
                  <td className="p-2.5 font-bold text-sky-800">2</td>
                  <td className="p-2.5 text-slate-700 font-mono">mol Cu = mol e⁻ / 2</td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="p-2.5 font-mono font-bold text-slate-900">Al³⁺ + 3e⁻ &rarr; Al</td>
                  <td className="p-2.5 font-bold text-sky-800">3</td>
                  <td className="p-2.5 text-slate-700 font-mono">mol Al = mol e⁻ / 3</td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="p-2.5 font-mono font-bold text-slate-900">2H⁺ + 2e⁻ &rarr; H₂</td>
                  <td className="p-2.5 font-bold text-sky-800">2</td>
                  <td className="p-2.5 text-slate-700 font-mono">mol H₂ = mol e⁻ / 2</td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="p-2.5 font-mono font-bold text-slate-900">2Cl⁻ &rarr; Cl₂ + 2e⁻</td>
                  <td className="p-2.5 font-bold text-sky-800">2</td>
                  <td className="p-2.5 text-slate-700 font-mono">mol Cl₂ = mol e⁻ / 2</td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="p-2.5 font-mono font-bold text-slate-900">2H₂O &rarr; O₂ + 4H⁺ + 4e⁻</td>
                  <td className="p-2.5 font-bold text-sky-800">4</td>
                  <td className="p-2.5 text-slate-700 font-mono">mol O₂ = mol e⁻ / 4</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Contoh Perhitungan Berdasarkan 0,02 Mol Elektron */}
          <div className="p-4 bg-sky-50/80 border border-sky-200 rounded-2xl space-y-2 text-xs">
            <span className="font-extrabold text-sky-950 block">
              Contoh: Jika dialirkan 0,02 mol elektron:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 font-mono text-slate-800">
              <div className="p-2.5 bg-white rounded-xl border border-sky-100">
                <strong>Tembaga (Cu, Ar=63,5):</strong><br />
                mol Cu = 0,02 / 2 = 0,01 mol<br />
                massa = 0,01 &times; 63,5 = <strong>0,635 gram</strong>
              </div>
              <div className="p-2.5 bg-white rounded-xl border border-sky-100">
                <strong>Perak (Ag, Ar=108):</strong><br />
                mol Ag = 0,02 / 1 = 0,02 mol<br />
                massa = 0,02 &times; 108 = <strong>2,16 gram</strong>
              </div>
              <div className="p-2.5 bg-white rounded-xl border border-sky-100">
                <strong>Gas Hidrogen (H₂):</strong><br />
                mol H₂ = 0,02 / 2 = <strong>0,01 mol</strong>
              </div>
            </div>
          </div>

          {/* Data Percobaan Nyata */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2 text-xs">
            <span className="font-extrabold text-slate-900 block">
              Data Percobaan Nyata (Ilustrasi Elektrolisis Larutan CuSO₄ Arus 1 A):
            </span>
            <div className="overflow-x-auto">
              <table className="w-full text-center border-collapse">
                <thead>
                  <tr className="bg-slate-200 text-slate-800 font-bold">
                    <th className="p-2">Waktu Elektrolisis</th>
                    <th className="p-2">5 Menit</th>
                    <th className="p-2">10 Menit</th>
                    <th className="p-2">15 Menit</th>
                    <th className="p-2">20 Menit</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="bg-white font-mono font-bold text-sky-900">
                    <td className="p-2 text-left font-sans text-slate-700">Massa Cu Mengendap</td>
                    <td className="p-2">0,099 g</td>
                    <td className="p-2">0,197 g</td>
                    <td className="p-2">0,296 g</td>
                    <td className="p-2">0,395 g</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-slate-600 leading-relaxed pt-1">
              <strong>Kesimpulan:</strong> Massa tembaga bertambah sebanding dengan waktu (grafik massa terhadap waktu berupa garis lurus proporsional). Pada percobaan laboratorium nyata, hasilnya biasanya sedikit lebih kecil dari teori karena efisiensi arus sebagian dipakai untuk reaksi samping.
            </p>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 3: 4.3 HUKUM FARADAY I DAN II
         ========================================================================= */}
      {activeTab === 'faraday' && (
        <div className="space-y-5 animate-in fade-in duration-150">
          {/* Bunyi Hukum Faraday */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-4 bg-sky-50 border border-sky-200 rounded-2xl space-y-1.5">
              <span className="font-extrabold text-sky-950 block">📜 Hukum Faraday I</span>
              <p className="text-slate-700 leading-relaxed">
                Massa zat yang terbentuk di elektrode <strong>berbanding lurus dengan muatan listrik</strong> yang melewatinya:
              </p>
              <div className="font-bold text-sky-900 font-mono text-center pt-1">
                m &prop; Q &emsp;&rarr;&emsp; m &prop; (I &times; t)
              </div>
            </div>

            <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-2xl space-y-1.5">
              <span className="font-extrabold text-indigo-950 block">📜 Hukum Faraday II</span>
              <p className="text-slate-700 leading-relaxed">
                Pada muatan listrik yang sama, massa zat berbanding lurus dengan <strong>massa ekivalennya</strong> (<MathFormula formula="e = Ar / n" />):
              </p>
              <div className="font-bold text-indigo-900 font-mono text-center pt-1">
                m &prop; e &emsp;&rarr;&emsp; <MathFormula formula="e = \frac{Ar}{n}" />
              </div>
            </div>
          </div>

          {/* Rumus Gabungan Hukum Faraday */}
          <div className="p-4 bg-slate-50 border-2 border-sky-300 rounded-2xl text-center space-y-2">
            <span className="text-xs font-extrabold text-sky-900 uppercase tracking-wide block">
              Rumus Utama Hukum Faraday (Massa Endapan Logam):
            </span>
            <div className="text-base sm:text-lg font-bold font-mono text-sky-950">
              <MathFormula formula="m = \frac{e \times I \times t}{96.500} = \frac{\frac{Ar}{n} \times I \times t}{96.500}" />
            </div>
            <p className="text-xs text-slate-600">
              Keterangan: m = massa zat (gram), Ar = massa atom relatif, n = jumlah elektron valensi, I = arus (A), t = waktu (s).
            </p>
          </div>

          {/* Rangkaian Sel Seri */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-sky-600" />
              <h4 className="text-sm font-extrabold text-slate-900">
                Penerapan pada Rangkaian Sel Seri (Jumlah Elektron Sama)
              </h4>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              Jika dua atau lebih sel elektrolisis disusun secara <strong>seri</strong>, kuat arus listrik (I) dan waktu (t) yang mengalir pada seluruh sel adalah sama. Akibatnya, <strong>jumlah mol elektron yang melewati setiap sel identik</strong>:
            </p>

            <div className="p-3 bg-white border border-slate-200 rounded-xl text-center font-bold text-xs font-mono text-indigo-900">
              <MathFormula formula="\frac{m_1}{m_2} = \frac{e_1}{e_2} = \frac{\frac{Ar_1}{n_1}}{\frac{Ar_2}{n_2}}" />
            </div>

            {/* Contoh Soal Sel Seri */}
            <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-2xl space-y-2 text-xs">
              <span className="font-extrabold text-emerald-950 block">
                Contoh Soal Terbimbing Sel Seri (AgNO₃ dan CuSO₄):
              </span>
              <p className="text-emerald-900 leading-relaxed">
                Larutan AgNO₃ dan larutan CuSO₄ disusun seri. Jika di katode sel CuSO₄ mengendap <strong>0,635 gram Cu</strong> (Ar=63,5), berapa gram perak (Ag, Ar=108) yang mengendap di katode sel AgNO₃?
              </p>
              <div className="p-3 bg-white border border-emerald-200 rounded-xl font-mono text-slate-800 space-y-1">
                <p>1. mol Cu = 0,635 / 63,5 = 0,01 mol &rarr; mol e⁻ = 0,01 &times; 2 = 0,02 mol elektron.</p>
                <p>2. Karena seri, mol elektron pada sel AgNO₃ juga sama = 0,02 mol.</p>
                <p>3. mol Ag = 0,02 / 1 = 0,02 mol &rarr; <strong>massa Ag = 0,02 &times; 108 = 2,16 gram</strong>.</p>
                <p className="text-emerald-700 font-bold pt-1">
                  Atau pakai rumus perbandingan ekivalen: m(Ag) / m(Cu) = (108/1) / (63,5/2) &rarr; m(Ag) = 0,635 &times; 108 / 31,75 = 2,16 gram.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 4: 4.4 VOLUME GAS PADA ELEKTROLISIS
         ========================================================================= */}
      {activeTab === 'gas' && (
        <div className="space-y-5 animate-in fade-in duration-150">
          <div className="space-y-2">
            <h4 className="text-sm font-extrabold text-slate-900">
              4.4 Menghitung Volume Gas Hasil Elektrolisis
            </h4>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              Pada elektrolisis air (misalnya voltameter Hofmann), perhatikan bahwa <strong>volume gas H₂ di katode selalu tepat 2 kali lipat volume gas O₂ di anode</strong>:
            </p>
          </div>

          {/* Mengapa Volume H2 = 2x O2? */}
          <div className="p-4 bg-sky-50 border border-sky-200 rounded-2xl space-y-2 text-xs">
            <span className="font-extrabold text-sky-950 block">
              Mengapa Volume H₂ Tepat Dua Kali Volume O₂?
            </span>
            <p className="text-slate-700 leading-relaxed">
              Perhatikan perbandingan koefisien elektronnya:
              <br />
              • Pembentukan 1 mol gas H₂ hanya membutuhkan <strong>2 mol elektron</strong>: <code className="font-bold font-mono">2H⁺ + 2e⁻ &rarr; H₂</code>
              <br />
              • Pembentukan 1 mol gas O₂ membutuhkan <strong>4 mol elektron</strong>: <code className="font-bold font-mono">2H₂O &rarr; O₂ + 4H⁺ + 4e⁻</code>
              <br />
              Pada kuat arus yang sama, mol H₂ yang dihasilkan selalu dua kali lebih banyak daripada mol O₂, sehingga pada suhu dan tekanan yang sama, volumenya juga <strong>dua kali lebih besar</strong>!
            </p>
          </div>

          {/* Tabel Keadaan Volume Gas */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-100 text-slate-900 border-b border-slate-200">
                  <th className="p-2.5 font-bold">Kondisi / Keadaan</th>
                  <th className="p-2.5 font-bold">Volume 1 Mol Gas (Vm)</th>
                  <th className="p-2.5 font-bold">Rumus Perhitungan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr className="hover:bg-slate-50">
                  <td className="p-2.5 font-bold text-slate-900">STP (Standar: 0 °C, 1 atm)</td>
                  <td className="p-2.5 font-bold text-sky-900">22,4 Liter/mol</td>
                  <td className="p-2.5 font-mono text-slate-700">V = mol &times; 22,4 L</td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="p-2.5 font-bold text-slate-900">RTP (Kamar: 25 °C, 1 atm)</td>
                  <td className="p-2.5 font-bold text-indigo-900">24,5 Liter/mol</td>
                  <td className="p-2.5 font-mono text-slate-700">V = mol &times; 24,5 L</td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="p-2.5 font-bold text-slate-900">Keadaan Non-standar Lain</td>
                  <td className="p-2.5 text-slate-700">Mengikuti Gas Ideal (PV = nRT)</td>
                  <td className="p-2.5 font-mono text-slate-700">V = (n &times; R &times; T) / P &nbsp; (R = 0,082)</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Contoh Terpadu: Elektrolisis CuSO4 dengan Arus 5 A */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2 text-xs">
            <span className="font-extrabold text-slate-900 block">
              Contoh Soal Terpadu: Larutan CuSO₄ Elektrode Grafit (Arus 5 A, 30 Menit = 1.800 s)
            </span>
            <div className="p-3 bg-white border border-slate-200 rounded-xl space-y-1.5 font-mono text-slate-800">
              <p>1. Q = 5 A &times; 1.800 s = 9.000 Coulomb &rarr; mol e⁻ = 9.000 / 96.500 = <strong>0,0933 mol e⁻</strong>.</p>
              <p>2. Katode: mol Cu = 0,0933 / 2 = 0,0466 mol &rarr; <strong>massa Cu = 0,0466 &times; 63,5 &approx; 2,96 gram</strong>.</p>
              <p>3. Anode: mol O₂ = 0,0933 / 4 = <strong>0,0233 mol O₂</strong>.</p>
              <p>4. Volume gas O₂ yang dihasilkan:</p>
              <p className="pl-4 text-sky-900 font-bold">• Pada kondisi STP: V = 0,0233 &times; 22,4 &approx; 0,522 Liter.</p>
              <p className="pl-4 text-indigo-900 font-bold">• Pada kondisi RTP: V = 0,0233 &times; 24,5 &approx; 0,571 Liter.</p>
              <p className="pl-4 text-emerald-900 font-bold">• Pada suhu 27 °C (300 K) dan 1 atm: V = (0,0233 &times; 0,082 &times; 300) / 1 &approx; 0,574 Liter.</p>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 5: 4.5 SOAL TERPADU PERUBAHAN pH & RANGKUMAN
         ========================================================================= */}
      {activeTab === 'ph' && (
        <div className="space-y-5 animate-in fade-in duration-150">
          <div className="space-y-2">
            <h4 className="text-sm font-extrabold text-slate-900">
              4.5 Perhitungan Perubahan pH Larutan Hasil Elektrolisis
            </h4>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              Jika reaksi di elektrode menghasilkan ion H⁺ (larutan asam) atau ion OH⁻ (larutan basa), perubahan pH dapat dihitung langsung dari jumlah mol elektron:
            </p>
          </div>

          {/* Contoh Soal pH NaCl */}
          <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-2xl space-y-2 text-xs">
            <span className="font-extrabold text-emerald-950 block">
              Contoh Soal: Menghitung pH Elektrolisis Larutan NaCl
            </span>
            <p className="text-emerald-900 leading-relaxed">
              Sebanyak <strong>200 mL</strong> larutan NaCl dielektrolisis dengan kuat arus <strong>2 A</strong> selama <strong>965 detik</strong>. Berapa pH larutan setelah elektrolisis (volume larutan dianggap tetap)?
            </p>
            <div className="p-3 bg-white border border-emerald-200 rounded-xl font-mono text-slate-800 space-y-1.5">
              <p>1. mol e⁻ = (2 &times; 965) / 96.500 = <strong>0,02 mol elektron</strong>.</p>
              <p>2. Reaksi di katode: <code className="font-bold">2H₂O + 2e⁻ &rarr; H₂ + 2OH⁻</code></p>
              <p className="pl-4">Karena koefisien OH⁻ sama dengan koefisien e⁻, maka: <strong>mol OH⁻ = 0,02 mol</strong>.</p>
              <p>3. [OH⁻] = mol / Volume = 0,02 mol / 0,2 Liter = <strong>0,1 M (10⁻¹ M)</strong>.</p>
              <p>4. pOH = −log[OH⁻] = −log(10⁻¹) = <strong>1</strong>.</p>
              <p className="text-emerald-800 font-bold text-sm">
                &rarr; pH = 14 − pOH = 14 − 1 = 13 (Suasana Basa Kuat).
              </p>
            </div>
          </div>

          {/* Strategi Umum Soal Elektrolisis */}
          <div className="p-4 bg-sky-50 border border-sky-200 rounded-2xl space-y-2 text-xs">
            <span className="font-extrabold text-sky-950 uppercase tracking-wide block">
              4 Langkah Strategi Umum Menyelesaikan Soal Elektrolisis:
            </span>
            <ol className="list-decimal list-inside space-y-1.5 text-slate-800 font-medium">
              <li><strong>Tuliskan persamaan reaksi</strong> di katode dan anode sesuai aturan elektrolisis (Modul 3).</li>
              <li><strong>Hitung muatan listrik Q = I &times; t</strong>, lalu tentukan <strong>mol e⁻ = Q / 96.500</strong>.</li>
              <li><strong>Ubah mol e⁻ menjadi mol zat</strong> yang ditanyakan menggunakan rasio koefisien elektron (n).</li>
              <li><strong>Konversikan mol zat</strong> menjadi besaran yang dicari:
                <ul className="list-disc list-inside pl-5 mt-0.5 space-y-0.5 text-slate-600 font-normal">
                  <li>Massa endapan logam: <code className="font-bold font-mono">massa = mol &times; Ar</code></li>
                  <li>Volume gas: <code className="font-bold font-mono">V = mol &times; 22,4 L (STP)</code></li>
                  <li>Perubahan pH: hitung konsentrasi <code className="font-bold font-mono">[H⁺]</code> atau <code className="font-bold font-mono">[OH⁻] = mol / Volume (L)</code></li>
                </ul>
              </li>
            </ol>
            <p className="text-sky-900 font-bold pt-1">
              *Ingat: Pada sel yang dirangkai seri, jumlah mol elektron yang mengalir sama di semua sel!
            </p>
          </div>

          {/* Rangkuman Konsep Inti Modul 4 */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2">
            <span className="text-xs font-extrabold text-slate-950 uppercase tracking-wide block">
              📌 Rangkuman Rumus Inti Modul 4
            </span>
            <ul className="text-xs text-slate-800 space-y-1.5 list-disc list-inside leading-relaxed font-mono">
              <li>Q = I &times; t &emsp;dan&emsp; mol e⁻ = Q / 96.500</li>
              <li>mol zat = mol e⁻ / n &emsp;(dengan n adalah koefisien elektron pada reaksi setengah sel)</li>
              <li>m = (e &times; I &times; t) / 96.500 &emsp;dengan e = Ar / n</li>
              <li>Volume gas: 22,4 L/mol (STP), 24,5 L/mol (RTP), atau V = nRT/P</li>
              <li>Rangkaian seri: mol elektron sama pada semua sel &rarr; m₁/m₂ = e₁/e₂</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
