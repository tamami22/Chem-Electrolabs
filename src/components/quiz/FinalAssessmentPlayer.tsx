import { useState, useMemo } from 'react';
import { modules } from '../../content/index.ts';
import { recordQuizAttempt, generateQuizExportPayload } from '../../lib/storage.ts';
import { useStudentStore } from '../../stores/useStudentStore.ts';
import { prepareShuffledQuestion, isAnswerCorrect } from './quizUtils.ts';
import type { QuizQuestion } from '../../content/types.ts';
import {
  Award,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Printer,
  Download,
  RotateCcw,
  Layers,
  Sparkles,
} from 'lucide-react';

interface FinalAssessmentPlayerProps {
  onBackToList: () => void;
  onFinish?: () => void;
}

const TP_FEEDBACK: Record<string, string> = {
  TP1: 'Pemahaman reaksi redoks (biloks, transfer elektron, dan gejala makroskopik).',
  TP3: 'Analisis prinsip sel volta, arah elektron, notasi sel, dan potensial sel standar.',
  TP4: 'Prediksi produk elektrolisis pada katode dan anode (larutan/lelehan, inert/aktif).',
  TP5: 'Penerapan Hukum Faraday I & II untuk kuantifikasi massa dan volume gas.',
  TP6: 'Analisis mekanisme korosi elektrokimia dan metode pencegahannya.',
};

export default function FinalAssessmentPlayer({
  onBackToList,
  onFinish,
}: FinalAssessmentPlayerProps) {
  const { studentName, className: studentClass, uid } = useStudentStore();

  // Ambil 15 soal pilihan ganda representatif (3 soal per modul: TP1, TP3, TP4, TP5, TP6)
  const mixedQuestions = useMemo(() => {
    const selected: QuizQuestion[] = [];
    for (const mod of modules) {
      const mc = mod.quiz.filter((q) => q.type === 'multiple_choice' && q.options && q.options.length > 0).slice(0, 3);
      selected.push(...mc);
    }
    return selected.map((q) => {
      const rawCorrect =
        typeof q.correctAnswer === 'number'
          ? q.correctAnswer
          : typeof q.correctIndex === 'number'
          ? q.correctIndex
          : 0;
      const shuffled = prepareShuffledQuestion(q.options || [], rawCorrect);
      return {
        ...q,
        shuffledOptions: shuffled.shuffledOptions,
        newCorrectAnswer: shuffled.newCorrectAnswer,
      };
    });
  }, []);

  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [macroText, setMacroText] = useState('');
  const [submicroText, setSubmicroText] = useState('');
  const [symbolicText, setSymbolicText] = useState('');
  const [selfAssessedTp7, setSelfAssessedTp7] = useState<'belum' | 'cukup' | 'baik'>('baik');
  const [currentIdx, setCurrentIdx] = useState(0); // 0..14 = PG, 15 = Tugas TP7
  const [isSubmitted, setIsSubmitted] = useState(false);

  const isEssayStep = currentIdx === mixedQuestions.length;
  const currentQ = !isEssayStep ? mixedQuestions[currentIdx] : null;
  const answeredCount = Object.keys(answers).length;

  const results = useMemo(() => {
    const byTp: Record<string, { correct: number; total: number }> = {};
    let correctPg = 0;

    for (const q of mixedQuestions) {
      const tp = q.tpCode || 'TP';
      if (!byTp[tp]) byTp[tp] = { correct: 0, total: 0 };
      byTp[tp].total += 1;

      const userAns = answers[q.id];
      if (userAns !== undefined && isAnswerCorrect(userAns, q.newCorrectAnswer)) {
        correctPg += 1;
        byTp[tp].correct += 1;
      }
    }

    const tp7Filled =
      macroText.trim().length > 5 &&
      submicroText.trim().length > 5 &&
      symbolicText.trim().length > 5;
    const tp7Score = tp7Filled
      ? selfAssessedTp7 === 'baik'
        ? 3
        : selfAssessedTp7 === 'cukup'
        ? 2
        : 1
      : 0;

    const totalPossible = mixedQuestions.length + 3;
    const totalScorePoints = correctPg + tp7Score;
    const percent = Math.round((totalScorePoints / totalPossible) * 100);

    return {
      byTp,
      correctPg,
      totalPg: mixedQuestions.length,
      tp7Score,
      totalScorePoints,
      totalPossible,
      percent,
    };
  }, [mixedQuestions, answers, macroText, submicroText, symbolicText, selfAssessedTp7]);

  const handleSubmitAll = () => {
    setIsSubmitted(true);
    recordQuizAttempt(
      {
        studentName: studentName || 'Siswa',
        className: studentClass || 'Kelas',
        moduleId: 'asesmen-akhir',
        score: results.totalScorePoints,
        total: results.totalPossible,
        percent: results.percent,
      },
      uid || undefined
    );
    if (onFinish) onFinish();
  };

  const handleDownloadSummary = () => {
    const lines = [
      'RINGKASAN HASIL ASESMEN AKHIR CHEM-ELECTROLABS (TP1-TP7)',
      '========================================================',
      `Nama Siswa   : ${studentName || 'Siswa'}`,
      `Kelas        : ${studentClass || '-'}`,
      `Tanggal      : ${new Date().toLocaleString('id-ID')}`,
      `Skor Total   : ${results.percent}% (${results.totalScorePoints}/${results.totalPossible} poin)`,
      '',
      'RINCIAN PER TUJUAN PEMBELAJARAN (TP):',
      ...Object.entries(results.byTp).map(
        ([tp, val]) => `- ${tp}: ${val.correct}/${val.total} benar (${Math.round((val.correct / val.total) * 100)}%)`
      ),
      `- TP7 (Sintesis 3 Representasi): ${results.tp7Score}/3 poin`,
      '',
      'JAWABAN TUGAS SINTESIS TP7 (SEL DANIELL Zn | Zn2+ || Cu2+ | Cu):',
      `1. Makroskopik   : ${macroText || '(tidak diisi)'}`,
      `2. Submikroskopik: ${submicroText || '(tidak diisi)'}`,
      `3. Simbolik      : ${symbolicText || '(tidak diisi)'}`,
    ];

    const payload = generateQuizExportPayload(
      {
        id: `att-final-${Date.now()}`,
        studentName: studentName || 'Siswa',
        className: studentClass || 'Kelas',
        moduleId: 'asesmen-akhir',
        score: results.totalScorePoints,
        total: results.totalPossible,
        percent: results.percent,
        attemptedAt: new Date().toISOString(),
      },
      'Asesmen Akhir Komprehensif TP1-TP7'
    );

    const content = `${lines.join('\n')}\n\nDATA JSON VERIFIKASI:\n${JSON.stringify(payload, null, 2)}`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = typeof URL.createObjectURL === 'function' ? URL.createObjectURL(blob) : '#';
    const a = document.createElement('a');
    a.href = url;
    a.download = `ringkasan-asesmen-akhir-${(studentName || 'siswa').replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    if (typeof URL.revokeObjectURL === 'function') URL.revokeObjectURL(url);
  };

  if (isSubmitted) {
    return (
      <div className="bg-white border-2 border-indigo-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-indigo-100 text-indigo-800">
              <Award className="w-3.5 h-3.5" />
              <span>Hasil Asesmen Akhir Komprehensif (TP1–TP7)</span>
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Skor Total: {results.percent}% ({results.totalScorePoints}/{results.totalPossible} Poin)
            </h2>
            <p className="text-xs text-slate-600">
              Peserta: <strong>{studentName || 'Siswa'}</strong> ({studentClass || 'Kelas'})
            </p>
          </div>

          <div className="flex flex-wrap gap-2 print:hidden">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs min-h-[44px] cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Cetak Ringkasan</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadSummary}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs min-h-[44px] cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Unduh Ringkasan (.txt)</span>
            </button>
          </div>
        </div>

        {/* Rincian Skor & Umpan Balik per TP */}
        <div className="space-y-3">
          <h3 className="text-sm font-extrabold text-slate-900">
            Rincian Penguasaan &amp; Umpan Balik per Tujuan Pembelajaran (TP)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {Object.entries(results.byTp).map(([tp, stat]) => {
              const pct = Math.round((stat.correct / stat.total) * 100);
              const passedTp = pct >= 66;
              return (
                <div
                  key={tp}
                  className={`p-4 rounded-2xl border space-y-1.5 ${
                    passedTp
                      ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                      : 'bg-amber-50/70 border-amber-200 text-amber-950'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-xs px-2 py-0.5 rounded bg-white border border-slate-200">
                      {tp}
                    </span>
                    <span className="font-extrabold text-xs flex items-center gap-1">
                      {passedTp ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <XCircle className="w-4 h-4 text-amber-600" />
                      )}
                      {stat.correct}/{stat.total} ({pct}%)
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed">
                    {TP_FEEDBACK[tp] || 'Evaluasi penguasaan konsep elektrokimia.'}
                  </p>
                  <p className="text-[11px] font-semibold">
                    {passedTp
                      ? 'Status: Baik — Pertahankan keterkaitan tiga representasi.'
                      : 'Rekomendasi: Tinjau ulang modul terkait sebelum pengayaan.'}
                  </p>
                </div>
              );
            })}

            {/* TP7 Card */}
            <div className="p-4 rounded-2xl border bg-indigo-50/70 border-indigo-200 text-indigo-950 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-xs px-2 py-0.5 rounded bg-white border border-indigo-200">
                  TP7 (Sintesis)
                </span>
                <span className="font-extrabold text-xs">{results.tp7Score}/3 poin</span>
              </div>
              <p className="text-xs leading-relaxed">
                Mengomunikasikan analisis sel elektrokimia melalui level Makroskopik, Submikroskopik, dan Simbolik secara utuh.
              </p>
            </div>
          </div>
        </div>

        {/* Tombol Navigasi Akhir */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100 print:hidden">
          <button
            type="button"
            onClick={() => {
              setAnswers({});
              setMacroText('');
              setSubmicroText('');
              setSymbolicText('');
              setCurrentIdx(0);
              setIsSubmitted(false);
            }}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs min-h-[44px] cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Ulangi Asesmen Akhir</span>
          </button>

          <button
            type="button"
            onClick={onBackToList}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs min-h-[44px] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Daftar Asesmen</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border-2 border-indigo-200 rounded-3xl p-5 sm:p-8 shadow-sm space-y-6">
      {/* Header & Progress */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-indigo-100 text-indigo-800">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Asesmen Akhir Komprehensif • TP1–TP7</span>
          </div>
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
            {isEssayStep
              ? 'Tugas Akhir TP7: Analisis Tiga Representasi Kimia'
              : `Soal ${currentIdx + 1} dari ${mixedQuestions.length} (${currentQ?.tpCode} • ${currentQ?.tripleRepLevel})`}
          </h2>
        </div>

        <button
          type="button"
          onClick={onBackToList}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 py-2 min-h-[44px] cursor-pointer self-start sm:self-auto"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Daftar</span>
        </button>
      </div>

      {/* Konten Soal PG 1..15 */}
      {!isEssayStep && currentQ && (
        <div className="space-y-4">
          <p className="text-sm sm:text-base font-bold text-slate-900 leading-relaxed">
            {currentQ.question}
          </p>
          <div className="space-y-2.5">
            {currentQ.shuffledOptions.map((opt, idx) => {
              const selected = answers[currentQ.id] === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setAnswers((prev) => ({ ...prev, [currentQ.id]: idx }))}
                  className={`w-full text-left p-3.5 rounded-2xl border-2 text-xs sm:text-sm font-medium transition-all flex items-center gap-3 min-h-[44px] cursor-pointer ${
                    selected
                      ? 'bg-indigo-50 border-indigo-500 text-indigo-950 font-bold'
                      : 'bg-white border-slate-200 hover:border-indigo-300 text-slate-800'
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-extrabold shrink-0 ${
                      selected ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Konten Tugas Sintesis TP7 */}
      {isEssayStep && (
        <div className="space-y-4">
          <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-2xl text-xs sm:text-sm text-indigo-950 space-y-1">
            <div className="font-extrabold flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-indigo-600" />
              <span>Studi Kasus Sintesis: Sel Daniell (Elektrode Zn dalam ZnSO₄ &amp; Cu dalam CuSO₄)</span>
            </div>
            <p>
              Tuliskan penjelasan Anda secara lengkap mencakup ketiga level representasi kimia berikut sebelum menyelesaikan asesmen akhir!
            </p>
          </div>

          <div className="space-y-3">
            <div>
              <label htmlFor="tp7-macro" className="block text-xs font-bold text-amber-900 mb-1">
                1. Representasi Makroskopik (Apa yang teramati pada logam, larutan, dan voltmeter?)
              </label>
              <textarea
                id="tp7-macro"
                rows={2}
                value={macroText}
                onChange={(e) => setMacroText(e.target.value)}
                placeholder="Contoh: Lempeng Zn melarut berkurang massanya, endapan merah kecokelatan Cu bertambah, warna biru larutan memudar, voltmeter menunjukkan +1,10 V..."
                className="w-full p-3 rounded-xl border border-slate-300 text-xs text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="tp7-submicro" className="block text-xs font-bold text-sky-900 mb-1">
                2. Representasi Submikroskopik (Bagaimana gerak elektron dan ion jembatan garam?)
              </label>
              <textarea
                id="tp7-submicro"
                rows={2}
                value={submicroText}
                onChange={(e) => setSubmicroText(e.target.value)}
                placeholder="Contoh: Atom Zn melepas 2e⁻ ke kawat luar menuju Cu; ion K⁺ bermigrasi ke gelas katoda dan Cl⁻ ke gelas anoda..."
                className="w-full p-3 rounded-xl border border-slate-300 text-xs text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="tp7-symbolic" className="block text-xs font-bold text-indigo-900 mb-1">
                3. Representasi Simbolik (Tuliskan setengah reaksi, notasi sel, dan hitung E°sel!)
              </label>
              <textarea
                id="tp7-symbolic"
                rows={2}
                value={symbolicText}
                onChange={(e) => setSymbolicText(e.target.value)}
                placeholder="Contoh: Zn -> Zn²⁺ + 2e⁻; Cu²⁺ + 2e⁻ -> Cu; Zn | Zn²⁺ || Cu²⁺ | Cu; E°sel = +0,34 - (-0,76) = +1,10 V..."
                className="w-full p-3 rounded-xl border border-slate-300 text-xs text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-bold text-slate-700">Penilaian Diri Kelengkapan Jawaban TP7:</span>
              <div className="flex gap-2">
                {(['baik', 'cukup', 'belum'] as const).map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setSelfAssessedTp7(level)}
                    className={`px-3 py-1.5 rounded-lg font-bold capitalize cursor-pointer ${
                      selfAssessedTp7 === level
                        ? 'bg-indigo-600 text-white'
                        : 'bg-white border border-slate-300 text-slate-700'
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer Navigasi */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
        <button
          type="button"
          disabled={currentIdx === 0}
          onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 disabled:opacity-40 min-h-[44px] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Sebelumnya</span>
        </button>

        <span className="text-xs font-semibold text-slate-500">
          Terjawab PG: {answeredCount}/{mixedQuestions.length}
        </span>

        {!isEssayStep ? (
          <button
            type="button"
            onClick={() => setCurrentIdx((i) => Math.min(mixedQuestions.length, i + 1))}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-extrabold min-h-[44px] cursor-pointer"
          >
            <span>{currentIdx === mixedQuestions.length - 1 ? 'Lanjut ke Tugas TP7' : 'Berikutnya'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSubmitAll}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold min-h-[44px] cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Selesaikan &amp; Lihat Rincian Skor TP</span>
          </button>
        )}
      </div>
    </div>
  );
}
