import { useState, useMemo } from 'react';
import {
  Calculator,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  AlertCircle,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import MathFormula from '../ui/MathFormula.tsx';

interface FaradayPreset {
  id: string;
  label: string;
  substanceName: string;
  halfReaction: string;
  current: string;
  timeValue: string;
  timeUnit: 's' | 'm' | 'h';
  molarMass: string;
  electrons: string;
  isGas: boolean;
}

const PRESETS: FaradayPreset[] = [
  {
    id: 'ag-deposit',
    label: 'Kasus 1: Endapan Perak (AgNO₃)',
    substanceName: 'Logam Perak (Ag)',
    halfReaction: '\\text{Ag}^+\\text{(aq)} + e^- \\rightarrow \\text{Ag(s)}',
    current: '5',
    timeValue: '1930',
    timeUnit: 's',
    molarMass: '108',
    electrons: '1',
    isGas: false,
  },
  {
    id: 'cu-deposit',
    label: 'Kasus 2: Endapan Tembaga (CuSO₄)',
    substanceName: 'Logam Tembaga (Cu)',
    halfReaction: '\\text{Cu}^{2+}\\text{(aq)} + 2e^- \\rightarrow \\text{Cu(s)}',
    current: '2',
    timeValue: '30',
    timeUnit: 'm',
    molarMass: '63.5',
    electrons: '2',
    isGas: false,
  },
  {
    id: 'cl2-gas',
    label: 'Kasus 3: Gas Klorin (NaCl)',
    substanceName: 'Gas Klorin (Cl₂)',
    halfReaction: '2\\text{Cl}^-\\text{(aq)} \\rightarrow \\text{Cl}_2\\text{(g)} + 2e^-',
    current: '9.65',
    timeValue: '2000',
    timeUnit: 's',
    molarMass: '71',
    electrons: '2',
    isGas: true,
  },
];

const FARADAY_CONSTANT = 96500;

export default function FaradayCalculator() {
  const [selectedPresetId, setSelectedPresetId] = useState<string>('ag-deposit');
  const [currentInput, setCurrentInput] = useState<string>('5');
  const [timeInput, setTimeInput] = useState<string>('1930');
  const [timeUnit, setTimeUnit] = useState<'s' | 'm' | 'h'>('s');
  const [molarMassInput, setMolarMassInput] = useState<string>('108');
  const [electronsInput, setElectronsInput] = useState<string>('1');
  const [isGas, setIsGas] = useState<boolean>(false);

  // State buka/tutup tiap langkah (Langkah 1-4)
  const [openSteps, setOpenSteps] = useState<Record<number, boolean>>({
    1: true,
    2: true,
    3: true,
    4: true,
  });

  const handleSelectPreset = (preset: FaradayPreset) => {
    setSelectedPresetId(preset.id);
    setCurrentInput(preset.current);
    setTimeInput(preset.timeValue);
    setTimeUnit(preset.timeUnit);
    setMolarMassInput(preset.molarMass);
    setElectronsInput(preset.electrons);
    setIsGas(preset.isGas);
  };

  const handleReset = () => {
    handleSelectPreset(PRESETS[0]);
    setOpenSteps({ 1: true, 2: true, 3: true, 4: true });
  };

  const toggleStep = (step: number) => {
    setOpenSteps((prev) => ({ ...prev, [step]: !prev[step] }));
  };

  // Validasi & Kalkulasi Stoikiometri Faraday
  const calculation = useMemo(() => {
    const errors: string[] = [];

    const I = Number(currentInput.replace(',', '.'));
    const rawTime = Number(timeInput.replace(',', '.'));
    const molarMass = Number(molarMassInput.replace(',', '.'));
    const n = Number(electronsInput.replace(',', '.'));

    if (!currentInput.trim() || Number.isNaN(I) || I <= 0) {
      errors.push('Kuat arus (I) harus berupa angka lebih besar dari 0 Ampere.');
    }
    if (!timeInput.trim() || Number.isNaN(rawTime) || rawTime <= 0) {
      errors.push('Waktu elektrolisis (t) harus berupa angka lebih besar dari 0.');
    }
    if (!molarMassInput.trim() || Number.isNaN(molarMass) || molarMass <= 0) {
      errors.push('Massa molar (Ar/Mr) harus berupa angka lebih besar dari 0 g/mol.');
    }
    if (!electronsInput.trim() || Number.isNaN(n) || n < 1 || !Number.isInteger(n)) {
      errors.push('Jumlah elektron valensi (n) harus berupa bilangan bulat minimal 1.');
    }

    if (errors.length > 0) {
      return { valid: false as const, errors };
    }

    const timeMultiplier = timeUnit === 'h' ? 3600 : timeUnit === 'm' ? 60 : 1;
    const tSeconds = rawTime * timeMultiplier;
    const chargeQ = I * tSeconds;
    const molElectrons = chargeQ / FARADAY_CONSTANT;
    const molSubstance = molElectrons / n;
    const massGrams = molSubstance * molarMass;
    const equivalentMass = molarMass / n;
    const volumeStpLiters = molSubstance * 22.4;
    const volumeRtpLiters = molSubstance * 24.5;

    return {
      valid: true as const,
      I,
      rawTime,
      tSeconds,
      molarMass,
      n,
      chargeQ,
      molElectrons,
      molSubstance,
      massGrams,
      equivalentMass,
      volumeStpLiters,
      volumeRtpLiters,
    };
  }, [currentInput, timeInput, timeUnit, molarMassInput, electronsInput]);

  const activePreset = PRESETS.find((p) => p.id === selectedPresetId);

  const fmt = (val: number, decimals = 4) => {
    if (val >= 100) return val.toLocaleString('id-ID', { maximumFractionDigits: 2 });
    return val.toLocaleString('id-ID', { maximumFractionDigits: decimals });
  };

  return (
    <section
      aria-label="Kalkulator Hukum Faraday Bertahap"
      className="bg-white border-2 border-indigo-200 rounded-3xl p-5 sm:p-7 shadow-xs space-y-6"
    >
      {/* Header Kalkulator */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-indigo-100 text-indigo-800">
            <Calculator className="w-3.5 h-3.5" />
            <span>Simulasi Kuantitatif &bull; TP5</span>
          </div>
          <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
            Kalkulator Hukum Faraday Bertahap
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Hitung massa endapan logam dan volume gas elektrolisis langkah demi langkah dari kuat arus, waktu, massa molar, dan valensi elektron.
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs border border-slate-200 transition-colors min-h-[44px] self-start sm:self-auto cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Nilai</span>
        </button>
      </div>

      {/* Pilihan Studi Kasus Preset */}
      <div className="space-y-2">
        <span className="text-xs font-extrabold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
          <span>Pilih Studi Kasus Siap Uji (atau Masukkan Angka Kustom):</span>
        </span>
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((preset) => {
            const isActive = selectedPresetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleSelectPreset(preset)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all min-h-[44px] cursor-pointer border ${
                  isActive
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                    : 'bg-slate-50 hover:bg-indigo-50 text-slate-700 border-slate-200 hover:border-indigo-300'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
        {activePreset && (
          <div className="p-3 bg-indigo-50/70 border border-indigo-200/80 rounded-xl flex flex-wrap items-center justify-between gap-2 text-xs text-indigo-950">
            <span>
              <strong>Spesi Produk:</strong> {activePreset.substanceName}
            </span>
            <span className="font-mono bg-white px-2.5 py-1 rounded-lg border border-indigo-200">
              <MathFormula formula={activePreset.halfReaction} />
            </span>
          </div>
        )}
      </div>

      {/* Grid 2 Kolom: Form Input (Kiri) + Hasil & Langkah (Kanan) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Panel Input */}
        <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4">
          <h4 className="text-sm font-extrabold text-slate-900 border-b border-slate-200 pb-2">
            Parameter Elektrolisis
          </h4>

          {/* Input Kuat Arus */}
          <div className="space-y-1">
            <label htmlFor="faraday-current" className="block text-xs font-bold text-slate-700">
              Kuat Arus Listrik (I) — Ampere (A)
            </label>
            <input
              id="faraday-current"
              type="number"
              step="any"
              value={currentInput}
              onChange={(e) => {
                setCurrentInput(e.target.value);
                setSelectedPresetId('');
              }}
              placeholder="Misal: 5"
              className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 min-h-[44px]"
            />
          </div>

          {/* Input Waktu & Satuan */}
          <div className="space-y-1">
            <label htmlFor="faraday-time" className="block text-xs font-bold text-slate-700">
              Lama Waktu Elektrolisis (t)
            </label>
            <div className="flex gap-2">
              <input
                id="faraday-time"
                type="number"
                step="any"
                value={timeInput}
                onChange={(e) => {
                  setTimeInput(e.target.value);
                  setSelectedPresetId('');
                }}
                placeholder="Misal: 1930"
                className="flex-1 px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 min-h-[44px]"
              />
              <select
                aria-label="Satuan waktu"
                value={timeUnit}
                onChange={(e) => {
                  setTimeUnit(e.target.value as 's' | 'm' | 'h');
                  setSelectedPresetId('');
                }}
                className="px-3 py-2.5 bg-white border border-slate-300 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 min-h-[44px]"
              >
                <option value="s">Detik (s)</option>
                <option value="m">Menit</option>
                <option value="h">Jam</option>
              </select>
            </div>
          </div>

          {/* Input Massa Molar */}
          <div className="space-y-1">
            <label htmlFor="faraday-molar-mass" className="block text-xs font-bold text-slate-700">
              Massa Molar Zat (Ar atau Mr) — g/mol
            </label>
            <input
              id="faraday-molar-mass"
              type="number"
              step="any"
              value={molarMassInput}
              onChange={(e) => {
                setMolarMassInput(e.target.value);
                setSelectedPresetId('');
              }}
              placeholder="Misal: 108 untuk Ag, 63.5 untuk Cu"
              className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 min-h-[44px]"
            />
          </div>

          {/* Input Jumlah Elektron (n) */}
          <div className="space-y-1">
            <label htmlFor="faraday-electrons" className="block text-xs font-bold text-slate-700">
              Jumlah Elektron Ditransfer per Mol Zat (n)
            </label>
            <input
              id="faraday-electrons"
              type="number"
              step="1"
              min="1"
              value={electronsInput}
              onChange={(e) => {
                setElectronsInput(e.target.value);
                setSelectedPresetId('');
              }}
              placeholder="Misal: 1 (Ag⁺), 2 (Cu²⁺ / Cl₂), 3 (Al³⁺)"
              className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 min-h-[44px]"
            />
          </div>

          {/* Pilihan Wujud Zat */}
          <label className="flex items-center gap-2.5 pt-1 cursor-pointer select-none min-h-[44px]">
            <input
              type="checkbox"
              checked={isGas}
              onChange={(e) => setIsGas(e.target.checked)}
              className="w-4 h-4 accent-indigo-600 rounded"
            />
            <span className="text-xs font-semibold text-slate-700">
              Produk berwujud gas (tampilkan hitung volume STP &amp; RTP)
            </span>
          </label>
        </div>

        {/* Panel Hasil & Langkah Perhitungan */}
        <div className="lg:col-span-7 space-y-4">
          {!calculation.valid ? (
            <div
              role="alert"
              className="p-4 bg-rose-50 border-2 border-rose-200 rounded-2xl space-y-2 text-rose-900"
            >
              <div className="flex items-center gap-2 font-extrabold text-sm text-rose-950">
                <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
                <span>Input Parameter Tidak Valid</span>
              </div>
              <ul className="list-disc list-inside text-xs space-y-1">
                {calculation.errors.map((err, i) => (
                  <li key={i}>{err}</li>
                ))}
              </ul>
            </div>
          ) : (
            <>
              {/* Kartu Ringkasan Hasil Akhir */}
              <div className="p-4 sm:p-5 bg-gradient-to-br from-indigo-900 to-slate-900 text-white rounded-2xl border border-indigo-700/60 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-indigo-200 uppercase tracking-wider flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Hasil Akhir Perhitungan</span>
                  </span>
                  <span className="text-[11px] font-mono text-indigo-200">
                    e = Ar/n = {fmt(calculation.equivalentMass, 2)}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3 bg-white/10 rounded-xl border border-white/15">
                    <span className="text-[11px] text-indigo-200 block">Massa Zat Terbentuk (m)</span>
                    <span className="text-2xl font-extrabold text-white font-mono">
                      {fmt(calculation.massGrams)} gram
                    </span>
                  </div>

                  {isGas ? (
                    <div className="p-3 bg-white/10 rounded-xl border border-white/15">
                      <span className="text-[11px] text-indigo-200 block">Volume Gas (STP 0 °C, 1 atm)</span>
                      <span className="text-2xl font-extrabold text-emerald-300 font-mono">
                        {fmt(calculation.volumeStpLiters)} Liter
                      </span>
                      <span className="text-[10px] text-indigo-200 block mt-0.5">
                        RTP (25 °C, 1 atm): {fmt(calculation.volumeRtpLiters)} L
                      </span>
                    </div>
                  ) : (
                    <div className="p-3 bg-white/10 rounded-xl border border-white/15">
                      <span className="text-[11px] text-indigo-200 block">Jumlah Mol Zat &amp; Elektron</span>
                      <span className="text-xl font-extrabold text-amber-300 font-mono">
                        {fmt(calculation.molSubstance)} mol zat
                      </span>
                      <span className="text-[10px] text-indigo-200 block mt-0.5">
                        Dari {fmt(calculation.molElectrons)} mol e⁻ ({fmt(calculation.chargeQ, 0)} C)
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* 4 Langkah Bertahap Dapat Dibuka/Tutup */}
              <div className="space-y-2.5">
                <div className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">
                  Rincian 4 Langkah Stoikiometri (Klik untuk Buka/Tutup)
                </div>

                {/* Langkah 1 */}
                <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white">
                  <button
                    type="button"
                    onClick={() => toggleStep(1)}
                    aria-expanded={openSteps[1]}
                    className="w-full flex items-center justify-between p-3.5 text-left text-xs sm:text-sm font-bold text-slate-900 bg-slate-50 hover:bg-slate-100 transition-colors min-h-[44px] cursor-pointer"
                  >
                    <span>
                      Langkah 1: Hitung Muatan Listrik (Q = I &times; t) ={' '}
                      <strong className="text-indigo-700">{fmt(calculation.chargeQ, 2)} C</strong>
                    </span>
                    {openSteps[1] ? <ChevronUp className="w-4 h-4 shrink-0" /> : <ChevronDown className="w-4 h-4 shrink-0" />}
                  </button>
                  {openSteps[1] && (
                    <div className="p-3.5 border-t border-slate-100 text-xs text-slate-700 space-y-1.5">
                      <p>
                        Konversi waktu ke sekon:{' '}
                        <span className="font-mono font-bold">
                          t = {calculation.rawTime} {timeUnit === 'h' ? 'jam × 3.600' : timeUnit === 'm' ? 'menit × 60' : 's'} = {calculation.tSeconds} sekon
                        </span>
                      </p>
                      <div className="p-2 bg-slate-50 rounded-lg font-mono text-indigo-900">
                        <MathFormula
                          formula={`Q = I \\times t = ${calculation.I} \\times ${calculation.tSeconds} = ${fmt(calculation.chargeQ, 2)}\\text{ Coulomb}`}
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Langkah 2 */}
                <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white">
                  <button
                    type="button"
                    onClick={() => toggleStep(2)}
                    aria-expanded={openSteps[2]}
                    className="w-full flex items-center justify-between p-3.5 text-left text-xs sm:text-sm font-bold text-slate-900 bg-slate-50 hover:bg-slate-100 transition-colors min-h-[44px] cursor-pointer"
                  >
                    <span>
                      Langkah 2: Hitung Mol Elektron (n(e⁻) = Q / 96.500) ={' '}
                      <strong className="text-indigo-700">{fmt(calculation.molElectrons)} mol e⁻</strong>
                    </span>
                    {openSteps[2] ? <ChevronUp className="w-4 h-4 shrink-0" /> : <ChevronDown className="w-4 h-4 shrink-0" />}
                  </button>
                  {openSteps[2] && (
                    <div className="p-3.5 border-t border-slate-100 text-xs text-slate-700 space-y-1.5">
                      <p>Setiap 1 mol partikel elektron membawa muatan sebesar 1 Faraday = 96.500 Coulomb.</p>
                      <div className="p-2 bg-slate-50 rounded-lg font-mono text-indigo-900">
                        <MathFormula
                          formula={`n(e^-) = \\frac{${fmt(calculation.chargeQ, 2)}}{96.500} = ${fmt(calculation.molElectrons)}\\text{ mol }e^-`}
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Langkah 3 */}
                <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white">
                  <button
                    type="button"
                    onClick={() => toggleStep(3)}
                    aria-expanded={openSteps[3]}
                    className="w-full flex items-center justify-between p-3.5 text-left text-xs sm:text-sm font-bold text-slate-900 bg-slate-50 hover:bg-slate-100 transition-colors min-h-[44px] cursor-pointer"
                  >
                    <span>
                      Langkah 3: Hitung Mol Zat Terbentuk (n = mol e⁻ / {calculation.n}) ={' '}
                      <strong className="text-indigo-700">{fmt(calculation.molSubstance)} mol</strong>
                    </span>
                    {openSteps[3] ? <ChevronUp className="w-4 h-4 shrink-0" /> : <ChevronDown className="w-4 h-4 shrink-0" />}
                  </button>
                  {openSteps[3] && (
                    <div className="p-3.5 border-t border-slate-100 text-xs text-slate-700 space-y-1.5">
                      <p>Gunakan perbandingan koefisien elektron ({calculation.n} mol e⁻ per 1 mol zat):</p>
                      <div className="p-2 bg-slate-50 rounded-lg font-mono text-indigo-900">
                        <MathFormula
                          formula={`\\text{mol zat} = \\frac{${fmt(calculation.molElectrons)}}{${calculation.n}} = ${fmt(calculation.molSubstance)}\\text{ mol}`}
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Langkah 4 */}
                <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white">
                  <button
                    type="button"
                    onClick={() => toggleStep(4)}
                    aria-expanded={openSteps[4]}
                    className="w-full flex items-center justify-between p-3.5 text-left text-xs sm:text-sm font-bold text-slate-900 bg-slate-50 hover:bg-slate-100 transition-colors min-h-[44px] cursor-pointer"
                  >
                    <span>
                      Langkah 4: Hitung Massa{isGas ? ' & Volume Gas' : ' Endapan'} ={' '}
                      <strong className="text-emerald-700">
                        {fmt(calculation.massGrams)} gram{isGas ? ` (${fmt(calculation.volumeStpLiters)} L STP)` : ''}
                      </strong>
                    </span>
                    {openSteps[4] ? <ChevronUp className="w-4 h-4 shrink-0" /> : <ChevronDown className="w-4 h-4 shrink-0" />}
                  </button>
                  {openSteps[4] && (
                    <div className="p-3.5 border-t border-slate-100 text-xs text-slate-700 space-y-2">
                      <div className="p-2 bg-slate-50 rounded-lg font-mono text-emerald-900">
                        <MathFormula
                          formula={`m = \\text{mol} \\times A_r = ${fmt(calculation.molSubstance)} \\times ${calculation.molarMass} = ${fmt(calculation.massGrams)}\\text{ gram}`}
                        />
                      </div>
                      {isGas && (
                        <div className="p-2 bg-emerald-50 rounded-lg font-mono text-emerald-900 space-y-1">
                          <div>
                            <MathFormula
                              formula={`V_{\\text{STP}} = ${fmt(calculation.molSubstance)} \\times 22{,}4 = ${fmt(calculation.volumeStpLiters)}\\text{ L}`}
                            />
                          </div>
                          <div>
                            <MathFormula
                              formula={`V_{\\text{RTP}} = ${fmt(calculation.molSubstance)} \\times 24{,}5 = ${fmt(calculation.volumeRtpLiters)}\\text{ L}`}
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
