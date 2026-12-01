import { useState, useEffect, useMemo } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Eye,
  EyeOff,
  Lightbulb,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  HelpCircle,
} from 'lucide-react';
import { standardPotentials, type StandardPotential } from '../../data/index.ts';
import MathFormula from '../ui/MathFormula.tsx';

const STORAGE_KEY = 'chem-electrolabs.v1.volta-sim';

const VOLTA_ELECTRODES = standardPotentials.filter((el) => el.isVoltaElectrode);

const SALT_BY_SYMBOL: Record<string, string> = {
  Mg: 'MgSO₄',
  Zn: 'ZnSO₄',
  Fe: 'FeSO₄',
  Ni: 'NiSO₄',
  Sn: 'SnSO₄',
  Pb: 'Pb(NO₃)₂',
  Cu: 'CuSO₄',
  Ag: 'AgNO₃',
};

const SOLUTION_TINT_BY_SYMBOL: Record<string, string> = {
  Cu: '#bae6fd',
  Fe: '#d1fae5',
  Ni: '#bbf7d0',
};

export interface VoltaAnalysis {
  left: StandardPotential;
  right: StandardPotential;
  anode: StandardPotential;
  cathode: StandardPotential;
  eCell: number;
  isSpontaneous: boolean;
  electronDirection: 'left-to-right' | 'right-to-left' | 'none';
  cellNotationLatex: string;
}

function formatIonLatex(el: StandardPotential): string {
  const charge = el.ionCharge > 1 ? `${el.ionCharge}+` : '+';
  return `\\text{${el.symbol}}^{${charge}}\\text{(aq)}`;
}

// oxlint-disable-next-line react/only-export-components
export function analyzeVoltaCell(leftId: string, rightId: string): VoltaAnalysis {
  const left = VOLTA_ELECTRODES.find((e) => e.id === leftId) ?? VOLTA_ELECTRODES[1];
  const right = VOLTA_ELECTRODES.find((e) => e.id === rightId) ?? VOLTA_ELECTRODES[6];

  if (left.id === right.id) {
    return {
      left,
      right,
      anode: left,
      cathode: right,
      eCell: 0,
      isSpontaneous: false,
      electronDirection: 'none',
      cellNotationLatex: `\\text{${left.symbol}(s)} \\mid ${formatIonLatex(left)} \\parallel ${formatIonLatex(right)} \\mid \\text{${right.symbol}(s)}`,
    };
  }

  const leftIsAnode = left.standardPotential < right.standardPotential;
  const anode = leftIsAnode ? left : right;
  const cathode = leftIsAnode ? right : left;
  const eCell = Number((cathode.standardPotential - anode.standardPotential).toFixed(2));

  return {
    left,
    right,
    anode,
    cathode,
    eCell,
    isSpontaneous: eCell > 0,
    electronDirection: leftIsAnode ? 'left-to-right' : 'right-to-left',
    cellNotationLatex: `\\text{${anode.symbol}(s)} \\mid ${formatIonLatex(anode)} \\parallel ${formatIonLatex(cathode)} \\mid \\text{${cathode.symbol}(s)}`,
  };
}

interface PersistedVoltaState {
  leftId: string;
  rightId: string;
  isRunning: boolean;
  showHalfReactions: boolean;
  showCellNotation: boolean;
  quizMode: boolean;
}

function loadSavedState(): PersistedVoltaState {
  const defaults: PersistedVoltaState = {
    leftId: 'zn',
    rightId: 'cu',
    isRunning: false,
    showHalfReactions: true,
    showCellNotation: true,
    quizMode: true,
  };
  if (typeof window === 'undefined' || !window.localStorage) return defaults;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<PersistedVoltaState>;
    return {
      leftId: VOLTA_ELECTRODES.some((e) => e.id === parsed.leftId) ? parsed.leftId! : 'zn',
      rightId: VOLTA_ELECTRODES.some((e) => e.id === parsed.rightId) ? parsed.rightId! : 'cu',
      isRunning: Boolean(parsed.isRunning),
      showHalfReactions: parsed.showHalfReactions ?? true,
      showCellNotation: parsed.showCellNotation ?? true,
      quizMode: true,
    };
  } catch {
    return defaults;
  }
}

function formatVolt(v: number): string {
  const sign = v > 0 ? '+' : '';
  return `${sign}${v.toFixed(2).replace('.', ',')} V`;
}

export default function VoltaCellSimulator() {
  const initial = useMemo(() => loadSavedState(), []);
  const [leftId, setLeftId] = useState(initial.leftId);
  const [rightId, setRightId] = useState(initial.rightId);
  const [isRunning, setIsRunning] = useState(initial.isRunning);
  const [showHalfReactions, setShowHalfReactions] = useState(initial.showHalfReactions);
  const [showCellNotation, setShowCellNotation] = useState(initial.showCellNotation);
  const [quizMode, setQuizMode] = useState(initial.quizMode);

  // State mode Uji Pemahaman
  const [guessAnodeId, setGuessAnodeId] = useState('');
  const [guessCathodeId, setGuessCathodeId] = useState('');
  const [guessECell, setGuessECell] = useState('');
  const [quizFeedback, setQuizFeedback] = useState<{ ok: boolean; message: string } | null>(null);

  const cell = useMemo(() => analyzeVoltaCell(leftId, rightId), [leftId, rightId]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.localStorage) return;
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ leftId, rightId, isRunning, showHalfReactions, showCellNotation, quizMode })
      );
    } catch {
      // Abaikan error kuota penyimpanan
    }
  }, [leftId, rightId, isRunning, showHalfReactions, showCellNotation, quizMode]);

  const clearQuizInputs = () => {
    setGuessAnodeId('');
    setGuessCathodeId('');
    setGuessECell('');
    setQuizFeedback(null);
  };

  const handleElectrodeChange = (side: 'left' | 'right', id: string) => {
    if (side === 'left') setLeftId(id);
    else setRightId(id);
    setQuizMode(true);
    clearQuizInputs();
  };

  const handleReset = () => {
    setLeftId('zn');
    setRightId('cu');
    setIsRunning(false);
    setShowHalfReactions(true);
    setShowCellNotation(true);
    setQuizMode(true);
    clearQuizInputs();
  };

  const handleCheckQuiz = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cell.isSpontaneous) {
      const num = Number(guessECell.replace(',', '.'));
      if (!Number.isNaN(num) && Math.abs(num) <= 0.01) {
        setQuizFeedback({
          ok: true,
          message: 'Benar! Kedua elektrode identik sehingga E°sel = 0,00 V dan sel tidak menghasilkan arus.',
        });
      } else {
        setQuizFeedback({
          ok: false,
          message: 'Belum tepat. Untuk elektrode yang sama, E°sel = 0,00 V (non-spontan).',
        });
      }
      setQuizMode(false);
      return;
    }

    const parsedV = Number(guessECell.replace(',', '.'));
    const anodeOk = guessAnodeId === cell.anode.id;
    const cathodeOk = guessCathodeId === cell.cathode.id;
    const voltOk = !Number.isNaN(parsedV) && Math.abs(parsedV - cell.eCell) <= 0.02;

    if (anodeOk && cathodeOk && voltOk) {
      setQuizFeedback({
        ok: true,
        message: `Tepat sekali! Anoda: ${cell.anode.symbol}, Katoda: ${cell.cathode.symbol}, dan E°sel = ${formatVolt(cell.eCell)}.`,
      });
    } else {
      const hints: string[] = [];
      if (!anodeOk) hints.push(`Anoda seharusnya ${cell.anode.symbol} (E° lebih negatif)`);
      if (!cathodeOk) hints.push(`Katoda seharusnya ${cell.cathode.symbol} (E° lebih positif)`);
      if (!voltOk) hints.push(`E°sel = E°katoda − E°anoda = ${formatVolt(cell.eCell)}`);
      setQuizFeedback({ ok: false, message: `Belum tepat. ${hints.join('; ')}.` });
    }
    setQuizMode(false);
  };

  const lampOn = isRunning && cell.isSpontaneous;
  const leftRole = !cell.isSpontaneous
    ? 'Elektrode Kiri'
    : cell.anode.id === cell.left.id
    ? 'Anoda (−)'
    : 'Katoda (+)';
  const rightRole = !cell.isSpontaneous
    ? 'Elektrode Kanan'
    : cell.anode.id === cell.right.id
    ? 'Anoda (−)'
    : 'Katoda (+)';

  const leftSalt = SALT_BY_SYMBOL[cell.left.symbol] ?? `${cell.left.symbol}SO₄`;
  const rightSalt = SALT_BY_SYMBOL[cell.right.symbol] ?? `${cell.right.symbol}SO₄`;
  const hideAnswers = quizMode && !quizFeedback?.ok;

  return (
    <section
      aria-label="Simulasi Sel Volta Interaktif"
      className="bg-white border-2 border-slate-200 rounded-3xl p-5 sm:p-6 shadow-xs space-y-5"
    >
      {/* Header Simulasi */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
            Simulasi Sel Volta Interaktif
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Pilih pasangan elektrode logam untuk mengamati aliran elektron, jembatan garam, dan potensial sel standar.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setQuizMode((prev) => !prev);
              clearQuizInputs();
            }}
            aria-pressed={quizMode}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all min-h-[44px] cursor-pointer ${
              quizMode
                ? 'bg-amber-50 text-amber-900 border-amber-300'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            <HelpCircle className="w-4 h-4" />
            <span>{quizMode ? 'Mode Uji Pemahaman: Aktif' : 'Uji Pemahaman'}</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-white text-slate-700 border border-slate-300 hover:bg-slate-50 transition-all min-h-[44px] cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Layout 2 Kolom (1280px) / Tumpukan Vertikal (360px) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Kolom Kiri: Kontrol + Diagram SVG */}
        <div className="lg:col-span-7 space-y-4">
          {/* Pemilihan Elektrode & Tombol Jalankan */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label htmlFor="volta-left-electrode" className="block text-xs font-bold text-slate-700">
                Elektrode Kiri &amp; Larutan
              </label>
              <select
                id="volta-left-electrode"
                value={leftId}
                onChange={(e) => handleElectrodeChange('left', e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-300 text-slate-900 text-xs sm:text-sm font-semibold bg-white focus:border-sky-500 focus:outline-none min-h-[44px] cursor-pointer"
              >
                {VOLTA_ELECTRODES.map((el) => (
                  <option key={el.id} value={el.id}>
                    {el.symbol} ({el.name}) — {SALT_BY_SYMBOL[el.symbol] || el.symbol}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label htmlFor="volta-right-electrode" className="block text-xs font-bold text-slate-700">
                Elektrode Kanan &amp; Larutan
              </label>
              <select
                id="volta-right-electrode"
                value={rightId}
                onChange={(e) => handleElectrodeChange('right', e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-300 text-slate-900 text-xs sm:text-sm font-semibold bg-white focus:border-sky-500 focus:outline-none min-h-[44px] cursor-pointer"
              >
                {VOLTA_ELECTRODES.map((el) => (
                  <option key={el.id} value={el.id}>
                    {el.symbol} ({el.name}) — {SALT_BY_SYMBOL[el.symbol] || el.symbol}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Diagram SVG Sel Volta */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3 sm:p-4">
            <svg
              viewBox="0 0 560 320"
              className="w-full h-auto select-none"
              role="img"
              aria-label={`Diagram Sel Volta ${cell.left.symbol} dalam ${leftSalt} dan ${cell.right.symbol} dalam ${rightSalt}`}
            >
              {/* Kabel penghubung atas */}
              <path
                d="M 115 115 L 115 48 L 220 48"
                fill="none"
                stroke="#334155"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <path
                d="M 340 48 L 445 48 L 445 115"
                fill="none"
                stroke="#334155"
                strokeWidth="4"
                strokeLinecap="round"
              />

              {/* Aliran Arus & Elektron SVG Kontinu saat simulasi berjalan & spontan */}
              {isRunning && cell.isSpontaneous && (() => {
                const wirePath =
                  cell.electronDirection === 'left-to-right'
                    ? 'M 115 115 L 115 48 L 445 48 L 445 115'
                    : 'M 445 115 L 445 48 L 115 48 L 115 115';
                return (
                  <g>
                    <path
                      d={wirePath}
                      fill="none"
                      stroke="#fbbf24"
                      strokeWidth="2.5"
                      strokeDasharray="6 10"
                      strokeLinecap="round"
                    >
                      <animate
                        attributeName="stroke-dashoffset"
                        from="32"
                        to="0"
                        dur="0.9s"
                        repeatCount="indefinite"
                      />
                    </path>
                    {[0, 0.6, 1.2, 1.8].map((delay) => (
                      <g key={delay}>
                        <circle r="6.5" fill="#f59e0b" stroke="#fef3c7" strokeWidth="1.5">
                          <animateMotion
                            path={wirePath}
                            dur="2.4s"
                            begin={`${delay}s`}
                            repeatCount="indefinite"
                          />
                        </circle>
                        <text
                          textAnchor="middle"
                          dy="3"
                          fill="#ffffff"
                          fontSize="7.5"
                          fontWeight="900"
                        >
                          e⁻
                          <animateMotion
                            path={wirePath}
                            dur="2.4s"
                            begin={`${delay}s`}
                            repeatCount="indefinite"
                          />
                        </text>
                      </g>
                    ))}
                  </g>
                );
              })()}

              {/* Voltmeter Digital */}
              <rect
                x="220"
                y="22"
                width="120"
                height="48"
                rx="10"
                fill="#0f172a"
                stroke="#475569"
                strokeWidth="2"
              />
              <text x="280" y="37" textAnchor="middle" fill="#94a3b8" fontSize="9" fontWeight="700">
                VOLTMETER (E°sel)
              </text>
              <text
                x="280"
                y="58"
                textAnchor="middle"
                fill={lampOn ? '#38bdf8' : '#cbd5e1'}
                fontSize="16"
                fontWeight="800"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {hideAnswers ? '?.?? V' : isRunning ? formatVolt(cell.eCell) : '0,00 V'}
              </text>

              {/* Lampu Indikator */}
              <circle
                cx="280"
                cy="96"
                r="16"
                fill={lampOn ? '#fde047' : '#e2e8f0'}
                stroke={lampOn ? '#ca8a04' : '#94a3b8'}
                strokeWidth="2.5"
              />
              {lampOn && (
                <circle
                  cx="280"
                  cy="96"
                  r="23"
                  fill="none"
                  stroke="#facc15"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                />
              )}
              <text x="280" y="100" textAnchor="middle" fill="#1e293b" fontSize="9" fontWeight="800">
                {lampOn ? 'ON' : 'OFF'}
              </text>

              {/* Indikator arah elektron di samping voltmeter */}
              {isRunning && cell.isSpontaneous && (
                <g>
                  <text
                    x="170"
                    y="35"
                    textAnchor="middle"
                    fill="#b45309"
                    fontSize="10.5"
                    fontWeight="800"
                  >
                    {cell.electronDirection === 'left-to-right' ? 'e⁻ →' : '← e⁻'}
                  </text>
                  <text
                    x="390"
                    y="35"
                    textAnchor="middle"
                    fill="#b45309"
                    fontSize="10.5"
                    fontWeight="800"
                  >
                    {cell.electronDirection === 'left-to-right' ? 'e⁻ →' : '← e⁻'}
                  </text>
                </g>
              )}

              {/* Gelas Kimia Kiri */}
              <rect
                x="55"
                y="182"
                width="145"
                height="108"
                rx="8"
                fill={SOLUTION_TINT_BY_SYMBOL[cell.left.symbol] ?? '#e0f2fe'}
                opacity="0.75"
              />
              <path
                d="M 55 150 L 55 286 Q 55 292 61 292 L 194 292 Q 200 292 200 286 L 200 150"
                fill="none"
                stroke="#64748b"
                strokeWidth="3"
              />

              {/* Gelas Kimia Kanan */}
              <rect
                x="360"
                y="182"
                width="145"
                height="108"
                rx="8"
                fill={SOLUTION_TINT_BY_SYMBOL[cell.right.symbol] ?? '#e0f2fe'}
                opacity="0.75"
              />
              <path
                d="M 360 150 L 360 286 Q 360 292 366 292 L 499 292 Q 505 292 505 286 L 505 150"
                fill="none"
                stroke="#64748b"
                strokeWidth="3"
              />

              {/* Jembatan Garam (U-Tube) */}
              <path
                d="M 172 220 L 172 142 Q 172 126 188 126 L 372 126 Q 388 126 388 142 L 388 220"
                fill="none"
                stroke="#cbd5e1"
                strokeWidth="20"
                strokeLinecap="round"
              />
              <path
                d="M 172 220 L 172 142 Q 172 126 188 126 L 372 126 Q 388 126 388 142 L 388 220"
                fill="none"
                stroke="#94a3b8"
                strokeWidth="2"
              />
              <text x="280" y="130" textAnchor="middle" fill="#334155" fontSize="9.5" fontWeight="800">
                Jembatan Garam (KCl)
              </text>
              {isRunning && cell.isSpontaneous && (() => {
                const toRight = 'M 172 195 L 172 142 Q 172 126 188 126 L 372 126 Q 388 126 388 142 L 388 195';
                const toLeft = 'M 388 195 L 388 142 Q 388 126 372 126 L 188 126 Q 172 126 172 142 L 172 195';
                const kPath = cell.electronDirection === 'left-to-right' ? toRight : toLeft;
                const clPath = cell.electronDirection === 'left-to-right' ? toLeft : toRight;
                return (
                  <g>
                    <text x="280" y="154" textAnchor="middle" fill="#0369a1" fontSize="10" fontWeight="700">
                      {cell.electronDirection === 'left-to-right'
                        ? '← Cl⁻ | K⁺ →'
                        : '← K⁺ | Cl⁻ →'}
                    </text>
                    <g>
                      <circle r="8" fill="#0284c7" stroke="#ffffff" strokeWidth="1.2">
                        <animateMotion path={kPath} dur="2.6s" repeatCount="indefinite" />
                      </circle>
                      <text textAnchor="middle" dy="3" fill="#ffffff" fontSize="7" fontWeight="800">
                        K⁺
                        <animateMotion path={kPath} dur="2.6s" repeatCount="indefinite" />
                      </text>
                    </g>
                    <g>
                      <circle r="8" fill="#059669" stroke="#ffffff" strokeWidth="1.2">
                        <animateMotion path={clPath} dur="2.6s" begin="1.3s" repeatCount="indefinite" />
                      </circle>
                      <text textAnchor="middle" dy="3" fill="#ffffff" fontSize="7" fontWeight="800">
                        Cl⁻
                        <animateMotion path={clPath} dur="2.6s" begin="1.3s" repeatCount="indefinite" />
                      </text>
                    </g>
                  </g>
                );
              })()}

              {/* Batang Elektrode Kiri */}
              <rect
                x="98"
                y="115"
                width="34"
                height="138"
                rx="4"
                fill={cell.left.colorHex}
                stroke="#334155"
                strokeWidth="2"
              />
              <text x="115" y="176" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="900">
                {cell.left.symbol}
              </text>

              {/* Batang Elektrode Kanan */}
              <rect
                x="428"
                y="115"
                width="34"
                height="138"
                rx="4"
                fill={cell.right.colorHex}
                stroke="#334155"
                strokeWidth="2"
              />
              <text x="445" y="176" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="900">
                {cell.right.symbol}
              </text>

              {/* Label Larutan & Peran */}
              <text x="127" y="278" textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="700">
                {leftSalt} (1 M)
              </text>
              <text x="432" y="278" textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="700">
                {rightSalt} (1 M)
              </text>
              <text x="127" y="309" textAnchor="middle" fill="#0369a1" fontSize="11" fontWeight="800">
                {hideAnswers ? 'Elektrode Kiri' : leftRole}
              </text>
              <text x="432" y="309" textAnchor="middle" fill="#0369a1" fontSize="11" fontWeight="800">
                {hideAnswers ? 'Elektrode Kanan' : rightRole}
              </text>
            </svg>
          </div>

          {/* Tombol Kontrol Simulasi */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setIsRunning((prev) => !prev)}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-extrabold text-white shadow-sm transition-all min-h-[44px] cursor-pointer ${
                isRunning
                  ? 'bg-slate-700 hover:bg-slate-800'
                  : 'bg-sky-600 hover:bg-sky-500'
              }`}
            >
              {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{isRunning ? 'Jeda Simulasi' : 'Jalankan Simulasi'}</span>
            </button>

            <div className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border border-slate-200 bg-slate-50 text-slate-700 min-h-[44px]">
              <Lightbulb className={`w-4 h-4 ${lampOn ? 'text-amber-500' : 'text-slate-400'}`} />
              <span>Lampu: {lampOn ? 'Menyala' : 'Mati'}</span>
            </div>
          </div>

          {/* Peringatan jika sel non-spontan */}
          {isRunning && !cell.isSpontaneous && (
            <div
              role="status"
              className="p-3.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 text-xs font-bold flex items-center gap-2"
            >
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
              <span>Sel tidak menghasilkan arus (E°sel ≤ 0 V, reaksi non-spontan).</span>
            </div>
          )}
        </div>

        {/* Kolom Kanan: Panel Data / Mode Uji Pemahaman */}
        <div className="lg:col-span-5 space-y-4">
          {quizMode ? (
            <form
              onSubmit={handleCheckQuiz}
              className="pixel-quiz-panel p-4 sm:p-5 rounded-2xl bg-amber-50/60 border-2 border-amber-200 space-y-4"
            >
              <div className="space-y-1">
                <h3 className="text-sm font-extrabold text-slate-900">
                  Mode Uji Pemahaman
                </h3>
                <p className="text-xs text-slate-600">
                  Tentukan anoda, katoda, dan nilai E°sel untuk pasangan{' '}
                  <strong>{cell.left.symbol}</strong> dan <strong>{cell.right.symbol}</strong>.
                </p>
                <div className="flex flex-wrap gap-2 pt-1 text-[11px] font-bold text-slate-700" style={{ fontVariantNumeric: 'tabular-nums' }}>
                  <span className="px-2 py-0.5 rounded-md bg-white border border-amber-200">
                    E° {cell.left.symbol} = {formatVolt(cell.left.standardPotential)}
                  </span>
                  {cell.right.id !== cell.left.id && (
                    <span className="px-2 py-0.5 rounded-md bg-white border border-amber-200">
                      E° {cell.right.symbol} = {formatVolt(cell.right.standardPotential)}
                    </span>
                  )}
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="quiz-anode" className="block text-xs font-bold text-slate-800">
                  Pilih Anoda (Oksidasi)
                </label>
                <select
                  id="quiz-anode"
                  value={guessAnodeId}
                  onChange={(e) => {
                    setGuessAnodeId(e.target.value);
                    setQuizFeedback(null);
                  }}
                  disabled={!cell.isSpontaneous}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 bg-white text-xs font-semibold min-h-[44px]"
                >
                  <option value="">-- Pilih Anoda --</option>
                  <option value={cell.left.id}>{cell.left.symbol} ({cell.left.name})</option>
                  {cell.right.id !== cell.left.id && (
                    <option value={cell.right.id}>{cell.right.symbol} ({cell.right.name})</option>
                  )}
                </select>
              </div>

              <div className="space-y-1">
                <label htmlFor="quiz-cathode" className="block text-xs font-bold text-slate-800">
                  Pilih Katoda (Reduksi)
                </label>
                <select
                  id="quiz-cathode"
                  value={guessCathodeId}
                  onChange={(e) => {
                    setGuessCathodeId(e.target.value);
                    setQuizFeedback(null);
                  }}
                  disabled={!cell.isSpontaneous}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 bg-white text-xs font-semibold min-h-[44px]"
                >
                  <option value="">-- Pilih Katoda --</option>
                  <option value={cell.left.id}>{cell.left.symbol} ({cell.left.name})</option>
                  {cell.right.id !== cell.left.id && (
                    <option value={cell.right.id}>{cell.right.symbol} ({cell.right.name})</option>
                  )}
                </select>
              </div>

              <div className="space-y-1">
                <label htmlFor="quiz-ecell" className="block text-xs font-bold text-slate-800">
                  Hitung E°sel (Volt)
                </label>
                <input
                  id="quiz-ecell"
                  type="text"
                  inputMode="decimal"
                  value={guessECell}
                  onChange={(e) => {
                    setGuessECell(e.target.value);
                    setQuizFeedback(null);
                  }}
                  placeholder="Contoh: 1.10"
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 bg-white text-xs font-semibold min-h-[44px]"
                />
              </div>

              <button
                type="submit"
                className="w-full px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-extrabold min-h-[44px] cursor-pointer"
              >
                Periksa Jawaban
              </button>

              {quizFeedback && (
                <div
                  role="status"
                  className={`p-3 rounded-xl text-xs font-semibold flex items-start gap-2 border ${
                    quizFeedback.ok
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                      : 'bg-rose-50 border-rose-300 text-rose-900'
                  }`}
                >
                  {quizFeedback.ok ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  )}
                  <span>{quizFeedback.message}</span>
                </div>
              )}
            </form>
          ) : (
            <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
              {quizFeedback && (
                <div
                  role="status"
                  className={`p-3 rounded-xl text-xs font-semibold flex items-start gap-2 border ${
                    quizFeedback.ok
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                      : 'bg-rose-50 border-rose-300 text-rose-900'
                  }`}
                >
                  {quizFeedback.ok ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  )}
                  <span>{quizFeedback.message}</span>
                </div>
              )}

              <div className="flex items-center justify-between">
                <h3 className="text-sm font-extrabold text-slate-900">Data &amp; Reaksi Sel</h3>
                <span
                  className="px-2.5 py-1 rounded-lg text-xs font-extrabold bg-sky-100 text-sky-900"
                  style={{ fontVariantNumeric: 'tabular-nums' }}
                >
                  E°sel = {formatVolt(cell.eCell)}
                </span>
              </div>

              {/* Ringkasan Anoda & Katoda */}
              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="p-3 rounded-xl bg-white border border-slate-200 space-y-0.5">
                  <div className="font-bold text-slate-500">Anoda (Oksidasi)</div>
                  <div className="font-extrabold text-slate-900">
                    {cell.isSpontaneous ? `${cell.anode.symbol} (${cell.anode.name})` : '—'}
                  </div>
                  <div className="text-slate-600" style={{ fontVariantNumeric: 'tabular-nums' }}>
                    E° = {formatVolt(cell.anode.standardPotential)}
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-white border border-slate-200 space-y-0.5">
                  <div className="font-bold text-slate-500">Katoda (Reduksi)</div>
                  <div className="font-extrabold text-slate-900">
                    {cell.isSpontaneous ? `${cell.cathode.symbol} (${cell.cathode.name})` : '—'}
                  </div>
                  <div className="text-slate-600" style={{ fontVariantNumeric: 'tabular-nums' }}>
                    E° = {formatVolt(cell.cathode.standardPotential)}
                  </div>
                </div>
              </div>

              {/* Toggle Reaksi Setengah Sel */}
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => setShowHalfReactions((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 hover:text-sky-800 cursor-pointer min-h-[36px]"
                >
                  {showHalfReactions ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>{showHalfReactions ? 'Sembunyikan Reaksi Setengah Sel' : 'Tampilkan Reaksi Setengah Sel'}</span>
                </button>

                {showHalfReactions && (
                  <div className="p-3 rounded-xl bg-white border border-slate-200 space-y-2 text-xs">
                    <div>
                      <span className="font-bold text-slate-600">Anoda:</span>
                      <MathFormula formula={cell.anode.halfReactionOxidation} />
                    </div>
                    <div>
                      <span className="font-bold text-slate-600">Katoda:</span>
                      <MathFormula formula={cell.cathode.halfReactionReduction} />
                    </div>
                  </div>
                )}
              </div>

              {/* Toggle Notasi Sel */}
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => setShowCellNotation((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 hover:text-sky-800 cursor-pointer min-h-[36px]"
                >
                  {showCellNotation ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>{showCellNotation ? 'Sembunyikan Notasi Sel' : 'Tampilkan Notasi Sel'}</span>
                </button>

                {showCellNotation && (
                  <div className="p-3 rounded-xl bg-white border border-slate-200 text-xs">
                    <MathFormula formula={cell.cellNotationLatex} displayMode />
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
