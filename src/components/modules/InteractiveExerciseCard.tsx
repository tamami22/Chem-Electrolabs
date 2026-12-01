import { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  Layers,
  Award,
} from 'lucide-react';
import type { InteractiveExercise } from '../../content/types.ts';
import { saveExerciseScore, getExerciseScore } from '../../lib/storage.ts';

export interface InteractiveExerciseCardProps {
  moduleId: string;
  exercise: InteractiveExercise;
  onComplete?: (score: number, total: number) => void;
}

export default function InteractiveExerciseCard({
  moduleId,
  exercise,
  onComplete,
}: InteractiveExerciseCardProps) {
  const [assignments, setAssignments] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [savedRecord, setSavedRecord] = useState(() => getExerciseScore(exercise.id));

  const totalItems = exercise.items.length;
  const allAssigned = exercise.items.every((item) => Boolean(assignments[item.id]));

  const correctCount = exercise.items.reduce(
    (acc, item) => (assignments[item.id] === item.targetCategory ? acc + 1 : acc),
    0
  );

  const handleAssign = (itemId: string, category: string) => {
    if (isSubmitted) return;
    setAssignments((prev) => ({
      ...prev,
      [itemId]: prev[itemId] === category ? '' : category,
    }));
  };

  const handleCheck = () => {
    if (!allAssigned) return;
    setIsSubmitted(true);
    const saved = saveExerciseScore(moduleId, exercise.id, correctCount, totalItems);
    setSavedRecord(saved);
    if (onComplete) {
      onComplete(correctCount, totalItems);
    }
  };

  const handleReset = () => {
    setAssignments({});
    setIsSubmitted(false);
  };

  return (
    <div className="bg-white border-2 border-teal-200 rounded-3xl p-5 sm:p-7 shadow-xs space-y-5">
      {/* Header Latihan */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-teal-100 text-teal-800">
            <Layers className="w-3.5 h-3.5" />
            <span>Latihan Interaktif (Tap/Klik)</span>
          </div>
          <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
            {exercise.title}
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {exercise.instruction}
          </p>
        </div>

        {savedRecord && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 shrink-0 self-start">
            <Award className="w-4 h-4 text-emerald-600" />
            <span>Skor Terbaik: {savedRecord.percent}%</span>
          </div>
        )}
      </div>

      {/* Daftar Item & Tombol Kategori (100% Tap-friendly, Responsif 360px+) */}
      <div className="space-y-4">
        {exercise.items.map((item, idx) => {
          const selectedCat = assignments[item.id] || '';
          const isCorrect = isSubmitted && selectedCat === item.targetCategory;
          const isWrong = isSubmitted && selectedCat !== item.targetCategory;

          return (
            <div
              key={item.id}
              className={`p-4 rounded-2xl border transition-all space-y-3 ${
                isCorrect
                  ? 'bg-emerald-50/70 border-emerald-300'
                  : isWrong
                  ? 'bg-rose-50/70 border-rose-300'
                  : 'bg-slate-50/70 border-slate-200'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-xs sm:text-sm font-bold text-slate-900">
                  <span className="text-teal-700 mr-1.5">{idx + 1}.</span>
                  {item.prompt}
                </p>

                {isSubmitted && (
                  <span className="shrink-0">
                    {isCorrect ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" aria-label="Benar" />
                    ) : (
                      <XCircle className="w-5 h-5 text-rose-600" aria-label="Kurang tepat" />
                    )}
                  </span>
                )}
              </div>

              {/* Pilihan Kategori Berupa Tombol Tap (Min 44px) */}
              <div
                role="group"
                aria-label={`Pilih kategori untuk ${item.prompt}`}
                className="flex flex-wrap gap-2"
              >
                {exercise.categories.map((cat) => {
                  const isSelected = selectedCat === cat;
                  const isExpected = isSubmitted && cat === item.targetCategory;

                  return (
                    <button
                      key={cat}
                      type="button"
                      disabled={isSubmitted}
                      onClick={() => handleAssign(item.id, cat)}
                      aria-pressed={isSelected}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all min-h-[44px] border text-left ${
                        isSubmitted
                          ? isExpected
                            ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                            : isSelected && !isExpected
                            ? 'bg-rose-600 text-white border-rose-600'
                            : 'bg-white text-slate-400 border-slate-200'
                          : isSelected
                          ? 'bg-teal-600 text-white border-teal-600 shadow-xs cursor-pointer'
                          : 'bg-white hover:bg-teal-50 text-slate-700 border-slate-300 hover:border-teal-400 cursor-pointer'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              {/* Umpan Balik Langsung Per Item */}
              {isSubmitted && (
                <p
                  className={`text-xs font-semibold ${
                    isCorrect ? 'text-emerald-800' : 'text-rose-800'
                  }`}
                >
                  {isCorrect
                    ? 'Tepat! Klasifikasi sesuai konsep elektrokimia.'
                    : `Kurang tepat. Jawaban yang benar: ${item.targetCategory}.`}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {/* Ringkasan Hasil & Tombol Aksi */}
      <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-t border-slate-100">
        {isSubmitted ? (
          <div className="text-xs sm:text-sm font-extrabold text-slate-900">
            Skor Latihan:{' '}
            <span className={correctCount === totalItems ? 'text-emerald-700' : 'text-amber-700'}>
              {correctCount} dari {totalItems} benar ({Math.round((correctCount / totalItems) * 100)}%)
            </span>
          </div>
        ) : (
          <div className="text-xs text-slate-500">
            Pilih pasangan kategori untuk seluruh butir di atas sebelum memeriksa jawaban.
          </div>
        )}

        <div className="flex items-center gap-2.5">
          {isSubmitted ? (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs border border-slate-200 transition-colors min-h-[44px] cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Ulangi Latihan</span>
            </button>
          ) : (
            <button
              type="button"
              disabled={!allAssigned}
              onClick={handleCheck}
              className={`inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl font-extrabold text-xs transition-all min-h-[44px] ${
                allAssigned
                  ? 'bg-teal-600 hover:bg-teal-500 text-white shadow-sm cursor-pointer'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Periksa Jawaban</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
