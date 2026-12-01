import { useState, useEffect, useRef } from 'react';
import { modules } from '../../content/index.ts';
import VoltaCellSimulator from '../simulations/VoltaCellSimulator.tsx';
import ElectrolysisSimulator from '../modules/ElectrolysisSimulator.tsx';
import FaradayCalculator from '../modules/FaradayCalculator.tsx';
import {
  ArrowLeft,
  ArrowRight,
  Maximize2,
  Minimize2,
  Eye,
  EyeOff,
  Presentation,
  Zap,
  Calculator,
  BookOpen,
} from 'lucide-react';

type SimEmbed = 'none' | 'volta' | 'electrolysis' | 'faraday';

export default function TeacherPresentationMode() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [activeSim, setActiveSim] = useState<SimEmbed>('none');
  const [showGuideAndAnswers, setShowGuideAndAnswers] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const currentMod = modules[slideIndex] || modules[0];
  const firstStep = currentMod.steps[0];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLSelectElement) {
        return;
      }
      if (e.key === 'ArrowRight') {
        setSlideIndex((i) => Math.min(modules.length - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        setSlideIndex((i) => Math.max(0, i - 1));
      } else if (e.key === 'Escape' && isFullscreen) {
        if (document.fullscreenElement && typeof document.exitFullscreen === 'function') {
          void document.exitFullscreen();
        }
        setIsFullscreen(false);
      }
    };

    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('fullscreenchange', handleFsChange);
    };
  }, [isFullscreen]);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && containerRef.current?.requestFullscreen) {
        await containerRef.current.requestFullscreen();
        setIsFullscreen(true);
      } else if (document.fullscreenElement && document.exitFullscreen) {
        await document.exitFullscreen();
        setIsFullscreen(false);
      } else {
        setIsFullscreen((prev) => !prev);
      }
    } catch {
      setIsFullscreen((prev) => !prev);
    }
  };

  return (
    <div
      ref={containerRef}
      className={`bg-slate-950 text-white rounded-3xl p-5 sm:p-8 border border-slate-800 space-y-6 ${
        isFullscreen ? 'fixed inset-0 z-50 rounded-none overflow-y-auto' : ''
      }`}
    >
      {/* Toolbar Atas Mode Presentasi */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-purple-600 text-white">
            <Presentation className="w-3.5 h-3.5" />
            <span>Mode Presentasi Proyektor</span>
          </span>
          <span className="text-xs text-slate-400 hidden sm:inline">
            Gunakan panah &larr; / &rarr; untuk pindah slide &bull; Esc keluar layar penuh
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowGuideAndAnswers((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-100 min-h-[44px] cursor-pointer"
          >
            {showGuideAndAnswers ? <EyeOff className="w-4 h-4 text-amber-400" /> : <Eye className="w-4 h-4 text-emerald-400" />}
            <span>{showGuideAndAnswers ? 'Sembunyikan Kunci' : 'Tampilkan Kunci & Panduan'}</span>
          </button>

          <button
            type="button"
            onClick={() => void toggleFullscreen()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-xs font-bold text-white min-h-[44px] cursor-pointer"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            <span>{isFullscreen ? 'Keluar Layar Penuh (Esc)' : 'Layar Penuh'}</span>
          </button>
        </div>
      </div>

      {/* Selector Akses Cepat Simulasi Kelas */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-bold text-slate-400 mr-1">Peraga Simulasi Cepat:</span>
        <button
          type="button"
          onClick={() => setActiveSim('none')}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold min-h-[44px] cursor-pointer ${
            activeSim === 'none' ? 'bg-purple-600 text-white' : 'bg-slate-900 text-slate-300 border border-slate-700 hover:bg-slate-800'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>Slide Materi Triple Rep</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveSim('volta')}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold min-h-[44px] cursor-pointer ${
            activeSim === 'volta' ? 'bg-sky-600 text-white' : 'bg-slate-900 text-slate-300 border border-slate-700 hover:bg-slate-800'
          }`}
        >
          <Zap className="w-3.5 h-3.5 text-amber-400" />
          <span>Simulasi Sel Volta</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveSim('electrolysis')}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold min-h-[44px] cursor-pointer ${
            activeSim === 'electrolysis' ? 'bg-amber-600 text-white' : 'bg-slate-900 text-slate-300 border border-slate-700 hover:bg-slate-800'
          }`}
        >
          <Zap className="w-3.5 h-3.5 text-sky-300" />
          <span>Simulasi Elektrolisis</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveSim('faraday')}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold min-h-[44px] cursor-pointer ${
            activeSim === 'faraday' ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-slate-300 border border-slate-700 hover:bg-slate-800'
          }`}
        >
          <Calculator className="w-3.5 h-3.5 text-emerald-300" />
          <span>Kalkulator Hukum Faraday</span>
        </button>
      </div>

      {/* Konten Simulasi Aktif atau Slide Besar (>= 28px) */}
      {activeSim !== 'none' ? (
        <div className="bg-white text-slate-900 rounded-2xl p-3 sm:p-5">
          {activeSim === 'volta' && <VoltaCellSimulator />}
          {activeSim === 'electrolysis' && <ElectrolysisSimulator />}
          {activeSim === 'faraday' && <FaradayCalculator />}
        </div>
      ) : (
        <div className="space-y-6 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="px-3 py-1 rounded-lg bg-sky-500/20 text-sky-300 border border-sky-400/30 text-sm font-extrabold">
              Slide {slideIndex + 1} / {modules.length} &bull; Modul {currentMod.moduleNumber} ({currentMod.tpCodes.join(', ')})
            </span>
          </div>

          {/* Judul Slide Proyektor (>= 28px) */}
          <h2 className="text-[28px] sm:text-4xl font-extrabold tracking-tight text-white leading-snug">
            {currentMod.title}
          </h2>
          <p className="text-lg sm:text-xl text-slate-200 leading-relaxed">
            {firstStep?.summary || currentMod.subtitle}
          </p>

          {/* Ringkasan Triple Representation Proyektor */}
          {firstStep && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 pt-2">
              <div className="p-5 rounded-2xl bg-amber-950/50 border border-amber-500/40 space-y-2">
                <div className="text-sm font-extrabold text-amber-300 uppercase tracking-wider">
                  1. Makroskopik
                </div>
                <p className="text-base sm:text-lg text-amber-50 leading-relaxed">
                  {firstStep.tripleRep.macroscopic.description}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-sky-950/50 border border-sky-500/40 space-y-2">
                <div className="text-sm font-extrabold text-sky-300 uppercase tracking-wider">
                  2. Submikroskopik
                </div>
                <p className="text-base sm:text-lg text-sky-50 leading-relaxed">
                  {firstStep.tripleRep.submicroscopic.description}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-indigo-950/50 border border-indigo-500/40 space-y-2">
                <div className="text-sm font-extrabold text-indigo-300 uppercase tracking-wider">
                  3. Simbolik
                </div>
                <div className="space-y-1.5 font-mono text-sm sm:text-base text-indigo-100">
                  {firstStep.tripleRep.symbolic.reactions.slice(0, 3).map((r, i) => (
                    <div key={i} className="bg-slate-950/60 px-3 py-1.5 rounded-lg">
                      {r}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Panduan Demonstrasi & Kunci QuickCheck */}
          {showGuideAndAnswers && firstStep?.quickCheck && (
            <div className="p-5 rounded-2xl bg-emerald-950/50 border border-emerald-500/40 space-y-2 text-sm sm:text-base">
              <div className="font-extrabold text-emerald-300">
                Panduan Diskusi &amp; Kunci Cek Pemahaman Kelas:
              </div>
              <p className="text-white font-semibold">{firstStep.quickCheck.question}</p>
              <p className="text-emerald-200">
                <strong>Jawaban Tepat:</strong> {firstStep.quickCheck.options[firstStep.quickCheck.correctAnswer]}
              </p>
              <p className="text-slate-300 text-xs sm:text-sm">
                <strong>Pembahasan Guru:</strong> {firstStep.quickCheck.explanation}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Navigasi Panah Slide Bawah */}
      <div className="flex items-center justify-between gap-3 pt-2">
        <button
          type="button"
          disabled={slideIndex === 0}
          onClick={() => setSlideIndex((i) => Math.max(0, i - 1))}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-xs sm:text-sm font-bold text-white min-h-[44px] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Slide Sebelumnya</span>
        </button>

        <div className="flex gap-1.5">
          {modules.map((m, idx) => (
            <button
              key={m.id}
              type="button"
              aria-label={`Pilih Slide Modul ${m.moduleNumber}`}
              onClick={() => {
                setSlideIndex(idx);
                setActiveSim('none');
              }}
              className={`w-9 h-9 rounded-lg text-xs font-extrabold cursor-pointer ${
                idx === slideIndex && activeSim === 'none'
                  ? 'bg-purple-600 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {m.moduleNumber}
            </button>
          ))}
        </div>

        <button
          type="button"
          disabled={slideIndex === modules.length - 1}
          onClick={() => setSlideIndex((i) => Math.min(modules.length - 1, i + 1))}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-40 text-xs sm:text-sm font-bold text-white min-h-[44px] cursor-pointer"
        >
          <span>Slide Berikutnya</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
