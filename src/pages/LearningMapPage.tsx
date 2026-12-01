import { Link, useNavigate } from 'react-router-dom';
import { modules } from '../content/index.ts';
import { getBestQuizScore } from '../lib/storage.ts';
import { Map, ArrowRight, CheckCircle2, Circle, Award } from 'lucide-react';

export default function LearningMapPage() {
  const navigate = useNavigate();

  const completedCount = modules.filter((m) => getBestQuizScore(m.id)?.passed).length;
  const finalAssessmentScore = getBestQuizScore('asesmen-akhir');
  const progressPct = Math.round((completedCount / modules.length) * 100);

  return (
    <div className="space-y-8 py-4">
      {/* Header Halaman */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-sky-100 text-sky-800">
          <Map className="w-3.5 h-3.5" />
          <span>Alur Tujuan Pembelajaran (ATP) Kimia SMA</span>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Peta Belajar Elektrokimia Interaktif
            </h1>
            <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">
              Ikuti alur konsep pembelajaran secara bertahap mulai dari pemahaman reaksi redoks dasar, sel elektrokimia (Volta &amp; Elektrolisis), aspek kuantitatif Hukum Faraday, hingga aplikasi nyata proteksi korosi dan Asesmen Akhir.
            </p>
          </div>
          <div className="px-4 py-2.5 bg-white border border-slate-200 rounded-2xl text-xs font-bold text-slate-700 shrink-0 shadow-2xs">
            Progres Modul Tuntas: <span className="text-sky-700 font-extrabold">{completedCount}/{modules.length} ({progressPct}%)</span>
          </div>
        </div>
      </div>

      {/* Diagram Flowchart Interaktif SVG (F2 AC) */}
      <section
        aria-label="Diagram Alur Peta Belajar Interaktif"
        className="bg-white border border-slate-200 rounded-3xl p-4 sm:p-6 shadow-xs space-y-3"
      >
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span className="font-bold text-slate-800">Peta Alur Interaktif (Klik node untuk membuka materi)</span>
          <span className="hidden sm:inline">Hijau = Tuntas (&ge;75%) &bull; Kuning = Proses &bull; Biru/Abu = Siap Dipelajari</span>
        </div>

        <div className="overflow-x-auto pb-1">
          <svg
            viewBox="0 0 960 150"
            className="w-full min-w-[680px] h-auto select-none"
            role="img"
            aria-label="Flowchart alur Modul 1 sampai Modul 5 menuju Asesmen Akhir"
          >
            {/* Garis penghubung antar node */}
            {[0, 1, 2, 3, 4].map((idx) => (
              <g key={`arrow-${idx}`}>
                <line
                  x1={142 + idx * 160}
                  y1={75}
                  x2={170 + idx * 160}
                  y2={75}
                  stroke="#94a3b8"
                  strokeWidth="2.5"
                />
                <polygon
                  points={`${170 + idx * 160},70 ${178 + idx * 160},75 ${170 + idx * 160},80`}
                  fill="#64748b"
                />
              </g>
            ))}

            {/* 5 Node Modul */}
            {modules.map((mod, idx) => {
              const best = getBestQuizScore(mod.id);
              const x = 18 + idx * 160;
              const isPassed = Boolean(best?.passed);
              const hasAttempt = Boolean(best);

              const fill = isPassed ? '#ecfdf5' : hasAttempt ? '#fffbeb' : '#f0f9ff';
              const stroke = isPassed ? '#10b981' : hasAttempt ? '#f59e0b' : '#0ea5e9';
              const badgeFill = isPassed ? '#059669' : hasAttempt ? '#d97706' : '#0284c7';
              const statusText = isPassed ? `Tuntas ${best?.score}%` : hasAttempt ? `Skor ${best?.score}%` : 'Belum Mulai';

              return (
                <g
                  key={mod.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`Buka Modul ${mod.moduleNumber}: ${mod.title}`}
                  onClick={() => navigate(`/modul/${mod.slug}`)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      navigate(`/modul/${mod.slug}`);
                    }
                  }}
                  className="cursor-pointer group"
                >
                  <rect
                    x={x}
                    y={24}
                    width={124}
                    height={102}
                    rx={16}
                    fill={fill}
                    stroke={stroke}
                    strokeWidth="2"
                  />
                  <rect x={x + 12} y={36} width={66} height={20} rx={6} fill={badgeFill} />
                  <text x={x + 45} y={50} textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">
                    Modul {mod.moduleNumber}
                  </text>
                  <text x={x + 62} y={76} textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="700">
                    {mod.tpCodes[0]}
                  </text>
                  <text x={x + 62} y={96} textAnchor="middle" fill="#475569" fontSize="10.5" fontWeight="600">
                    {statusText}
                  </text>
                  <text x={x + 62} y={114} textAnchor="middle" fill="#0369a1" fontSize="10" fontWeight="700">
                    Buka &rarr;
                  </text>
                </g>
              );
            })}

            {/* Node ke-6: Asesmen Akhir (TP7) */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Buka Asesmen Akhir Komprehensif TP7"
              onClick={() => navigate('/asesmen?mode=akhir')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  navigate('/asesmen?mode=akhir');
                }
              }}
              className="cursor-pointer"
            >
              <rect
                x={818}
                y={24}
                width={126}
                height={102}
                rx={16}
                fill={finalAssessmentScore?.passed ? '#ecfdf5' : '#eef2ff'}
                stroke={finalAssessmentScore?.passed ? '#10b981' : '#6366f1'}
                strokeWidth="2.5"
              />
              <rect
                x={830}
                y={36}
                width={102}
                height={20}
                rx={6}
                fill={finalAssessmentScore?.passed ? '#059669' : '#4f46e5'}
              />
              <text x={881} y={50} textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="700">
                Asesmen Akhir
              </text>
              <text x={881} y={76} textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="700">
                TP7 Sintesis
              </text>
              <text x={881} y={96} textAnchor="middle" fill="#475569" fontSize="10.5" fontWeight="600">
                {finalAssessmentScore ? `Skor ${finalAssessmentScore.score}%` : 'Ujian Terpadu'}
              </text>
              <text x={881} y={114} textAnchor="middle" fill="#4338ca" fontSize="10" fontWeight="700">
                Mulai &rarr;
              </text>
            </g>
          </svg>
        </div>
      </section>

      {/* Alur Garis Waktu Modul (Interactive Roadmap) */}
      <div className="relative border-l-2 border-sky-200 ml-4 sm:ml-6 space-y-8 py-2">
        {modules.map((mod, index) => {
          const best = getBestQuizScore(mod.id);
          const isPassed = Boolean(best?.passed);

          return (
            <div key={mod.id} className="relative pl-6 sm:pl-8 group">
              {/* Titik Penanda Langkah */}
              <div
                className={`absolute -left-[17px] top-1.5 w-8 h-8 rounded-full font-bold text-xs flex items-center justify-center shadow-xs transition-colors ${
                  isPassed
                    ? 'bg-emerald-600 text-white border-2 border-emerald-600'
                    : 'bg-white border-2 border-sky-500 text-sky-600 group-hover:bg-sky-500 group-hover:text-white'
                }`}
              >
                {index + 1}
              </div>

              {/* Kartu Modul Roadmap */}
              <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-xs hover:border-sky-300 hover:shadow-sm transition-all space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-sky-50 text-sky-700">
                      Modul {mod.moduleNumber} &bull; {mod.tpCodes.join(', ')}
                    </span>
                    {best && (
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                          best.passed
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {best.passed ? `Tuntas (${best.score}%)` : `Skor Terbaik: ${best.score}%`}
                      </span>
                    )}
                  </div>
                  <span className="text-xs font-medium text-slate-500">Estimasi {mod.estimatedMinutes} Menit</span>
                </div>

                <h2 className="text-lg font-bold text-slate-900 group-hover:text-sky-600 transition-colors">
                  {mod.title}
                </h2>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {mod.subtitle}
                </p>

                {/* Tujuan Pembelajaran Khusus */}
                <div className="pt-2">
                  <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                    Tujuan Pembelajaran (Learning Objectives):
                  </h3>
                  <ul className="space-y-1.5 text-xs text-slate-600">
                    {mod.learningObjectives.map((obj, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Circle className="w-3 h-3 text-sky-500 shrink-0 mt-0.5 fill-sky-500" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tombol Akses Modul */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <CheckCircle2 className={`w-4 h-4 ${isPassed ? 'text-emerald-600' : 'text-slate-300'}`} />
                    <span>{mod.steps.length} Langkah Representasi</span>
                  </div>
                  <Link
                    to={`/modul/${mod.slug}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-sky-600 hover:bg-sky-500 text-white shadow-xs transition-colors min-h-[44px]"
                  >
                    <span>Buka Modul</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}

        {/* Node Roadmap Terakhir: Asesmen Akhir */}
        <div className="relative pl-6 sm:pl-8 group">
          <div className="absolute -left-[17px] top-1.5 w-8 h-8 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center shadow-xs">
            <Award className="w-4 h-4" />
          </div>
          <div className="bg-gradient-to-r from-indigo-50 to-sky-50 p-5 sm:p-6 rounded-2xl border border-indigo-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-100 text-indigo-800">
                Evaluasi Akhir &bull; TP7
              </span>
              <h2 className="text-lg font-bold text-slate-900">
                Asesmen Akhir Komprehensif Tiga Representasi
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Menguji sintesis seluruh TP1–TP6 beserta tugas analisis tiga level representasi.
              </p>
            </div>
            <Link
              to="/asesmen?mode=akhir"
              className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow-xs transition-colors min-h-[44px] shrink-0"
            >
              <span>Buka Asesmen Akhir</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
