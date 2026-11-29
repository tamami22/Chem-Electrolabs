import type { StepVisualType } from '../../content/types.ts';

function AppleAndNailMacroVisual() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {/* Gambar 1.1: Potongan apel di udara terbuka & pencegahan Vitamin C */}
      <figure className="bg-amber-50/50 border border-amber-200 rounded-2xl p-3 sm:p-4 space-y-2">
        <svg
          viewBox="0 0 520 250"
          className="w-full h-auto"
          role="img"
          aria-label="Gambar 1.1: Potongan apel di udara terbuka berubah dari krem menjadi cokelat karena reaksi oksidasi oleh O2 dibantu enzim PPO, sedangkan apel dengan air jeruk vitamin C tetap pucat lebih lama"
        >
          <title>Gambar 1.1 Potongan apel di udara terbuka dan pencegahan oksidasi</title>
          <desc>
            Perbandingan potongan apel tanpa pelindung yang berubah cokelat akibat oksidasi senyawa fenolik oleh oksigen udara, dengan apel yang dilumuri air jeruk mengandung vitamin C yang tetap pucat lebih lama.
          </desc>

          <rect x="8" y="8" width="504" height="234" rx="14" fill="#ffffff" stroke="#fde68a" strokeWidth="1.5" />
          <text x="260" y="30" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="800">
            Proses Pencokelatan Apel vs Perlindungan Vitamin C
          </text>

          {/* Tahap 1: Baru dipotong */}
          <circle cx="85" cy="96" r="34" fill="#fef3c7" stroke="#dc2626" strokeWidth="4" />
          <ellipse cx="80" cy="96" rx="4" ry="7" fill="#78350f" />
          <ellipse cx="91" cy="96" rx="4" ry="7" fill="#78350f" />
          <text x="85" y="148" textAnchor="middle" fill="#0f172a" fontSize="10" fontWeight="800">1. Baru Dipotong</text>
          <text x="85" y="162" textAnchor="middle" fill="#475569" fontSize="8.5">Daging buah krem segar</text>

          <path d="M 130 96 L 166 96" stroke="#b45309" strokeWidth="2.5" />
          <polygon points="166,91 176,96 166,101" fill="#b45309" />
          <text x="151" y="86" textAnchor="middle" fill="#b45309" fontSize="8.5" fontWeight="800">O₂ + PPO</text>

          {/* Tahap 2: Terpapar udara (mulai cokelat) */}
          <circle cx="222" cy="96" r="34" fill="#d97706" fillOpacity="0.45" stroke="#dc2626" strokeWidth="4" />
          <circle cx="222" cy="96" r="24" fill="#fde68a" fillOpacity="0.7" />
          <ellipse cx="217" cy="96" rx="4" ry="7" fill="#78350f" />
          <ellipse cx="228" cy="96" rx="4" ry="7" fill="#78350f" />
          <text x="222" y="148" textAnchor="middle" fill="#0f172a" fontSize="10" fontWeight="800">2. Teroksidasi</text>
          <text x="222" y="162" textAnchor="middle" fill="#475569" fontSize="8.5">Fenolik melepas e⁻ ke O₂</text>

          <path d="M 268 96 L 304 96" stroke="#78350f" strokeWidth="2.5" />
          <polygon points="304,91 314,96 304,101" fill="#78350f" />

          {/* Tahap 3: Cokelat (Melanin) */}
          <circle cx="358" cy="96" r="34" fill="#92400e" fillOpacity="0.82" stroke="#b91c1c" strokeWidth="4" />
          <ellipse cx="353" cy="96" rx="4" ry="7" fill="#451a03" />
          <ellipse cx="364" cy="96" rx="4" ry="7" fill="#451a03" />
          <text x="358" y="148" textAnchor="middle" fill="#78350f" fontSize="10" fontWeight="800">3. Cokelat (Melanin)</text>
          <text x="358" y="162" textAnchor="middle" fill="#475569" fontSize="8.5">Tanpa air jeruk</text>

          {/* Pembanding: Diberi Air Jeruk (Vitamin C) */}
          <rect x="408" y="54" width="92" height="114" rx="12" fill="#ecfdf5" stroke="#10b981" strokeWidth="1.5" />
          <circle cx="454" cy="92" r="25" fill="#fef9c3" stroke="#16a34a" strokeWidth="3.5" />
          <ellipse cx="450" cy="92" rx="3" ry="5" fill="#78350f" />
          <ellipse cx="459" cy="92" rx="3" ry="5" fill="#78350f" />
          <text x="454" y="132" textAnchor="middle" fill="#065f46" fontSize="9.5" fontWeight="800">+ Air Jeruk</text>
          <text x="454" y="145" textAnchor="middle" fill="#047857" fontSize="8">Vitamin C melepas e⁻</text>
          <text x="454" y="156" textAnchor="middle" fill="#047857" fontSize="8">lebih dulu (tetap pucat)</text>

          {/* Banner cara mencegah */}
          <rect x="22" y="182" width="476" height="46" rx="10" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.2" />
          <text x="260" y="200" textAnchor="middle" fill="#0f172a" fontSize="9.5" fontWeight="800">
            Cara Mencegah Pencokelatan Apel:
          </text>
          <text x="260" y="216" textAnchor="middle" fill="#334155" fontSize="9">
            Lumuri air perasan lemon/jeruk (vitamin C) • Rendam air garam ringan • Oles madu • Simpan di air dingin
          </text>
        </svg>
        <figcaption className="text-[11px] text-slate-600 text-center font-medium">
          Gambar 1.1 Potongan apel di udara terbuka dan perlindungan dengan vitamin C (ilustrasi konsep).
        </figcaption>
      </figure>

      {/* Gambar 1.2: Paku besi dalam larutan CuSO4 awal vs ±15 menit */}
      <figure className="bg-sky-50/50 border border-sky-200 rounded-2xl p-3 sm:p-4 space-y-2">
        <svg
          viewBox="0 0 520 250"
          className="w-full h-auto"
          role="img"
          aria-label="Gambar 1.2: Paku besi dalam larutan tembaga(II) sulfat sebelum (biru, paku abu-abu) dan sesudah 15 menit (biru memudar, paku berlapis merah-cokelat)"
        >
          <title>Gambar 1.2 Paku besi dalam larutan tembaga(II) sulfat</title>
          <desc>
            Bejana kiri menunjukkan kondisi awal dengan paku besi abu-abu dan larutan CuSO4 berwarna biru. Bejana kanan setelah ±15 menit menunjukkan warna biru memudar dan permukaan paku tertutup lapisan tembaga merah-cokelat.
          </desc>

          <rect x="8" y="8" width="504" height="234" rx="14" fill="#ffffff" stroke="#bae6fd" strokeWidth="1.5" />

          {/* Header simbol di atas masing-masing gelas */}
          <text x="135" y="34" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="800">Fe + Cu²⁺</text>
          <text x="385" y="34" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="800">Fe²⁺ + Cu</text>

          {/* Gelas Kiri: Awal */}
          <rect x="65" y="102" width="140" height="90" rx="6" fill="#0ea5e9" fillOpacity="0.68" />
          <path d="M 65 72 L 65 188 Q 65 194 71 194 L 199 194 Q 205 194 205 188 L 205 72" fill="none" stroke="#334155" strokeWidth="2.5" />
          {/* Paku Abu-abu */}
          <rect x="128" y="54" width="14" height="122" rx="3" fill="#94a3b8" stroke="#475569" strokeWidth="1.5" />
          <rect x="123" y="50" width="24" height="7" rx="2" fill="#64748b" />
          <text x="135" y="214" textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="800">Awal</text>
          <text x="135" y="229" textAnchor="middle" fill="#475569" fontSize="9.5">CuSO₄ biru, paku abu-abu</text>

          {/* Panah Tengah */}
          <path d="M 232 132 L 280 132" stroke="#0f172a" strokeWidth="2.5" />
          <polygon points="280,127 290,132 280,137" fill="#0f172a" />

          {/* Gelas Kanan: Setelah ±15 menit */}
          <rect x="315" y="102" width="140" height="90" rx="6" fill="#7dd3fc" fillOpacity="0.38" />
          <path d="M 315 72 L 315 188 Q 315 194 321 194 L 449 194 Q 455 194 455 188 L 455 72" fill="none" stroke="#334155" strokeWidth="2.5" />
          {/* Paku bagian atas abu-abu, bagian tercelup berlapis tembaga merah-cokelat */}
          <rect x="378" y="54" width="14" height="48" rx="2" fill="#94a3b8" stroke="#475569" strokeWidth="1.5" />
          <rect x="376" y="102" width="18" height="74" rx="3" fill="#b45309" stroke="#7c2d12" strokeWidth="1.5" />
          <rect x="373" y="50" width="24" height="7" rx="2" fill="#64748b" />
          <text x="385" y="214" textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="800">Setelah ±15 menit</text>
          <text x="385" y="229" textAnchor="middle" fill="#475569" fontSize="9.5">biru memudar, paku berlapis merah-cokelat</text>
        </svg>
        <figcaption className="text-[11px] text-slate-600 text-center font-medium">
          Gambar 1.2 Paku besi dalam larutan tembaga(II) sulfat sebelum dan sesudah ±15 menit.
        </figcaption>
      </figure>
    </div>
  );
}

function AppleAndNailSubmicroVisual() {
  return (
    <figure className="bg-sky-50/60 border border-sky-200 rounded-2xl p-3 sm:p-4 space-y-2">
      <svg
        viewBox="0 0 560 220"
        className="w-full h-auto"
        role="img"
        aria-label="Model submikroskopik perpindahan elektron pada apel dan paku besi dalam larutan tembaga(II) sulfat"
      >
        <title>Model Submikroskopik Apel dan Paku Besi</title>
        <desc>
          Sisi kiri memperlihatkan vitamin C mendonorkan elektron lebih dulu ke O2 dibanding senyawa fenolik apel. Sisi kanan memperlihatkan atom Fe di permukaan paku melepas 2 elektron ke ion Cu2+ sehingga terbentuk Fe2+ terlarut dan atom Cu yang menempel pada paku.
        </desc>

        {/* Panel Kiri: Apel & Vitamin C */}
        <rect x="12" y="12" width="258" height="196" rx="14" fill="#ffffff" stroke="#fde68a" strokeWidth="1.5" />
        <text x="141" y="34" textAnchor="middle" fill="#92400e" fontSize="11" fontWeight="800">
          Apel + Air Jeruk (Vitamin C)
        </text>
        <rect x="30" y="54" width="84" height="44" rx="10" fill="#ecfdf5" stroke="#10b981" strokeWidth="1.5" />
        <text x="72" y="74" textAnchor="middle" fill="#065f46" fontSize="10" fontWeight="800">Vitamin C</text>
        <text x="72" y="88" textAnchor="middle" fill="#047857" fontSize="8.5">mudah lepas e⁻</text>

        <path d="M 118 76 Q 150 56 180 76" fill="none" stroke="#eab308" strokeWidth="2.5" />
        <polygon points="178,70 186,78 175,80" fill="#eab308" />
        <circle cx="150" cy="60" r="9" fill="var(--ce-electron-color, #FACC15)" stroke="#ca8a04" strokeWidth="1.2" />
        <text x="150" y="63" textAnchor="middle" fill="#0f172a" fontSize="8" fontWeight="900">e⁻</text>

        <circle cx="216" cy="78" r="24" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.8" />
        <text x="216" y="82" textAnchor="middle" fill="#1e40af" fontSize="11" fontWeight="800">O₂</text>

        <rect x="30" y="124" width="222" height="66" rx="10" fill="#fffbeb" stroke="#fcd34d" strokeWidth="1.2" />
        <text x="141" y="145" textAnchor="middle" fill="#78350f" fontSize="9.5" fontWeight="800">
          Vitamin C “dikorbankan” lebih dulu!
        </text>
        <text x="141" y="162" textAnchor="middle" fill="#475569" fontSize="8.5">
          Senyawa fenolik apel terlindungi dari O₂
        </text>
        <text x="141" y="176" textAnchor="middle" fill="#475569" fontSize="8.5">
          sehingga daging apel tetap pucat lebih lama.
        </text>

        {/* Panel Kanan: Paku Fe + Cu2+ */}
        <rect x="290" y="12" width="258" height="196" rx="14" fill="#ffffff" stroke="#bae6fd" strokeWidth="1.5" />
        <text x="419" y="34" textAnchor="middle" fill="#0369a1" fontSize="11" fontWeight="800">
          Antarmuka Paku Fe &amp; Ion Cu²⁺
        </text>

        <circle cx="348" cy="108" r="25" fill="#64748b" />
        <text x="348" y="112" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="900">Fe</text>
        <text x="348" y="149" textAnchor="middle" fill="#334155" fontSize="9" fontWeight="700">atom paku larut</text>
        <text x="348" y="162" textAnchor="middle" fill="#ef4444" fontSize="9" fontWeight="800">jadi ion Fe²⁺</text>

        <path d="M 366 84 Q 418 46 468 84" fill="none" stroke="#eab308" strokeWidth="2.5" />
        <polygon points="465,78 474,87 462,88" fill="#eab308" />
        <circle cx="404" cy="58" r="9" fill="var(--ce-electron-color, #FACC15)" stroke="#ca8a04" strokeWidth="1.2" />
        <text x="404" y="61" textAnchor="middle" fill="#0f172a" fontSize="8" fontWeight="900">e⁻</text>
        <circle cx="432" cy="58" r="9" fill="var(--ce-electron-color, #FACC15)" stroke="#ca8a04" strokeWidth="1.2" />
        <text x="432" y="61" textAnchor="middle" fill="#0f172a" fontSize="8" fontWeight="900">e⁻</text>

        <circle cx="490" cy="108" r="25" fill="#2563eb" />
        <text x="490" y="112" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="900">Cu²⁺</text>
        <text x="490" y="149" textAnchor="middle" fill="#1e40af" fontSize="9" fontWeight="700">ion biru berkurang</text>
        <text x="490" y="162" textAnchor="middle" fill="#b45309" fontSize="9" fontWeight="800">mengendap jadi Cu</text>

        <text x="419" y="190" textAnchor="middle" fill="#0f172a" fontSize="9" fontWeight="700">
          Warna biru memudar karena konsentrasi Cu²⁺ turun
        </text>
      </svg>
      <figcaption className="text-[11px] text-slate-600 text-center font-medium">
        Model partikel: vitamin C melindungi senyawa fenolik apel, dan atom Fe mentransfer 2e⁻ ke ion Cu²⁺.
      </figcaption>
    </figure>
  );
}

function ElectronTransferVisual() {
  return (
    <figure className="bg-sky-50/60 border border-sky-200 rounded-2xl p-3 sm:p-4 space-y-2">
      <svg
        viewBox="0 0 560 195"
        className="w-full h-auto"
        role="img"
        aria-label="Gambar 1.3: Dua elektron berpindah dari atom Fe ke ion Cu2+, Fe mengalami oksidasi menjadi Fe2+ dan Cu2+ mengalami reduksi menjadi Cu"
      >
        <title>Gambar 1.3 Dua elektron berpindah dari atom Fe ke ion Cu²⁺</title>
        <desc>
          Model sederhana perpindahan dua elektron secara langsung dari atom Fe yang mengalami oksidasi ke ion Cu2+ yang mengalami reduksi sehingga paku larut menjadi ion Fe2+ dan tembaga mengendap sebagai Cu.
        </desc>

        <rect x="8" y="8" width="544" height="179" rx="14" fill="#ffffff" stroke="#bae6fd" strokeWidth="1.5" />

        {/* Reaktan kiri: Fe & Cu2+ */}
        <circle cx="96" cy="96" r="28" fill="#64748b" />
        <text x="96" y="101" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="900">Fe</text>
        <text x="96" y="146" textAnchor="middle" fill="#0f172a" fontSize="10.5" fontWeight="800">Fe melepas 2 e⁻</text>
        <text x="96" y="162" textAnchor="middle" fill="#ef4444" fontSize="10" fontWeight="700">oksidasi</text>

        {/* Busur transfer 2 elektron */}
        <path d="M 118 72 Q 162 28 206 72" fill="none" stroke="#1e293b" strokeWidth="2.5" />
        <polygon points="202,65 211,76 198,74" fill="#1e293b" />
        <circle cx="144" cy="44" r="10.5" fill="var(--ce-electron-color, #FACC15)" stroke="#ca8a04" strokeWidth="1.5" />
        <text x="144" y="48" textAnchor="middle" fill="#0f172a" fontSize="8.5" fontWeight="900">e⁻</text>
        <circle cx="178" cy="44" r="10.5" fill="var(--ce-electron-color, #FACC15)" stroke="#ca8a04" strokeWidth="1.5" />
        <text x="178" y="48" textAnchor="middle" fill="#0f172a" fontSize="8.5" fontWeight="900">e⁻</text>

        <circle cx="232" cy="96" r="28" fill="#2563eb" />
        <text x="232" y="101" textAnchor="middle" fill="#ffffff" fontSize="12.5" fontWeight="900">Cu²⁺</text>
        <text x="232" y="146" textAnchor="middle" fill="#0f172a" fontSize="10.5" fontWeight="800">Cu²⁺ menerima 2 e⁻</text>
        <text x="232" y="162" textAnchor="middle" fill="#2563eb" fontSize="10" fontWeight="700">reduksi</text>

        {/* Panah reaksi tengah */}
        <path d="M 278 96 L 328 96" stroke="#0f172a" strokeWidth="2.8" />
        <polygon points="326,90 338,96 326,102" fill="#0f172a" />

        {/* Produk kanan: Fe2+ & Cu */}
        <circle cx="384" cy="96" r="26" fill="#94a3b8" />
        <text x="384" y="101" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="900">Fe²⁺</text>

        <circle cx="486" cy="96" r="28" fill="#b45309" />
        <text x="486" y="101" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="900">Cu</text>

        <text x="435" y="146" textAnchor="middle" fill="#475569" fontSize="10" fontStyle="italic">
          paku larut jadi ion,
        </text>
        <text x="435" y="161" textAnchor="middle" fill="#475569" fontSize="10" fontStyle="italic">
          tembaga mengendap
        </text>
      </svg>
      <figcaption className="text-[11px] text-slate-600 text-center font-medium">
        Gambar 1.3 Dua elektron berpindah dari atom Fe ke ion Cu²⁺ (model sederhana).
      </figcaption>
    </figure>
  );
}

/**
 * Renders accessible SVG educational visuals for Module 1 (Redox concepts).
 */
export default function RedoxStepVisuals({ type }: { type?: StepVisualType }) {
  if (type === 'redox-apple-nail-macro') return <AppleAndNailMacroVisual />;
  if (type === 'redox-apple-nail-submicro') return <AppleAndNailSubmicroVisual />;
  if (type === 'redox-electron-transfer') return <ElectronTransferVisual />;
  return null;
}
