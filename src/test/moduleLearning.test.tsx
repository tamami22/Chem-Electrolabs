import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import ModulePage from '../pages/ModulePage.tsx';
import { useStudentStore } from '../stores/useStudentStore.ts';
import { resetProgress } from '../lib/storage.ts';

describe('Module Learning & Triple Representation Page Tests', () => {
  beforeEach(() => {
    resetProgress();
    useStudentStore.getState().reset();
    useStudentStore.getState().setProfile('Siswa Uji', 'XII-1');
    useStudentStore.getState().enterSession();
  });

  const renderModule = (slug: string) => {
    return render(
      <MemoryRouter initialEntries={[`/modul/${slug}`]}>
        <Routes>
          <Route path="/modul/:slug" element={<ModulePage />} />
        </Routes>
      </MemoryRouter>
    );
  };

  it('renders Module 1 header, 4 learning objectives, and initial step 1.1 with progress bar', () => {
    renderModule('1-redoks');

    // 1. Header modul & TP
    expect(
      screen.getByRole('heading', { level: 1, name: /Konsep Reaksi Redoks dalam Elektrokimia/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/TP1/i)).toBeInTheDocument();
    expect(screen.getByText(/35 Menit/i)).toBeInTheDocument();

    // 2. Tujuan pembelajaran khusus sesuai modul revisi
    expect(
      screen.getByText(/Mengaitkan gejala yang terlihat dengan perpindahan elektron/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Menentukan bilangan oksidasi serta mengenali oksidator dan reduktor/i)
    ).toBeInTheDocument();

    // 3. Progres Langkah (Step 1 dari 5 = 20%)
    expect(screen.getByText(/Langkah Pembelajaran 1 dari 5:/i)).toBeInTheDocument();
    expect(screen.getByText(/Progres: 20%/i)).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: /1\.1 Apa yang Berubah pada Apel dan Paku\?/i })
    ).toBeInTheDocument();

    // 4. Pertanyaan pemantik & Konsep kunci
    expect(screen.getByText(/Pertanyaan pemantik:/i)).toBeInTheDocument();
    expect(screen.getByText(/Konsep kunci/i)).toBeInTheDocument();
  });

  it('provides accessible triple representation tabs and visuals (Makroskopik, Submikroskopik, Simbolik) per step', () => {
    renderModule('1-redoks');

    // Tablist tiga level
    const tablist = screen.getByRole('tablist', { name: /Tiga Level Representasi Kimia Johnstone/i });
    expect(tablist).toBeInTheDocument();

    const makroTab = screen.getByRole('tab', { name: /Makroskopik/i });
    const submikroTab = screen.getByRole('tab', { name: /Submikroskopik/i });
    const simbolikTab = screen.getByRole('tab', { name: /Simbolik/i });

    expect(makroTab).toHaveAttribute('aria-selected', 'true');
    expect(submikroTab).toHaveAttribute('aria-selected', 'false');
    expect(simbolikTab).toHaveAttribute('aria-selected', 'false');

    // Konten Makroskopik & ilustrasi Gambar 1.1 & 1.2 aktif secara default
    expect(screen.getByText(/Level Makroskopik • Gejala Fisik Teramati/i)).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /Gambar 1\.1/i })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /Gambar 1\.2/i })).toBeInTheDocument();

    // Berpindah ke Tab Submikroskopik
    fireEvent.click(submikroTab);
    expect(submikroTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText(/Level Submikroskopik • Partikel Atom, Ion & Elektron/i)).toBeInTheDocument();
    expect(
      screen.getAllByText(/Vitamin C di air jeruk lebih mudah melepas elektron/i).length
    ).toBeGreaterThanOrEqual(1);

    // Berpindah ke Tab Simbolik
    fireEvent.click(simbolikTab);
    expect(simbolikTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText(/Level Simbolik • Notasi Kimia & KaTeX/i)).toBeInTheDocument();
    expect(screen.getByText(/Rumus & Persamaan Reaksi \(KaTeX\):/i)).toBeInTheDocument();
  });

  it('renders QuickCheck card for step 1 formatif check', () => {
    renderModule('1-redoks');

    expect(screen.getByText(/Cek Pemahaman Cepat \(Quick Check\)/i)).toBeInTheDocument();
    expect(
      screen.getByText(/Mengapa apel yang diberi perasan air jeruk tetap pucat lebih lama/i)
    ).toBeInTheDocument();
  });

  it('organizes Module 5 into corrosion, the five-nail experiment, and prevention', () => {
    renderModule('5-korosi');

    expect(screen.getByText(/Korosi besi merupakan reaksi redoks spontan/i)).toBeInTheDocument();
    expect(screen.queryByText(/Dari lima tabung pada gambar/i)).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Langkah 2:/i }));
    expect(
      screen.getByText(/Dari lima tabung pada gambar/i)
    ).toBeInTheDocument();
    expect(
      screen.getByRole('img', { name: /air suling didihkan dengan lapisan minyak di dalam tabung/i })
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole('tab', { name: /Submikroskopik/i }));
    expect(
      screen.getByText(/Tabung 2—air garam: air dan oksigen tersedia/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Tabung 4—air suling didihkan \+ lapisan minyak/i)
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Langkah 3:/i }));
    expect(screen.getByText(/Berbagai Cara Melindungi Besi/i)).toBeInTheDocument();
    expect(screen.getByText(/Elektroplating melapisi benda besi dengan logam melalui elektrolisis/i)).toBeInTheDocument();
  });

  it('embeds the electrolysis simulator in Module 3', () => {
    renderModule('3-elektrolisis');

    expect(
      screen.getByRole('heading', { name: /Simulasi Interaktif Elektrolisis/i })
    ).toBeInTheDocument();
    expect(screen.getByTitle(/Simulasi elektrolisis interaktif/i)).toHaveAttribute(
      'src',
      '/elektrolisis.html'
    );
  });

  it('navigates through all 5 steps and reveals Rangkuman & Latihan with toggleable Kunci Jawaban on Step 5', () => {
    renderModule('1-redoks');

    const prevBtn = screen.getByRole('button', { name: /Langkah Sebelumnya/i });
    const nextBtn = screen.getByRole('button', { name: /Lanjut ke Langkah 2/i });

    expect(prevBtn).toBeDisabled();

    // Klik lanjut ke langkah 2 (1.2 Oksidasi dan Reduksi)
    fireEvent.click(nextBtn);
    expect(screen.getByText(/Langkah Pembelajaran 2 dari 5:/i)).toBeInTheDocument();
    expect(screen.getByText(/Progres: 40%/i)).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: /1\.2 Oksidasi dan Reduksi/i })
    ).toBeInTheDocument();

    // Lompat ke langkah 3 lewat pill (1.3 Bilangan Oksidasi + Hati-hati + Aturan + Tabel)
    const step3Pill = screen.getByRole('button', { name: /Langkah 3: 1\.3 Bilangan Oksidasi/i });
    fireEvent.click(step3Pill);
    expect(screen.getByText(/Langkah Pembelajaran 3 dari 5:/i)).toBeInTheDocument();
    expect(screen.getByText(/Hati-hati/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('tab', { name: /Simbolik/i }));
    expect(screen.getByText(/Aturan Penting:/i)).toBeInTheDocument();
    expect(screen.getByText(/Contoh Perhitungan Bilangan Oksidasi/i)).toBeInTheDocument();

    // Lompat ke langkah 5 lewat pill (1.5 Menyetarakan Persamaan Redoks + Rangkuman + Latihan)
    const step5Pill = screen.getByRole('button', { name: /Langkah 5: 1\.5 Menyetarakan Persamaan Redoks/i });
    fireEvent.click(step5Pill);
    expect(screen.getByText(/Langkah Pembelajaran 5 dari 5:/i)).toBeInTheDocument();
    expect(screen.getByText(/Progres: 100%/i)).toBeInTheDocument();
    expect(screen.getByText(/Seluruh langkah materi telah diselesaikan!/i)).toBeInTheDocument();

    // Rangkuman dan Latihan muncul di langkah terakhir
    expect(screen.getByText(/Rangkuman Modul 1/i)).toBeInTheDocument();
    expect(screen.getByText(/Latihan & Kunci Jawaban/i)).toBeInTheDocument();

    // Toggle Kunci Jawaban pada soal latihan pertama
    const revealButtons = screen.getAllByRole('button', { name: /Lihat Kunci Jawaban/i });
    expect(revealButtons).toHaveLength(4);
    fireEvent.click(revealButtons[0]);
    expect(screen.getByText(/Kunci Jawaban:/i)).toBeInTheDocument();

    // Kembali ke langkah sebelumnya
    expect(prevBtn).not.toBeDisabled();
    fireEvent.click(prevBtn);
    expect(screen.getByText(/Langkah Pembelajaran 4 dari 5:/i)).toBeInTheDocument();
  });

  it('keeps full quiz separate and provides assessment link', () => {
    renderModule('1-redoks');

    expect(screen.getByText(/Uji Penguasaan Konsep Mandiri/i)).toBeInTheDocument();
    const assessLink = screen.getByRole('link', { name: /Buka Kuis Asesmen Modul 1/i });
    expect(assessLink).toBeInTheDocument();
    expect(assessLink).toHaveAttribute('href', '/asesmen?modul=modul-1');
  });

  it('renders 404 card when invalid module slug is requested', () => {
    renderModule('modul-tidak-valid');

    expect(screen.getByText(/Modul Tidak Ditemukan/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Kembali ke Peta Belajar/i })).toBeInTheDocument();
  });
});
