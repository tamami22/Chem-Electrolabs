import type { StepVisualType } from '../../content/types.ts';

export default function VoltaStepVisuals({ type }: { type?: StepVisualType }) {
  if (!type) return null;

  if (type === 'volta-macro') {
    return (
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3 sm:p-4">
        <svg
          viewBox="0 0 560 270"
          className="w-full h-auto"
          role="img"
          aria-label="Diagram makroskopik sel volta Zn-Cu dengan voltmeter +1,10 V, lampu menyala, elektrode Zn menipis, dan elektrode Cu menebal"
        >
          {/* Kabel & Voltmeter */}
          <path d="M 120 95 L 120 38 L 220 38" fill="none" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M 340 38 L 440 38 L 440 95" fill="none" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
          <rect x="220" y="14" width="120" height="44" rx="9" fill="#0f172a" stroke="#475569" strokeWidth="2" />
          <text x="280" y="29" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontWeight="700">VOLTMETER</text>
          <text x="280" y="48" textAnchor="middle" fill="#38bdf8" fontSize="15" fontWeight="800">+1,10 V</text>

          {/* Lampu menyala */}
          <circle cx="280" cy="82" r="14" fill="#fde047" stroke="#ca8a04" strokeWidth="2" />
          <text x="280" y="86" textAnchor="middle" fill="#1e293b" fontSize="8.5" fontWeight="800">ON</text>
          <text x="172" y="28" textAnchor="middle" fill="#b45309" fontSize="10" fontWeight="800">e⁻ →</text>
          <text x="388" y="28" textAnchor="middle" fill="#b45309" fontSize="10" fontWeight="800">e⁻ →</text>

          {/* Gelas Kiri (ZnSO4) & Gelas Kanan (CuSO4) */}
          <rect x="60" y="150" width="145" height="90" rx="6" fill="#e0f2fe" opacity="0.7" />
          <path d="M 60 125 L 60 236 Q 60 242 66 242 L 199 242 Q 205 242 205 236 L 205 125" fill="none" stroke="#64748b" strokeWidth="2.5" />
          <rect x="355" y="150" width="145" height="90" rx="6" fill="#bae6fd" opacity="0.85" />
          <path d="M 355 125 L 355 236 Q 355 242 361 242 L 494 242 Q 500 242 500 236 L 500 125" fill="none" stroke="#64748b" strokeWidth="2.5" />

          {/* Jembatan Garam */}
          <path d="M 178 185 L 178 118 Q 178 104 192 104 L 368 104 Q 382 104 382 118 L 382 185" fill="none" stroke="#cbd5e1" strokeWidth="16" strokeLinecap="round" />
          <text x="280" y="108" textAnchor="middle" fill="#1e293b" fontSize="9" fontWeight="800">Jembatan Garam (KCl)</text>

          {/* Elektrode Zn (terkikis) & Cu (endapan menebal) */}
          <rect x="106" y="95" width="28" height="118" rx="3" fill="#94a3b8" stroke="#334155" strokeWidth="2" />
          <text x="120" y="148" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="900">Zn</text>
          <text x="120" y="232" textAnchor="middle" fill="#0f172a" fontSize="10" fontWeight="700">ZnSO₄ (1 M)</text>
          <text x="120" y="260" textAnchor="middle" fill="#0369a1" fontSize="10.5" fontWeight="800">Anoda (−) • Massa menyusut</text>

          <rect x="424" y="95" width="32" height="118" rx="3" fill="#b45309" stroke="#334155" strokeWidth="2" />
          <text x="440" y="148" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="900">Cu</text>
          <text x="440" y="232" textAnchor="middle" fill="#0f172a" fontSize="10" fontWeight="700">CuSO₄ (1 M)</text>
          <text x="440" y="260" textAnchor="middle" fill="#0369a1" fontSize="10.5" fontWeight="800">Katoda (+) • Endapan menebal</text>
        </svg>
      </div>
    );
  }

  if (type === 'volta-submicro') {
    return (
      <div className="bg-sky-50/60 border border-sky-200 rounded-2xl p-3 sm:p-4">
        <svg
          viewBox="0 0 560 275"
          className="w-full h-auto"
          role="img"
          aria-label="Diagram submikroskopik sel volta: atom Zn melepas elektron ke kawat menuju katoda Cu, ion Zn2+ masuk ke larutan, ion Cu2+ mengendap di Cu, serta migrasi Cl- ke anoda dan K+ ke katoda melalui jembatan garam"
        >
          {/* Kawat Penghubung Atas + Partikel Elektron */}
          <path d="M 110 95 L 110 34 L 450 34 L 450 95" fill="none" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
          <text x="280" y="18" textAnchor="middle" fill="#b45309" fontSize="10.5" fontWeight="800">
            Aliran Elektron di Kawat (Anoda → Katoda)
          </text>
          {[195, 280, 365].map((cx) => (
            <g key={cx}>
              <circle cx={cx} cy="34" r="8.5" fill="#f59e0b" stroke="#fef3c7" strokeWidth="1.5" />
              <text x={cx} y="37" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="900">e⁻</text>
            </g>
          ))}

          {/* Gelas Kimia Kiri (Anoda Zn dalam ZnSO4) */}
          <rect x="45" y="148" width="160" height="94" rx="6" fill="#e0f2fe" opacity="0.75" />
          <path d="M 45 122 L 45 238 Q 45 244 51 244 L 199 244 Q 205 244 205 238 L 205 122" fill="none" stroke="#64748b" strokeWidth="2.5" />

          {/* Gelas Kimia Kanan (Katoda Cu dalam CuSO4) */}
          <rect x="355" y="148" width="160" height="94" rx="6" fill="#bae6fd" opacity="0.85" />
          <path d="M 355 122 L 355 238 Q 355 244 361 244 L 509 244 Q 515 244 515 238 L 515 122" fill="none" stroke="#64748b" strokeWidth="2.5" />

          {/* Jembatan Garam (U-Tube) + Ion K+ & Cl- */}
          <path d="M 182 188 L 182 110 Q 182 96 196 96 L 364 96 Q 378 96 378 110 L 378 188" fill="none" stroke="#cbd5e1" strokeWidth="18" strokeLinecap="round" />
          <text x="280" y="78" textAnchor="middle" fill="#334155" fontSize="9.5" fontWeight="800">
            Jembatan Garam (Menjaga Netralitas Muatan)
          </text>
          <circle cx="240" cy="96" r="10" fill="#059669" stroke="#ffffff" strokeWidth="1.2" />
          <text x="240" y="99" textAnchor="middle" fill="#ffffff" fontSize="7.5" fontWeight="800">Cl⁻</text>
          <text x="216" y="100" textAnchor="middle" fill="#059669" fontSize="11" fontWeight="900">←</text>

          <circle cx="320" cy="96" r="10" fill="#0284c7" stroke="#ffffff" strokeWidth="1.2" />
          <text x="320" y="99" textAnchor="middle" fill="#ffffff" fontSize="7.5" fontWeight="800">K⁺</text>
          <text x="344" y="100" textAnchor="middle" fill="#0284c7" fontSize="11" fontWeight="900">→</text>

          {/* Elektrode Kiri (Zn) + Partikel Oksidasi */}
          <rect x="94" y="95" width="32" height="122" rx="4" fill="#94a3b8" stroke="#334155" strokeWidth="2" />
          <text x="110" y="138" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="900">Zn</text>
          <circle cx="152" cy="182" r="13" fill="#ffffff" stroke="#0284c7" strokeWidth="1.8" />
          <text x="152" y="186" textAnchor="middle" fill="#0369a1" fontSize="9" fontWeight="800">Zn²⁺</text>
          <path d="M 128 182 L 137 182" stroke="#0284c7" strokeWidth="2" />
          <text x="110" y="112" textAnchor="middle" fill="#b45309" fontSize="9" fontWeight="800">↑ e⁻</text>

          {/* Elektrode Kanan (Cu) + Partikel Reduksi */}
          <rect x="434" y="95" width="32" height="122" rx="4" fill="#b45309" stroke="#334155" strokeWidth="2" />
          <text x="450" y="138" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="900">Cu</text>
          <circle cx="404" cy="182" r="13" fill="#ffffff" stroke="#0284c7" strokeWidth="1.8" />
          <text x="404" y="186" textAnchor="middle" fill="#0369a1" fontSize="9" fontWeight="800">Cu²⁺</text>
          <path d="M 419 182 L 431 182" stroke="#b45309" strokeWidth="2" />
          <text x="450" y="112" textAnchor="middle" fill="#fde047" fontSize="9" fontWeight="800">↓ e⁻</text>

          {/* Keterangan Reaksi Partikel di Bawah Bejana */}
          <text x="125" y="264" textAnchor="middle" fill="#0369a1" fontSize="10.5" fontWeight="800">
            Anoda: Zn(s) → Zn²⁺ + 2e⁻ (larut)
          </text>
          <text x="435" y="264" textAnchor="middle" fill="#0369a1" fontSize="10.5" fontWeight="800">
            Katoda: Cu²⁺ + 2e⁻ → Cu(s) (mengendap)
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="bg-indigo-50/60 border border-indigo-200 rounded-2xl p-3 sm:p-4">
      <svg
        viewBox="0 0 560 150"
        className="w-full h-auto"
        role="img"
        aria-label="Skala Deret Volta dan Potensial Reduksi Standar E° dari Mg (-2,37 V) hingga Ag (+0,80 V)"
      >
        <text x="280" y="20" textAnchor="middle" fill="#1e293b" fontSize="11" fontWeight="800">
          Deret Volta &amp; Skala Potensial Reduksi Standar (E°)
        </text>
        <line x1="40" y1="72" x2="520" y2="72" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
        {[
          { x: 55, sym: 'Mg', v: '-2,37 V', color: '#0284c7' },
          { x: 145, sym: 'Zn', v: '-0,76 V', color: '#0284c7' },
          { x: 235, sym: 'Fe', v: '-0,44 V', color: '#0284c7' },
          { x: 325, sym: 'H₂', v: '0,00 V', color: '#475569' },
          { x: 415, sym: 'Cu', v: '+0,34 V', color: '#b45309' },
          { x: 505, sym: 'Ag', v: '+0,80 V', color: '#b45309' },
        ].map((item) => (
          <g key={item.sym}>
            <circle cx={item.x} cy="72" r="14" fill={item.color} stroke="#ffffff" strokeWidth="2" />
            <text x={item.x} y="76" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="800">
              {item.sym}
            </text>
            <text x={item.x} y="102" textAnchor="middle" fill="#0f172a" fontSize="9.5" fontWeight="700">
              {item.v}
            </text>
          </g>
        ))}
        <text x="145" y="132" textAnchor="middle" fill="#0369a1" fontSize="10" fontWeight="800">
          ← E° lebih negatif: Mudah Oksidasi (Anoda)
        </text>
        <text x="420" y="132" textAnchor="middle" fill="#b45309" fontSize="10" fontWeight="800">
          E° lebih positif: Mudah Reduksi (Katoda) →
        </text>
      </svg>
    </div>
  );
}
