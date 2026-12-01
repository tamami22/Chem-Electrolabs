import { useState } from 'react';
import { Link } from 'react-router-dom';
import { modules } from '../content/index.ts';
import InteractiveExerciseCard from '../components/modules/InteractiveExerciseCard.tsx';
import { BookOpen, ArrowRight, Award, Layers, Filter } from 'lucide-react';

export default function PracticePage() {
  const [selectedModuleId, setSelectedModuleId] = useState<string>('all');

  const filteredModules =
    selectedModuleId === 'all'
      ? modules
      : modules.filter((m) => m.id === selectedModuleId);

  return (
    <div className="space-y-8 py-4">
      {/* Header Halaman Latihan */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Latihan Interaktif Berbasis TP1–TP6</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          Latihan Soal &amp; Klasifikasi Interaktif
        </h1>
        <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">
          Uji pemahaman konsep elektrokimia langsung di halaman ini melalui aktivitas klasifikasi, melabeli komponen sel, dan pengurutan langkah dengan umpan balik instan.
        </p>
      </div>

      {/* Filter Per Modul / TP */}
      <div className="flex flex-wrap items-center gap-2 p-2 bg-slate-100 rounded-2xl border border-slate-200">
        <div className="flex items-center gap-1.5 px-2 text-xs font-bold text-slate-500">
          <Filter className="w-3.5 h-3.5" />
          <span>Filter:</span>
        </div>
        <button
          type="button"
          onClick={() => setSelectedModuleId('all')}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all min-h-[44px] cursor-pointer ${
            selectedModuleId === 'all'
              ? 'bg-emerald-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-white hover:text-slate-900'
          }`}
        >
          Semua Modul ({modules.length})
        </button>
        {modules.map((mod) => (
          <button
            key={mod.id}
            type="button"
            onClick={() => setSelectedModuleId(mod.id)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all min-h-[44px] cursor-pointer ${
              selectedModuleId === mod.id
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 hover:bg-white hover:text-slate-900'
            }`}
          >
            Modul {mod.moduleNumber} ({mod.tpCodes.join(', ')})
          </button>
        ))}
      </div>

      {/* Daftar Latihan Interaktif Langsung Playable per Modul */}
      <div className="space-y-8">
        {filteredModules.map((mod) => (
          <section key={mod.id} className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-200">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-1 rounded-lg text-xs font-extrabold bg-emerald-100 text-emerald-800">
                  Modul {mod.moduleNumber}
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-bold bg-indigo-50 text-indigo-700">
                  <Layers className="w-3 h-3" />
                  {mod.tpCodes.join(', ')}
                </span>
                <h2 className="text-base sm:text-lg font-bold text-slate-900">{mod.title}</h2>
              </div>

              <div className="flex items-center gap-3 text-xs">
                <Link
                  to={`/modul/${mod.slug}`}
                  className="inline-flex items-center gap-1 font-bold text-sky-700 hover:text-sky-800 py-1 min-h-[44px]"
                >
                  <span>Pelajari Materi</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to={`/asesmen?modul=${mod.id}`}
                  className="inline-flex items-center gap-1 font-bold text-emerald-700 hover:text-emerald-800 py-1 min-h-[44px]"
                >
                  <span>Kuis ({mod.quiz.length} Soal)</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {mod.exercises.map((ex) => (
              <InteractiveExerciseCard
                key={ex.id}
                moduleId={mod.id}
                exercise={ex}
              />
            ))}
          </section>
        ))}
      </div>

      {/* CTA ke Asesmen */}
      <div className="p-6 bg-gradient-to-r from-emerald-600 to-teal-700 text-white rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1 text-center sm:text-left">
          <h2 className="text-base font-bold text-white">Siap Menguji Penguasaan Menyeluruh?</h2>
          <p className="text-xs text-emerald-100">Ikuti Kuis Diagnostik dan Asesmen Akhir Berbasis TP1–TP7 dengan umpan balik terperinci.</p>
        </div>
        <Link
          to="/asesmen"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-emerald-800 font-bold text-xs rounded-xl hover:bg-emerald-50 transition-colors shrink-0 shadow-sm min-h-[44px]"
        >
          <Award className="w-4 h-4" />
          <span>Ke Halaman Asesmen</span>
        </Link>
      </div>
    </div>
  );
}
