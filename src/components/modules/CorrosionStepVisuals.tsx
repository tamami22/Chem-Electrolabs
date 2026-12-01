import type { StepVisualType } from '../../content/types.ts';

const tubes = [
  { center: 56, liquid: null },
  { center: 168, liquid: 'url(#salt-water)' },
  { center: 280, liquid: 'url(#distilled-water)' },
  { center: 392, liquid: 'url(#distilled-water)' },
  { center: 504, liquid: 'url(#cooking-oil)' },
];

export default function CorrosionStepVisuals({ type }: { type?: StepVisualType }) {
  if (type !== 'corrosion-nail-experiment') return null;

  return (
    <figure className="overflow-hidden rounded-2xl border border-sky-200 bg-gradient-to-b from-sky-50 to-white p-3 sm:p-5">
      <svg
        viewBox="0 0 560 205"
        className="w-full h-auto"
        role="img"
        aria-label="Ilustrasi lima tabung percobaan paku: udara, air garam, air suling, air suling didihkan dengan lapisan minyak di dalam tabung, serta minyak goreng"
      >
        <title>Lima kondisi percobaan korosi pada paku</title>
        <defs>
          <linearGradient id="glass" x1="0" x2="1">
            <stop offset="0" stopColor="#94a3b8" stopOpacity=".28" />
            <stop offset=".18" stopColor="#fff" stopOpacity=".9" />
            <stop offset=".58" stopColor="#dbeafe" stopOpacity=".12" />
            <stop offset=".86" stopColor="#fff" stopOpacity=".72" />
            <stop offset="1" stopColor="#64748b" stopOpacity=".3" />
          </linearGradient>
          <linearGradient id="salt-water" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#38bdf8" stopOpacity=".76" />
            <stop offset="1" stopColor="#0369a1" stopOpacity=".88" />
          </linearGradient>
          <linearGradient id="distilled-water" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#bae6fd" stopOpacity=".72" />
            <stop offset="1" stopColor="#38bdf8" stopOpacity=".82" />
          </linearGradient>
          <linearGradient id="cooking-oil" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#fef08a" stopOpacity=".94" />
            <stop offset="1" stopColor="#eab308" stopOpacity=".92" />
          </linearGradient>
          <linearGradient id="oil-layer" x1="0" y1="0" x2="1" y2="0">
            <stop stopColor="#ca8a04" />
            <stop offset=".2" stopColor="#fef08a" />
            <stop offset=".55" stopColor="#facc15" />
            <stop offset=".82" stopColor="#fde68a" />
            <stop offset="1" stopColor="#a16207" />
          </linearGradient>
          <linearGradient id="nail" x1="0" x2="1">
            <stop stopColor="#475569" />
            <stop offset=".45" stopColor="#e2e8f0" />
            <stop offset="1" stopColor="#64748b" />
          </linearGradient>
          <filter id="tube-shadow" x="-.4" y="-.2" width="1.8" height="1.6">
            <feGaussianBlur in="SourceAlpha" stdDeviation="3" />
            <feOffset dy="4" />
            <feComponentTransfer>
              <feFuncA type="linear" slope=".18" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          {tubes.map(({ center }, index) => (
            <clipPath id={`tube-${index}`} key={index}>
              <path d={`M${center - 27} 39V143a27 27 0 0 0 54 0V39Z`} />
            </clipPath>
          ))}
        </defs>

        {tubes.map(({ center, liquid }, index) => (
          <g key={center} filter="url(#tube-shadow)">
            <ellipse cx={center} cy="177" rx="39" ry="7" fill="#0f172a" opacity=".1" />
            {liquid && (
              <g clipPath={`url(#tube-${index})`}>
                <rect
                  x={center - 27}
                  y={index === 4 ? 88 : 99}
                  width="54"
                  height={156 - (index === 4 ? 88 : 99)}
                  fill={liquid}
                />
                <ellipse
                  cx={center}
                  cy={index === 4 ? 89 : 100}
                  rx="27"
                  ry="5"
                  fill={index === 4 ? '#facc15' : index === 1 ? '#7dd3fc' : '#bae6fd'}
                  opacity=".9"
                />
                {index === 3 && (
                  <g>
                    <rect
                      x={center - 27}
                      y="84"
                      width="54"
                      height="15"
                      fill="url(#oil-layer)"
                      stroke="#a16207"
                      strokeWidth="1"
                    />
                    <ellipse cx={center} cy="84" rx="27" ry="4" fill="#fde68a" stroke="#a16207" strokeWidth="1" />
                    <path d={`M${center - 19} 88h38`} stroke="#fff7ae" strokeWidth="2" opacity=".9" />
                    <path d={`M${center - 25} 98q25 4 50 0`} fill="none" stroke="#854d0e" strokeWidth="1.5" />
                  </g>
                )}
              </g>
            )}
            <path
              d={`M${center - 27} 39V143a27 27 0 0 0 54 0V39`}
              fill="url(#glass)"
              stroke="#64748b"
              strokeWidth="2.5"
            />
            <ellipse cx={center} cy="39" rx="27" ry="7" fill="#f8fafc" stroke="#64748b" strokeWidth="2.5" />
            <path d={`M${center - 19} 47v88`} stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".8" />
            <path
              d={`M${center - 7} 69l7-3 7 3v7l-4 3v57l-3 9-3-9V79l-4-3z`}
              fill="url(#nail)"
              stroke="#475569"
              strokeWidth="1"
            />
            <path d={`M${center - 5} 73h10`} stroke="#f8fafc" strokeWidth="2" opacity=".9" />
            <circle cx={center} cy="9" r="8" fill="#0ea5e9" />
            <text x={center} y="13" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="800">{index + 1}</text>
          </g>
        ))}
      </svg>

      <figcaption className="mt-1 grid grid-cols-5 gap-1 text-center text-[10px] font-semibold leading-tight text-slate-700 sm:text-xs">
        <span>Udara<br />tabung kosong</span>
        <span>Air garam</span>
        <span>Air suling</span>
        <span>Air suling didihkan<br />+ lapisan minyak</span>
        <span>Minyak goreng</span>
      </figcaption>
      <p className="mt-3 text-center text-xs text-slate-600">
        Samakan jenis paku dan lama pengamatan. Prediksi dahulu: tabung mana yang pakunya paling cepat berkarat?
      </p>
    </figure>
  );
}
