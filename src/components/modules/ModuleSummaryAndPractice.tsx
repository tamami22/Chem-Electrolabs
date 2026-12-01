import { useState } from 'react';
import type { PracticeProblem } from '../../content/types.ts';
import FormattedText from '../ui/FormattedText.tsx';
import { BookCheck, PenTool, Eye, EyeOff, CheckCircle2 } from 'lucide-react';

interface ModuleSummaryAndPracticeProps {
  moduleNumber: number;
  summaryPoints?: string[];
  practiceProblems?: PracticeProblem[];
}

/**
 * Renders the end-of-module summary points and practice problems with toggleable answer keys.
 */
export default function ModuleSummaryAndPractice({
  moduleNumber,
  summaryPoints,
  practiceProblems,
}: ModuleSummaryAndPracticeProps) {
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  const hasSummary = Boolean(summaryPoints && summaryPoints.length > 0);
  const hasPractice = Boolean(practiceProblems && practiceProblems.length > 0);

  if (!hasSummary && !hasPractice) return null;

  const toggleAnswer = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6 pt-2">
      {hasSummary && (
        <section className="bg-sky-50/70 border-2 border-sky-200 rounded-3xl p-5 sm:p-7 space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-sky-600 text-white flex items-center justify-center shrink-0">
              <BookCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                Rangkuman Modul {moduleNumber}
              </h3>
              <p className="text-xs text-slate-600">
                Poin-poin inti yang perlu dikuasai sebelum mengerjakan latihan
              </p>
            </div>
          </div>

          <ul className="space-y-2.5">
            {summaryPoints!.map((point, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-sky-100 text-xs sm:text-sm text-slate-800 leading-relaxed"
              >
                <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                <FormattedText text={point} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {hasPractice && (
        <section className="bg-white border-2 border-slate-200 rounded-3xl p-5 sm:p-7 space-y-5 shadow-xs">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
              <PenTool className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                Latihan &amp; Kunci Jawaban
              </h3>
              <p className="text-xs text-slate-600">
                Coba kerjakan soal berikut terlebih dahulu, lalu buka kunci jawaban untuk memeriksa langkahmu.
              </p>
            </div>
          </div>

          <ol className="space-y-4">
            {practiceProblems!.map((problem, idx) => {
              const isRevealed = Boolean(revealedIds[problem.id]);
              return (
                <li
                  key={problem.id}
                  className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3"
                >
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-900 font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <div className="text-xs sm:text-sm font-semibold text-slate-900 leading-relaxed">
                      <FormattedText text={problem.question} />
                    </div>
                  </div>

                  <div className="pl-9 space-y-2.5">
                    <button
                      type="button"
                      onClick={() => toggleAnswer(problem.id)}
                      aria-expanded={isRevealed}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-white hover:bg-emerald-50 text-emerald-800 border border-emerald-300 transition-colors cursor-pointer min-h-[44px]"
                    >
                      {isRevealed ? (
                        <>
                          <EyeOff className="w-3.5 h-3.5" />
                          <span>Sembunyikan Kunci Jawaban</span>
                        </>
                      ) : (
                        <>
                          <Eye className="w-3.5 h-3.5" />
                          <span>Lihat Kunci Jawaban</span>
                        </>
                      )}
                    </button>

                    {isRevealed && (
                      <div className="p-3.5 rounded-xl bg-emerald-50/90 border border-emerald-200 text-xs sm:text-sm text-emerald-950 leading-relaxed">
                        <span className="font-extrabold text-emerald-800 block mb-1">
                          Kunci Jawaban:
                        </span>
                        <FormattedText text={problem.answer} />
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      )}
    </div>
  );
}
