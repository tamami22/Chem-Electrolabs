import { useState } from 'react';
import {
  HelpCircle,
  BookOpen,
  ShieldCheck,
  Wrench,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import MathFormula from '../ui/MathFormula.tsx';

interface Modul5PdfMaterialProps {
  stepNumber?: number;
}

export default function Modul5PdfMaterial({
  stepNumber = 1,
}: Modul5PdfMaterialProps) {
  // Tentukan default tab berdasarkan langkah pembelajaran modul 5
  const getInitialTab = (step: number): 'percobaan' | 'voltaMini' | 'faktor' | 'pencegahan' | 'kasus' => {
    if (step === 2) return 'pencegahan';
    return 'percobaan';
  };

  const [activeTab, setActiveTab] = useState<
    'percobaan' | 'voltaMini' | 'faktor' | 'pencegahan' | 'kasus'
  >(getInitialTab(stepNumber));
  const [prevStep, setPrevStep] = useState(stepNumber);

  // Sinkronisasi otomatis saat langkah aktif berpindah
  if (stepNumber !== prevStep) {
    setPrevStep(stepNumber);
    setActiveTab(getInitialTab(stepNumber));
  }

  return (
    <div className="bg-white border-2 border-emerald-200 rounded-3xl p-5 sm:p-7 shadow-xs space-y-6">
      {/* Header Bahan Ajar Modul 5 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-800">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Bahan Ajar Resmi • Modul 5 Elektrokimia</span>
          </div>
          <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
            Bahan Ajar: Korosi Logam &amp; Metode Pencegahannya
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Menganalisis perkaratan besi sebagai proses elektrokimia spontan (sel volta mini), faktor penentu laju korosi, serta strategi perlindungan katodik dan pelapisan.
          </p>
        </div>

        <div className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-extrabold bg-slate-100 text-slate-700 border border-slate-200 self-start sm:self-auto">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>Proteksi &amp; Pencegahan</span>
        </div>
      </div>

      {/* Tab Navigasi Subbab Modul 5 */}
      <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100/80 rounded-2xl border border-slate-200 text-xs font-bold">
        <button
          type="button"
          onClick={() => setActiveTab('percobaan')}
          className={`px-3 py-2 rounded-xl transition-all cursor-pointer ${
            activeTab === 'percobaan'
              ? 'bg-white text-emerald-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          🔬 5.1 Percobaan &amp; Konsep
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('voltaMini')}
          className={`px-3 py-2 rounded-xl transition-all cursor-pointer ${
            activeTab === 'voltaMini'
              ? 'bg-white text-emerald-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          ⚡ 5.2 Sel Volta Mini
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('faktor')}
          className={`px-3 py-2 rounded-xl transition-all cursor-pointer ${
            activeTab === 'faktor'
              ? 'bg-white text-emerald-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          ⚖️ 5.3 Faktor &amp; Galvanik
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('pencegahan')}
          className={`px-3 py-2 rounded-xl transition-all cursor-pointer ${
            activeTab === 'pencegahan'
              ? 'bg-white text-emerald-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          🛡️ 5.4 Metode Pencegahan
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('kasus')}
          className={`px-3 py-2 rounded-xl transition-all cursor-pointer ${
            activeTab === 'kasus'
              ? 'bg-white text-emerald-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          🏗️ 5.5 Kasus &amp; Rangkuman
        </button>
      </div>

      {/* Konten Subbab 5.1: Mengamati Perkaratan & Konsep Kunci */}
      {activeTab === 'percobaan' && (
        <div className="space-y-5 animate-in fade-in duration-150">
          <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-2xl text-xs sm:text-sm text-emerald-900 leading-relaxed space-y-2">
            <h4 className="font-extrabold text-sm sm:text-base flex items-center gap-2 text-emerald-950">
              <span>5.1 Mengamati Perkaratan Paku Besi</span>
            </h4>
            <p>
              Pagar besi di daerah pantai berkarat jauh lebih cepat daripada di daerah kering. Atap seng tampak awet bertahun-tahun, sedangkan paku di tanah basah cepat rapuh. Mari kita amati data percobaan 7 tabung reaksi paku berikut!
            </p>
          </div>

          {/* Tabel Percobaan 7 Tabung */}
          <div className="space-y-2">
            <h5 className="font-extrabold text-xs text-slate-500 uppercase tracking-wider">
              Data Percobaan Tabung Reaksi Paku Besi (Selama Beberapa Hari)
            </h5>
            <div className="overflow-x-auto border border-slate-200 rounded-2xl shadow-2xs">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-100/80 text-slate-700 border-b border-slate-200">
                    <th className="p-3 font-extrabold w-16">Tabung</th>
                    <th className="p-3 font-extrabold">Kondisi Lingkungan Tabung</th>
                    <th className="p-3 font-extrabold">Hasil Pengamatan</th>
                    <th className="p-3 font-extrabold">Analisis Penyebab</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-800">
                  <tr className="hover:bg-slate-50/70">
                    <td className="p-3 font-extrabold text-slate-500">1</td>
                    <td className="p-3 font-bold text-slate-900">Kering, dengan zat pengering (silica gel)</td>
                    <td className="p-3">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                        Tidak berkarat
                      </span>
                    </td>
                    <td className="p-3 text-xs text-slate-600">Tidak ada uap air (<MathFormula formula="H_2O" />) sebagai elektrolit</td>
                  </tr>
                  <tr className="hover:bg-slate-50/70">
                    <td className="p-3 font-extrabold text-slate-500">2</td>
                    <td className="p-3 font-bold text-slate-900">Air mendidih (O₂ berkurang), ditutup lapisan minyak</td>
                    <td className="p-3">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-slate-700">
                        Tidak / sangat lambat
                      </span>
                    </td>
                    <td className="p-3 text-xs text-slate-600">Ketiadaan oksigen terlarut (<MathFormula formula="O_2" />) untuk menangkap elektron</td>
                  </tr>
                  <tr className="hover:bg-slate-50/70">
                    <td className="p-3 font-extrabold text-slate-500">3</td>
                    <td className="p-3 font-bold text-slate-900">Air biasa terbuka ke udara</td>
                    <td className="p-3">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800">
                        Berkarat normal
                      </span>
                    </td>
                    <td className="p-3 text-xs text-slate-600">Ada <MathFormula formula="H_2O" /> dan <MathFormula formula="O_2" /> secara bersamaan</td>
                  </tr>
                  <tr className="hover:bg-slate-50/70 bg-rose-50/40">
                    <td className="p-3 font-extrabold text-rose-600">4</td>
                    <td className="p-3 font-bold text-rose-950">Air garam (larutan NaCl)</td>
                    <td className="p-3">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-200 text-rose-900">
                        Berkarat paling cepat ⚠️
                      </span>
                    </td>
                    <td className="p-3 text-xs text-rose-800">Ion garam meningkatkan daya hantar elektrolit, mempercepat transfer muatan</td>
                  </tr>
                  <tr className="hover:bg-slate-50/70">
                    <td className="p-3 font-extrabold text-slate-500">5</td>
                    <td className="p-3 font-bold text-slate-900">Air + cuka (suasana asam)</td>
                    <td className="p-3">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-200 text-amber-900">
                        Berkarat cepat
                      </span>
                    </td>
                    <td className="p-3 text-xs text-slate-600">Ion <MathFormula formula="H^+" /> mempercepat reduksi oksigen di katode</td>
                  </tr>
                  <tr className="hover:bg-slate-50/70 bg-emerald-50/40">
                    <td className="p-3 font-extrabold text-emerald-600">6</td>
                    <td className="p-3 font-bold text-emerald-950">Paku dililit kawat Zn, dalam air garam</td>
                    <td className="p-3">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                        Tidak berkarat 🛡️
                      </span>
                    </td>
                    <td className="p-3 text-xs text-emerald-800"><MathFormula formula="E^\circ \text{ Zn} (-0{,}76\text{ V}) < E^\circ \text{ Fe}" />, Zn terkorosi melindungi Fe</td>
                  </tr>
                  <tr className="hover:bg-slate-50/70 bg-rose-50/30">
                    <td className="p-3 font-extrabold text-rose-600">7</td>
                    <td className="p-3 font-bold text-rose-950">Paku dililit kawat Cu, dalam air garam</td>
                    <td className="p-3">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-100 text-rose-800">
                        Lebih cepat berkarat
                      </span>
                    </td>
                    <td className="p-3 text-xs text-rose-800"><MathFormula formula="E^\circ \text{ Cu} (+0{,}34\text{ V}) > E^\circ \text{ Fe}" />, Fe terpaksa jadi anode dan larut lebih cepat</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Kesimpulan Eksperimen & Konsep Kunci */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-sky-50 border border-sky-200 rounded-2xl space-y-2">
              <h5 className="font-extrabold text-sky-950 text-sm flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-sky-600" />
                <span>Kesimpulan Utama Pengamatan</span>
              </h5>
              <ul className="text-xs sm:text-sm text-sky-900 space-y-1.5 list-disc list-inside">
                <li><strong>Syarat Mutlak:</strong> Korosi besi mutlak memerlukan <strong>oksigen (O₂)</strong> dan <strong>air (H₂O)</strong> sekaligus.</li>
                <li><strong>Katalis Laju:</strong> Korosi dipercepat drastis oleh keberadaan <strong>garam (elektrolit)</strong> atau <strong>suasana asam</strong>.</li>
                <li><strong>Pengaruh Kontak Logam:</strong> Sangat ditentukan oleh posisi potensial reduksi standar (<MathFormula formula="E^\circ" />) logam yang menempel.</li>
              </ul>
            </div>

            <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl space-y-2">
              <h5 className="font-extrabold text-amber-950 text-sm flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-amber-600" />
                <span>Konsep Kunci: Karat Besi yang Rapuh</span>
              </h5>
              <p className="text-xs sm:text-sm text-amber-900 leading-relaxed">
                <strong>Korosi</strong> adalah kerusakan logam akibat reaksi redoks dengan zat-zat di lingkungannya. Berbeda dari aluminium yang membentuk lapisan pelindung rapat, karat besi (<MathFormula formula="\text{Fe}_2\text{O}_3 \cdot x\text{H}_2\text{O}" />) bersifat <strong>rapuh dan berpori</strong> sehingga air dan oksigen dapat terus merembes ke lapisan besi terdalam hingga besi hancur keropos.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Konten Subbab 5.2: Korosi Besi sebagai Sel Volta Mini */}
      {activeTab === 'voltaMini' && (
        <div className="space-y-5 animate-in fade-in duration-150">
          <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-2xl text-xs sm:text-sm text-emerald-900 leading-relaxed space-y-2">
            <h4 className="font-extrabold text-sm sm:text-base flex items-center gap-2 text-emerald-950">
              <span>5.2 Korosi Besi sebagai Sel Volta Mini (Sel Elektrokimia Alami)</span>
            </h4>
            <p>
              Permukaan besi yang basah berperilaku seperti ribuan sel volta mini. Daerah dengan kadar oksigen rendah (misal cekungan atau goresan) menjadi <strong>anode</strong>, sedangkan daerah tepi tetesan air yang kaya oksigen menjadi <strong>katode</strong>.
            </p>
          </div>

          {/* Diagram Skematis Sel Volta Mini Tetesan Air */}
          <div className="p-4 sm:p-5 bg-slate-900 text-white rounded-2xl border border-slate-800 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-xs font-bold text-slate-400">Gambar 5.1 Skema Sel Volta Mini di Bawah Tetesan Air</span>
              <span className="text-xs px-2 py-0.5 rounded bg-emerald-900/80 text-emerald-300 font-mono">Spontan (E°sel &gt; 0)</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-center text-xs">
              <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700/80 space-y-1">
                <span className="font-bold text-sky-400">Daerah Katode (Tepi Air)</span>
                <p className="text-slate-300 text-[11px]">Kaya oksigen dari udara bebas</p>
                <div className="font-mono text-emerald-300 pt-1 text-[11px]">
                  O₂ + 2H₂O + 4e⁻ → 4OH⁻
                </div>
              </div>

              <div className="p-3 bg-rose-950/40 rounded-xl border border-rose-800/60 space-y-1">
                <span className="font-bold text-rose-400">Daerah Anode (Pusat Lekukan)</span>
                <p className="text-slate-300 text-[11px]">Besi teroksidasi melepas elektron</p>
                <div className="font-mono text-rose-300 pt-1 text-[11px]">
                  Fe → Fe²⁺ + 2e⁻
                </div>
              </div>

              <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700/80 space-y-1">
                <span className="font-bold text-sky-400">Daerah Katode (Tepi Air)</span>
                <p className="text-slate-300 text-[11px]">Kaya oksigen dari udara bebas</p>
                <div className="font-mono text-emerald-300 pt-1 text-[11px]">
                  O₂ + 2H₂O + 4e⁻ → 4OH⁻
                </div>
              </div>
            </div>

            <div className="p-3 bg-slate-800/50 rounded-xl text-center text-xs text-amber-200 border border-slate-700/50">
              ⚡ <strong>Aliran Elektron:</strong> Mengalir di dalam badan logam besi dari daerah anode (tengah) ke katode (tepi). Ion <MathFormula formula="\text{Fe}^{2+}" /> dan <MathFormula formula="\text{OH}^-" /> bertemu di dalam tetesan membentuk karat <MathFormula formula="\text{Fe}_2\text{O}_3 \cdot x\text{H}_2\text{O}" />!
            </div>
          </div>

          {/* Ringkasan Proses Tetesan Air Modul 5 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-sky-50 border border-sky-200 rounded-2xl space-y-2">
              <span className="inline-block px-2 py-0.5 rounded text-[11px] font-extrabold bg-sky-200 text-sky-900">
                1. Gejala Permukaan
              </span>
              <h5 className="font-extrabold text-sky-950 text-sm">Lokasi Terbentuknya Karat</h5>
              <p className="text-xs text-sky-900 leading-relaxed">
                Karat muncul tidak merata di seluruh permukaan: karat paling sering terbentuk di sekitar goresan, sambungan las, tepi lipatan logam, atau di bawah tepian tetesan air.
              </p>
            </div>

            <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-2xl space-y-2">
              <span className="inline-block px-2 py-0.5 rounded text-[11px] font-extrabold bg-indigo-200 text-indigo-900">
                2. Proses Partikel
              </span>
              <h5 className="font-extrabold text-indigo-950 text-sm">Aliran Elektron &amp; Ion</h5>
              <p className="text-xs text-indigo-900 leading-relaxed">
                Atom Fe melepaskan 2 elektron dan larut sebagai <MathFormula formula="\text{Fe}^{2+}" />. Elektron mengalir melalui besi ke katode tempat <MathFormula formula="\text{O}_2" /> menangkap elektron menjadi <MathFormula formula="\text{OH}^-" />. Keduanya bertemu menghasilkan endapan <MathFormula formula="\text{Fe(OH)}_2" /> yang dioksidasi lanjut oleh oksigen.
              </p>
            </div>

            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl space-y-2">
              <span className="inline-block px-2 py-0.5 rounded text-[11px] font-extrabold bg-emerald-200 text-emerald-900">
                3. Reaksi Kimia
              </span>
              <h5 className="font-extrabold text-emerald-950 text-sm">Setengah Sel &amp; Total</h5>
              <div className="text-xs text-emerald-900 space-y-1 font-mono">
                <div>Anode: Fe → Fe²⁺ + 2e⁻ (E° = -0,44 V)</div>
                <div>Katode: O₂ + 2H₂O + 4e⁻ → 4OH⁻ (E° = +0,40 V)</div>
                <div className="font-bold text-emerald-950 pt-1">Total: 2Fe + O₂ + 2H₂O → 2Fe(OH)₂</div>
              </div>
            </div>
          </div>

          {/* Nilai Potensial Sel & Suasana Asam */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2 text-xs sm:text-sm text-slate-800">
            <h5 className="font-extrabold text-slate-900 text-sm">
              Termodinamika Kespontanan Korosi
            </h5>
            <div className="p-3 bg-white border border-slate-200 rounded-xl font-mono text-center text-xs sm:text-sm text-emerald-700">
              <MathFormula formula="E^\circ_{\text{sel}} = E^\circ_{\text{katode}} - E^\circ_{\text{anode}} = (+0{,}40\text{ V}) - (-0{,}44\text{ V}) = \mathbf{+0{,}84\text{ V}}" />
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Karena nilai <MathFormula formula="E^\circ_{\text{sel}}" /> bernilai positif (<MathFormula formula="+0{,}84\text{ V} > 0" />), perkaratan besi berlangsung secara <strong>alami dan spontan</strong> di lingkungan basah. Pada lingkungan asam (<MathFormula formula="\text{pH} < 7" />), reaksi di katode berubah menjadi reduksi ion hidrogen: <MathFormula formula="\text{O}_2 + 4\text{H}^+ + 4e^- \rightarrow 2\text{H}_2\text{O}" /> (<MathFormula formula="E^\circ = +1{,}23\text{ V}" />), sehingga potensial sel melonjak menjadi <MathFormula formula="E^\circ_{\text{sel}} = +1{,}67\text{ V}" /> (korosi terjadi jauh lebih cepat dan ganas).
            </p>
          </div>
        </div>
      )}

      {/* Konten Subbab 5.3: Faktor & Korosi Galvanik */}
      {activeTab === 'faktor' && (
        <div className="space-y-5 animate-in fade-in duration-150">
          <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-2xl text-xs sm:text-sm text-emerald-900 leading-relaxed space-y-2">
            <h4 className="font-extrabold text-sm sm:text-base flex items-center gap-2 text-emerald-950">
              <span>5.3 Faktor yang Mempercepat dan Memperlambat Korosi</span>
            </h4>
            <p>
              Laju perkaratan dipengaruhi oleh faktor lingkungan fisik, kimia larutan elektrolit, dan kontak mekanis dengan logam lain.
            </p>
          </div>

          {/* Tabel Faktor */}
          <div className="overflow-x-auto border border-slate-200 rounded-2xl shadow-2xs">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="bg-slate-100/80 text-slate-700 border-b border-slate-200">
                  <th className="p-3 font-extrabold w-44">Faktor</th>
                  <th className="p-3 font-extrabold w-36">Pengaruh</th>
                  <th className="p-3 font-extrabold">Penjelasan Mekanisme</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-800">
                <tr className="hover:bg-slate-50/70">
                  <td className="p-3 font-bold text-slate-900">Air (<MathFormula formula="\text{H}_2\text{O}" />) dan Oksigen (<MathFormula formula="\text{O}_2" />)</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded font-extrabold text-xs bg-rose-100 text-rose-800">Wajib Ada</span>
                  </td>
                  <td className="p-3 text-xs text-slate-600">Air berperan sebagai media elektrolit ion, oksigen sebagai oksidator penangkap elektron di katode.</td>
                </tr>
                <tr className="hover:bg-slate-50/70">
                  <td className="p-3 font-bold text-slate-900">Garam dan Asam</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded font-bold text-xs bg-amber-100 text-amber-800">Mempercepat</span>
                  </td>
                  <td className="p-3 text-xs text-slate-600">Menyediakan ion-ion bebas dalam jumlah banyak sehingga muatan listrik lebih mudah berpindah dalam larutan.</td>
                </tr>
                <tr className="hover:bg-slate-50/70">
                  <td className="p-3 font-bold text-slate-900">Kontak dengan Logam Lain</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded font-bold text-xs bg-indigo-100 text-indigo-800">Bergantung E°</span>
                  </td>
                  <td className="p-3 text-xs text-slate-600">Logam dengan <MathFormula formula="E^\circ" /> lebih negatif menjadi anode dan terkorosi lebih dahulu; logam pasangannya terlindungi.</td>
                </tr>
                <tr className="hover:bg-slate-50/70">
                  <td className="p-3 font-bold text-slate-900">Goresan dan Tegangan Mekanik</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded font-bold text-xs bg-amber-100 text-amber-800">Mempercepat</span>
                  </td>
                  <td className="p-3 text-xs text-slate-600">Goresan membuka kisi kristal baru dan menciptakan perbedaan aerasi (daerah anode aktif).</td>
                </tr>
                <tr className="hover:bg-slate-50/70">
                  <td className="p-3 font-bold text-slate-900">Suhu Tinggi</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded font-bold text-xs bg-amber-100 text-amber-800">Mempercepat</span>
                  </td>
                  <td className="p-3 text-xs text-slate-600">Meningkatkan energi kinetik partikel sehingga laju reaksi dan difusi ion berlangsung lebih cepat.</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Korosi Galvanik & Logam Lain */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl space-y-2">
              <h5 className="font-extrabold text-rose-950 text-sm flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-rose-600" />
                <span>Korosi Galvanik (Bimetallic Corrosion)</span>
              </h5>
              <div className="text-xs text-rose-900 space-y-2 leading-relaxed">
                <p>
                  <strong>Besi bersentuhan dengan Cu:</strong> Besi (<MathFormula formula="E^\circ = -0{,}44\text{ V}" />) lebih mudah teroksidasi daripada Tembaga (<MathFormula formula="E^\circ = +0{,}34\text{ V}" />). Tembaga memaksa besi menjadi anode, sehingga besi berkarat jauh lebih cepat!
                </p>
                <p>
                  <strong>Besi bersentuhan dengan Zn:</strong> Seng (<MathFormula formula="E^\circ = -0{,}76\text{ V}" />) lebih negatif daripada besi, sehingga Zn teroksidasi lebih dahulu dan besi terlindungi sempurna.
                </p>
              </div>
            </div>

            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl space-y-2">
              <h5 className="font-extrabold text-emerald-950 text-sm flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Mengapa Aluminium (Al) Tidak Rapuh?</span>
              </h5>
              <p className="text-xs text-emerald-900 leading-relaxed">
                Aluminium sebenarnya memiliki <MathFormula formula="E^\circ = -1{,}66\text{ V}" /> (sangat reaktif). Namun saat terpapar udara bebas, atom Al di permukaan langsung membentuk lapisan tipis <strong>aluminium oksida</strong> (<MathFormula formula="\text{Al}_2\text{O}_3" />) yang <strong>sangat rapat, keras, dan kedap air</strong>:
              </p>
              <div className="p-2 bg-white rounded-lg border border-emerald-200 font-mono text-center text-xs text-emerald-800">
                <MathFormula formula="4\text{Al} + 3\text{O}_2 \rightarrow 2\text{Al}_2\text{O}_3\text{ (lapisan pasif)}" />
              </div>
              <p className="text-[11px] text-emerald-700">
                *Catatan: Perak (<MathFormula formula="\text{Ag}" />) menghitam karena terbentuk <MathFormula formula="\text{Ag}_2\text{S}" />, sedangkan tembaga (<MathFormula formula="\text{Cu}" />) membentuk lapisan patina hijau.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Konten Subbab 5.4: Metode Pencegahan Korosi */}
      {activeTab === 'pencegahan' && (
        <div className="space-y-5 animate-in fade-in duration-150">
          <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-2xl text-xs sm:text-sm text-emerald-900 leading-relaxed space-y-2">
            <h4 className="font-extrabold text-sm sm:text-base flex items-center gap-2 text-emerald-950">
              <span>5.4 Prinsip Berbagai Metode Pencegahan Korosi</span>
            </h4>
            <p>
              Pencegahan korosi dilakukan dengan mengisolasi logam dari kontak dengan lingkungan basah (penghalang fisik) atau dengan memanipulasi reaksi elektrokimia agar besi terpaksa berperilaku sebagai katode.
            </p>
          </div>

          {/* Diagram Proteksi Katodik: Anode Tumbal Mg pada Pipa Baja */}
          <div className="p-4 sm:p-5 bg-slate-900 text-white rounded-2xl border border-slate-800 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-xs font-bold text-slate-400">Gambar 5.2 Skema Proteksi Katodik: Mg sebagai Anode Tumbal pada Pipa Baja</span>
              <span className="text-xs px-2 py-0.5 rounded bg-emerald-900 text-emerald-300 font-mono">Prinsip Sel Volta</span>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 py-2">
              <div className="p-3 bg-slate-800 rounded-xl border border-slate-700 text-center w-full sm:w-64">
                <div className="font-bold text-sky-300 text-sm">Pipa Baja (Fe)</div>
                <div className="text-[11px] text-slate-400">Bertindak sebagai Katode</div>
                <div className="font-mono text-xs text-emerald-400 pt-1">O₂ direduksi, Fe terlindungi</div>
              </div>

              <div className="text-center font-bold text-amber-300 text-xs px-2">
                &larr; Aliran Elektron (e⁻) &larr;
              </div>

              <div className="p-3 bg-amber-950/60 rounded-xl border border-amber-800 text-center w-full sm:w-48">
                <div className="font-bold text-amber-300 text-sm">Balok Anode Tumbal (Mg)</div>
                <div className="text-[11px] text-slate-400">Ditanam di tanah lembap</div>
                <div className="font-mono text-xs text-amber-400 pt-1">Mg → Mg²⁺ + 2e⁻</div>
              </div>
            </div>

            <p className="text-xs text-slate-300 text-center bg-slate-800/60 p-2.5 rounded-xl border border-slate-700/60">
              💡 <strong>Mengapa Anode Tumbal Bekerja?</strong> Magnesium (<MathFormula formula="E^\circ = -2{,}37\text{ V}" />) jauh lebih mudah melepas elektron daripada besi (<MathFormula formula="E^\circ = -0{,}44\text{ V}" />). Elektron dari Mg terus menyuplai besi, sehingga di permukaan besi yang terjadi adalah reduksi oksigen (<MathFormula formula="\text{O}_2 + 2\text{H}_2\text{O} + 4e^- \rightarrow 4\text{OH}^-" />), bukan oksidasi Fe!
            </p>
          </div>

          {/* Tabel 6 Metode Pencegahan */}
          <div className="overflow-x-auto border border-slate-200 rounded-2xl shadow-2xs">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="bg-slate-100/80 text-slate-700 border-b border-slate-200">
                  <th className="p-3 font-extrabold w-44">Metode</th>
                  <th className="p-3 font-extrabold w-48">Cara Kerja</th>
                  <th className="p-3 font-extrabold">Contoh Penerapan &amp; Catatan Penting</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-800">
                <tr className="hover:bg-slate-50/70">
                  <td className="p-3 font-bold text-slate-900">1. Penghalang Fisik</td>
                  <td className="p-3 text-xs text-slate-600">Mencegah kontak besi dengan air dan oksigen.</td>
                  <td className="p-3 text-xs text-slate-700">Cat pagar, pelumas rantai sepeda/oli mesin, plastik gantungan baju, enamel bak mandi.</td>
                </tr>
                <tr className="hover:bg-slate-50/70 bg-amber-50/30">
                  <td className="p-3 font-bold text-amber-950">2. Pelapisan Logam Mulia (Sn)</td>
                  <td className="p-3 text-xs text-slate-600">Melindungi besi selama lapisan masih utuh rapat.</td>
                  <td className="p-3 text-xs text-amber-900">
                    <strong>Kaleng biskuit &amp; susu:</strong> Timah (Sn) aman/tidak beracun. Namun jika tergores, besi justru berkarat lebih cepat karena <MathFormula formula="E^\circ \text{ Sn}^{2+}/\text{Sn} = -0{,}14\text{ V}" /> (lebih mulia dari Fe).
                  </td>
                </tr>
                <tr className="hover:bg-slate-50/70 bg-emerald-50/30">
                  <td className="p-3 font-bold text-emerald-950">3. Pelapisan Logam Korban (Zn - Galvanisasi)</td>
                  <td className="p-3 text-xs text-slate-600">Tetap melindungi besi meskipun lapisan tergores.</td>
                  <td className="p-3 text-xs text-emerald-900">
                    <strong>Atap seng &amp; pipa tiang:</strong> Jika tergores, Zn (<MathFormula formula="E^\circ = -0{,}76\text{ V}" />) menjadi anode dan berkorban terkorosi terlebih dahulu.
                  </td>
                </tr>
                <tr className="hover:bg-slate-50/70">
                  <td className="p-3 font-bold text-slate-900">4. Proteksi Katodik: Anode Tumbal</td>
                  <td className="p-3 text-xs text-slate-600">Menghubungkan besi dengan logam yang jauh lebih reaktif.</td>
                  <td className="p-3 text-xs text-slate-700">
                    Balok <strong>Magnesium (Mg)</strong> atau <strong>Seng (Zn)</strong> pada pipa baja bawah tanah dan lambung kapal laut. Anode tumbal aus dan harus diganti berkala.
                  </td>
                </tr>
                <tr className="hover:bg-slate-50/70">
                  <td className="p-3 font-bold text-slate-900">5. Proteksi Katodik: Arus Tanding (Impressed Current)</td>
                  <td className="p-3 text-xs text-slate-600">Sumber arus listrik DC luar memaksa besi tetap menjadi katode.</td>
                  <td className="p-3 text-xs text-slate-700">
                    Pipa transmisi gas alam bawah tanah jarak jauh dan tiang anjungan kilang minyak lepas pantai (prinsip sel elektrolisis terbalik).
                  </td>
                </tr>
                <tr className="hover:bg-slate-50/70">
                  <td className="p-3 font-bold text-slate-900">6. Paduan Logam (Alloy)</td>
                  <td className="p-3 text-xs text-slate-600">Mengubah sifat kimia dan struktur kisi atom logam.</td>
                  <td className="p-3 text-xs text-slate-700">
                    <strong>Baja Tahan Karat (Stainless Steel):</strong> Campuran Fe + 18% Cr + 8% Ni. Kromium membentuk lapisan oksida pelindung alami.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Konten Subbab 5.5: Studi Kasus Nyata & Rangkuman Modul 5 */}
      {activeTab === 'kasus' && (
        <div className="space-y-5 animate-in fade-in duration-150">
          <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-2xl text-xs sm:text-sm text-emerald-900 leading-relaxed space-y-2">
            <h4 className="font-extrabold text-sm sm:text-base flex items-center gap-2 text-emerald-950">
              <span>5.5 Menentukan Solusi untuk Kasus Nyata di Lapangan</span>
            </h4>
            <p>
              Pemilihan metode pencegahan korosi di industri harus mempertimbangkan kondisi lingkungan (kelembapan, kadar garam), akses perawatan, umur pakai rancangan, dan faktor biaya ekonomis.
            </p>
          </div>

          {/* Tabel Kasus Nyata */}
          <div className="overflow-x-auto border border-slate-200 rounded-2xl shadow-2xs">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="bg-slate-100/80 text-slate-700 border-b border-slate-200">
                  <th className="p-3 font-extrabold w-48">Kasus Benda Nyata</th>
                  <th className="p-3 font-extrabold w-48">Tantangan Lingkungan</th>
                  <th className="p-3 font-extrabold">Solusi Pencegahan yang Tepat</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-800">
                <tr className="hover:bg-slate-50/70">
                  <td className="p-3 font-bold text-slate-900">Pagar besi daerah pesisir pantai</td>
                  <td className="p-3 text-xs text-slate-600">Udara asin berhembus terus menerus dengan kelembapan tinggi</td>
                  <td className="p-3 text-xs text-emerald-900 font-medium">Cat anti karat berlapis khusus kelautan, atau galvanisasi seng (Zn).</td>
                </tr>
                <tr className="hover:bg-slate-50/70">
                  <td className="p-3 font-bold text-slate-900">Pipa air baja bawah tanah</td>
                  <td className="p-3 text-xs text-slate-600">Tanah lembap dan tertimbun sehingga tidak mungkin dicat ulang secara berkala</td>
                  <td className="p-3 text-xs text-emerald-900 font-medium">Proteksi katodik dengan anode tumbal Magnesium (Mg) yang dihubungkan kawat.</td>
                </tr>
                <tr className="hover:bg-slate-50/70">
                  <td className="p-3 font-bold text-slate-900">Lambung kapal nelayan / kargo</td>
                  <td className="p-3 text-xs text-slate-600">Terendam langsung dalam air laut dengan kadar garam tinggi yang sangat korosif</td>
                  <td className="p-3 text-xs text-emerald-900 font-medium">Cat epoksi bawah air + pemasangan balok anode tumbal Seng (Zn) di lambung.</td>
                </tr>
                <tr className="hover:bg-slate-50/70">
                  <td className="p-3 font-bold text-slate-900">Kaleng kemasan makanan olahan</td>
                  <td className="p-3 text-xs text-slate-600">Harus tahan terhadap keasaman makanan dan tidak boleh meracuni konsumen</td>
                  <td className="p-3 text-xs text-emerald-900 font-medium">Pelapisan timah (tin-plating / Sn) atau polimer aman makanan (hindari benturan penyok).</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Tugas Mini Studi Lapangan */}
          <div className="p-4 bg-sky-50 border border-sky-200 rounded-2xl space-y-2">
            <h5 className="font-extrabold text-sky-950 text-sm flex items-center gap-1.5">
              <Wrench className="w-4 h-4 text-sky-600" />
              <span>Tugas Mini Eksplorasi Mandiri</span>
            </h5>
            <p className="text-xs sm:text-sm text-sky-900 leading-relaxed">
              Amati satu benda besi di sekitar lingkunganmu (misal: pagar gerbang sekolah, rangka sepeda motor, tiang lampu jalan, atau kaleng bekas). Analisis:
            </p>
            <ol className="text-xs sm:text-sm text-sky-900 space-y-1 list-decimal list-inside pl-1">
              <li>Bagian mana yang paling cepat timbul bercak karat dan apa faktor penyebabnya?</li>
              <li>Metode pencegahan korosi apa yang paling cocok dan ekonomis diterapkan pada benda tersebut?</li>
              <li>Tuliskan setengah reaksi redoks yang menjelaskan cara kerja metode perlindungan pilihanmu!</li>
            </ol>
          </div>

          {/* Rangkuman Komprehensif Modul 5 */}
          <div className="p-4 sm:p-5 bg-slate-900 text-white rounded-2xl border border-slate-800 space-y-3">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <h5 className="font-extrabold text-sm text-slate-200">
                Rangkuman Inti Modul 5: Korosi &amp; Metode Pencegahannya
              </h5>
            </div>
            <ul className="text-xs sm:text-sm text-slate-300 space-y-2 list-disc list-inside leading-relaxed">
              <li>
                <strong>Hakikat Korosi:</strong> Merupakan sel volta alami mikroskopik. Atom Fe mengalami oksidasi di anode (<MathFormula formula="\text{Fe} \rightarrow \text{Fe}^{2+} + 2e^-" />), sedangkan gas oksigen terlarut mengalami reduksi di katode (<MathFormula formula="\text{O}_2 + 2\text{H}_2\text{O} + 4e^- \rightarrow 4\text{OH}^-" />).
              </li>
              <li>
                <strong>Faktor Penentu:</strong> Air dan oksigen adalah syarat mutlak terjadinya perkaratan besi. Larutan garam (elektrolit) dan asam mempercepat transfer elektron secara signifikan.
              </li>
              <li>
                <strong>Korosi Galvanik:</strong> Logam dengan nilai <MathFormula formula="E^\circ" /> lebih negatif akan teroksidasi dan berkorban terlebih dahulu saat terjadi kontak listrik langsung dengan logam yang lebih mulia.
              </li>
              <li>
                <strong>Perbandingan Sn vs Zn:</strong> Pelapisan timah (Sn) hanya melindungi saat lapisan utuh; jika tergores besi berkarat lebih cepat. Sebaliknya, galvanisasi seng (Zn) tetap melindungi besi meski tergores karena Zn menjadi anode tumbal.
              </li>
              <li>
                <strong>Proteksi Katodik:</strong> Mengalirkan elektron terus menerus ke besi (baik melalui balok anode tumbal Mg/Zn maupun sumber arus DC tanding) sehingga besi terpaksa berperilaku sebagai katode murni yang tidak dapat melepaskan elektron.
              </li>
            </ul>
          </div>
        </div>
      )}

      {/* Footer Info Bahan Ajar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-3 border-t border-slate-100 text-xs text-slate-500">
        <span className="flex items-center gap-1.5">
          <HelpCircle className="w-3.5 h-3.5 text-slate-400" />
          <span>Bahan ajar terpadu kurikulum kimia kelas XII SMA (Pendekatan Johnstone 3 Representasi)</span>
        </span>
        <span className="font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
          Modul 5 • Korosi &amp; Proteksi Elektrokimia
        </span>
      </div>
    </div>
  );
}
