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
    expect(screen.getAllByText(/Pertanyaan pemantik:/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/Konsep kunci/i).length).toBeGreaterThanOrEqual(1);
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

  it('embeds the electrolysis simulator on Step 3 of Module 3 (not on material steps)', () => {
    renderModule('3-elektrolisis');

    expect(screen.queryByTitle(/Simulasi elektrolisis interaktif/i)).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: /Lanjut ke Langkah 2/i }));
    expect(screen.queryByTitle(/Simulasi elektrolisis interaktif/i)).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: /Lanjut ke Langkah 3/i }));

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

  it('keeps full quiz separate on final step only and provides assessment link', () => {
    renderModule('1-redoks');

    // Asesmen tidak tampil di halaman materi awal (Langkah 1)
    expect(screen.queryByText(/Uji Penguasaan Konsep Mandiri/i)).toBeNull();

    // Tampil di langkah akhir (Langkah 5)
    fireEvent.click(screen.getByRole('button', { name: /Langkah 5: 1\.5 Menyetarakan Persamaan Redoks/i }));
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

  it('renders electrolysis simulation laboratory on Step 3 of Module 3 (3-elektrolisis)', () => {
    renderModule('3-elektrolisis');

    // Header & TP Modul 3
    expect(
      screen.getByRole('heading', { level: 1, name: /Sel Elektrolisis dan Aturan Reaksi Elektrode/i })
    ).toBeInTheDocument();

    // Pada Langkah 1 dan Langkah 2, simulasi belum ditampilkan (materi dahulu)
    expect(screen.queryByText(/⚡ Simulasi Sel Elektrolisis/i)).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: /Lanjut ke Langkah 2/i }));
    expect(screen.queryByText(/⚡ Simulasi Sel Elektrolisis/i)).toBeNull();

    // Pindah ke Langkah 3 lalu pilih tab Lab Virtual Alternatif
    fireEvent.click(screen.getByRole('button', { name: /Lanjut ke Langkah 3/i }));
    fireEvent.click(screen.getByRole('button', { name: /Lab Virtual Alternatif/i }));

    // Lab Virtual Simulasi Sel Elektrolisis
    expect(screen.getByText(/⚡ Simulasi Sel Elektrolisis/i)).toBeInTheDocument();
    expect(screen.getByText(/Pilih Sistem Elektrolit & Jenis Elektrode:/i)).toBeInTheDocument();

    // Pilihan Sistem Elektrolit
    expect(screen.getByRole('button', { name: /CuSO₄ \(larutan\).*karbon/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /CuSO₄ \(larutan\).*tembaga/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /NaCl \(larutan\)/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /NaCl \(leburan\)/i })).toBeInTheDocument();

    // Kontrol Daya & Slider Tegangan
    const togglePowerBtn = screen.getByRole('button', { name: /Nyalakan Arus/i });
    expect(togglePowerBtn).toBeInTheDocument();
    const voltageSlider = screen.getByLabelText(/Tegangan Baterai/i);
    expect(voltageSlider).toBeInTheDocument();

    // Reaksi di Katoda dan Anoda
    expect(screen.getByText('KATODE (−)')).toBeInTheDocument();
    expect(screen.getByText('ANODE (+)')).toBeInTheDocument();
    expect(screen.getByText(/Persamaan Reaksi Total Sel/i)).toBeInTheDocument();

    // Toggle Nyalakan Arus
    fireEvent.click(togglePowerBtn);
    expect(screen.getByRole('button', { name: /Matikan Arus/i })).toBeInTheDocument();

    // Tautan Buka Layar Penuh ke /simulasi/elektrolisis.html
    const fullscreenLink = screen.getByRole('link', { name: /Buka Layar Penuh/i });
    expect(fullscreenLink).toBeInTheDocument();
    expect(fullscreenLink).toHaveAttribute('href', '/simulasi/elektrolisis.html');
  });

  it('renders Modul 1 PDF material tabs without latihan PDF tab', () => {
    renderModule('1-redoks');

    // Pastikan bahan ajar modul 1 ada
    expect(screen.getByText(/Bahan Ajar: Reaksi Redoks & Transfer Elektron/i)).toBeInTheDocument();

    // Pastikan tab materi inti ada
    expect(screen.getByRole('button', { name: /1\.1 Apel & Paku/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /1\.2 Oksidasi-Reduksi/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /1\.3 Aturan Biloks/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /1\.4-1\.5 Penyetaraan/i })).toBeInTheDocument();

    // Pastikan tab Latihan PDF telah dihilangkan
    expect(screen.queryByRole('button', { name: /Latihan/i })).toBeNull();
    expect(screen.queryByText(/Latihan Mandiri Pemahaman Konsep/i)).toBeNull();
  });

  it('renders Modul 2 PDF material with Daniell cell, Volta series, and battery technology tabs', () => {
    renderModule('2-sel-volta');

    // Pastikan bahan ajar modul 2 ada
    expect(screen.getByText(/Bahan Ajar: Sel Volta & Potensial Sel Standar/i)).toBeInTheDocument();

    // Pastikan 5 tab materi modul 2 tersedia
    expect(screen.getByRole('button', { name: /2\.1 Sel Daniell/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /2\.2 Aliran & Notasi/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /2\.3 Deret Volta & E°/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /2\.4 Perhitungan E°sel/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /2\.5 Baterai & Rangkuman/i })).toBeInTheDocument();

    // Verifikasi konten awal tab 2.1
    expect(screen.getByText(/Pertanyaan Pemantik: Mengapa Baterai Bisa Menghasilkan Listrik\?/i)).toBeInTheDocument();
    expect(screen.getByText(/Gambar 2\.1 Skema Sel Daniell/i)).toBeInTheDocument();

    // Klik tab 2.3 Deret Volta & E°
    fireEvent.click(screen.getByRole('button', { name: /2\.3 Deret Volta & E°/i }));
    expect(screen.getByText(/Gambar 2\.2 Skala Potensial Reduksi Standar/i)).toBeInTheDocument();
    expect(screen.getByText(/Standard Hydrogen Electrode \(SHE\)/i)).toBeInTheDocument();

    // Klik tab 2.4 Perhitungan E°sel
    fireEvent.click(screen.getByRole('button', { name: /2\.4 Perhitungan E°sel/i }));
    expect(screen.getByText(/Rumus Potensial Sel Standar:/i)).toBeInTheDocument();
    expect(screen.getByText(/Pasangan Sel Volta Zn–Cu/i)).toBeInTheDocument();

    // Klik tab 2.5 Baterai & Rangkuman
    fireEvent.click(screen.getByRole('button', { name: /2\.5 Baterai & Rangkuman/i }));
    expect(screen.getByText(/2\.5 Sel Volta dalam Teknologi: Baterai Praktis/i)).toBeInTheDocument();
    expect(screen.getByText(/Mengapa Baterai Bisa Habis\?/i)).toBeInTheDocument();
    expect(screen.getByText(/Rangkuman Konsep Inti Modul 2/i)).toBeInTheDocument();
  });

  it('renders Modul 3 PDF material with electrolysis concepts, electrode rules, and industrial applications', () => {
    renderModule('3-elektrolisis');

    // Pastikan bahan ajar modul 3 ada
    expect(screen.getByText(/Bahan Ajar: Sel Elektrolisis & Aturan Reaksi Elektrode/i)).toBeInTheDocument();

    // Pastikan 5 tab materi modul 3 tersedia
    expect(screen.getByRole('button', { name: /3\.1 Konsep & Perbedaan/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /3\.2 Aturan Katode/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /3\.3 Aturan Anode/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /3\.4 Reaksi Larutan/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /3\.5 Industri & Rangkuman/i })).toBeInTheDocument();

    // Verifikasi konten awal tab 3.1
    expect(screen.getByText(/Pertanyaan Pemantik: Bagaimana Reaksi Non-spontan Dipaksa Berjalan\?/i)).toBeInTheDocument();
    expect(screen.getByText(/Elektrolisis Lelehan NaCl \(Murni Tanpa Air\)/i)).toBeInTheDocument();

    // Klik tab 3.2 Aturan Katode -> TripleRepTabs otomatis ikut pindah ke Langkah 2 (Katoda, bukan Anoda)
    fireEvent.click(screen.getByRole('button', { name: /3\.2 Aturan Katode/i }));
    expect(screen.getByText(/3\.2 Aturan Reaksi di Katode \(Persaingan Kation vs Air\)/i)).toBeInTheDocument();
    expect(screen.getByText(/1\. Kation Golongan IA, IIA, Al³⁺, dan Mn²⁺/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Pengamatan di Katoda/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.queryByText(/⚡ Simulasi Sel Elektrolisis/i)).toBeNull();

    // Klik tab 3.3 Aturan Anode -> otomatis pindah ke Langkah 3 (Anoda + Simulasi)
    fireEvent.click(screen.getByRole('button', { name: /3\.3 Aturan Anode/i }));
    expect(screen.getByText(/3\.3 Aturan Reaksi di Anode \(Pengaruh Jenis Elektrode & Anion\)/i)).toBeInTheDocument();
    expect(screen.getByText(/Elektrode Inert \(Pt, Karbon\/Grafit, Au\):/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Simulasi Interaktif Elektrolisis/i })).toBeInTheDocument();

    // Klik tab 3.4 Reaksi Larutan
    fireEvent.click(screen.getByRole('button', { name: /3\.4 Reaksi Larutan/i }));
    expect(screen.getByText(/3\.4 Langkah Sistematis Menyusun Persamaan Reaksi Elektrolisis/i)).toBeInTheDocument();
    expect(screen.getByText(/Tabel 3\.2 Contoh Reaksi Elektrolisis Larutan/i)).toBeInTheDocument();

    // Klik tab 3.5 Industri & Rangkuman
    fireEvent.click(screen.getByRole('button', { name: /3\.5 Industri & Rangkuman/i }));
    expect(screen.getByText(/3\.5 Penerapan Elektrolisis dalam Industri dan Kehidupan Nyata/i)).toBeInTheDocument();
    expect(screen.getByText(/1\. Industri Klor-Alkali/i)).toBeInTheDocument();
    expect(screen.getByText(/Mengapa Aluminium Tidak Dielektrolisis dari Larutan Garamnya\?/i)).toBeInTheDocument();
    expect(screen.getByText(/Rangkuman Konsep Inti Modul 3/i)).toBeInTheDocument();

    // Klik kembali 3.2 Aturan Katode saat sedang di Langkah 3 -> kembali ke Langkah 2 (tidak memunculkan Anoda)
    fireEvent.click(screen.getByRole('button', { name: /3\.2 Aturan Katode/i }));
    expect(screen.getAllByText(/Pengamatan di Katoda/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.queryByText(/⚡ Simulasi Sel Elektrolisis/i)).toBeNull();
  });

  it('renders Modul 4 PDF material with Faraday laws, stoichiometry, gas volume, and pH calculation tabs', () => {
    renderModule('4-faraday');

    // Pastikan bahan ajar modul 4 ada
    expect(screen.getByText(/Bahan Ajar: Hukum Faraday & Stoikiometri Elektrokimia/i)).toBeInTheDocument();

    // Pastikan 5 tab materi modul 4 tersedia
    expect(screen.getByRole('button', { name: /4\.1 Arus & Mol Elektron/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /4\.2 Mol Elektron ke Zat/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /4\.3 Hukum Faraday I & II/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /4\.4 Volume Gas/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /4\.5 Soal pH & Rangkuman/i })).toBeInTheDocument();

    // Verifikasi konten awal tab 4.1
    expect(screen.getByText(/Pertanyaan Pemantik: Berapa Lama Harus Melakukan Elektrolisis\?/i)).toBeInTheDocument();
    expect(screen.getByText(/Gambar 4\.1 Jalur Perhitungan Elektrolisis/i)).toBeInTheDocument();

    // Klik tab 4.2 Mol Elektron ke Zat
    fireEvent.click(screen.getByRole('button', { name: /4\.2 Mol Elektron ke Zat/i }));
    expect(screen.getByText(/4\.2 Hubungan Mol Elektron dengan Mol Zat \(Nilai n\)/i)).toBeInTheDocument();
    expect(screen.getByText(/Data Percobaan Nyata \(Ilustrasi Elektrolisis Larutan CuSO₄ Arus 1 A\):/i)).toBeInTheDocument();

    // Klik tab 4.3 Hukum Faraday I & II
    fireEvent.click(screen.getByRole('button', { name: /4\.3 Hukum Faraday I & II/i }));
    expect(screen.getByText(/Rumus Utama Hukum Faraday \(Massa Endapan Logam\):/i)).toBeInTheDocument();
    expect(screen.getByText(/Penerapan pada Rangkaian Sel Seri \(Jumlah Elektron Sama\)/i)).toBeInTheDocument();

    // Klik tab 4.4 Volume Gas
    fireEvent.click(screen.getByRole('button', { name: /4\.4 Volume Gas/i }));
    expect(screen.getByText(/4\.4 Menghitung Volume Gas Hasil Elektrolisis/i)).toBeInTheDocument();
    expect(screen.getByText(/Mengapa Volume H₂ Tepat Dua Kali Volume O₂\?/i)).toBeInTheDocument();

    // Klik tab 4.5 Soal pH & Rangkuman
    fireEvent.click(screen.getByRole('button', { name: /4\.5 Soal pH & Rangkuman/i }));
    expect(screen.getByText(/4\.5 Perhitungan Perubahan pH Larutan Hasil Elektrolisis/i)).toBeInTheDocument();
    expect(screen.getByText(/4 Langkah Strategi Umum Menyelesaikan Soal Elektrolisis:/i)).toBeInTheDocument();
    expect(screen.getByText(/Rangkuman Rumus Inti Modul 4/i)).toBeInTheDocument();

    // Kalkulator Faraday belum muncul di Langkah 1, baru muncul saat pindah ke Langkah 2
    expect(screen.queryByText(/Kalkulator Hukum Faraday Bertahap/i)).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: /Lanjut ke Langkah 2/i }));
    expect(screen.getByText(/Kalkulator Hukum Faraday Bertahap/i)).toBeInTheDocument();
  });

  it('renders Modul 5 PDF material with nail experiment, mini volta cell, galvanic corrosion, and prevention methods', () => {
    renderModule('5-korosi');

    // Pastikan bahan ajar modul 5 ada
    expect(screen.getByText(/Bahan Ajar: Korosi Logam & Metode Pencegahannya/i)).toBeInTheDocument();

    // Pastikan 5 tab materi modul 5 tersedia
    expect(screen.getByRole('button', { name: /5\.1 Percobaan & Konsep/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /5\.2 Sel Volta Mini/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /5\.3 Faktor & Galvanik/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /5\.4 Metode Pencegahan/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /5\.5 Kasus & Rangkuman/i })).toBeInTheDocument();

    // Verifikasi konten awal tab 5.1
    expect(screen.getByText(/5\.1 Mengamati Perkaratan Paku Besi/i)).toBeInTheDocument();
    expect(screen.getByText(/Data Percobaan Tabung Reaksi Paku Besi/i)).toBeInTheDocument();

    // Klik tab 5.2 Sel Volta Mini
    fireEvent.click(screen.getByRole('button', { name: /5\.2 Sel Volta Mini/i }));
    expect(screen.getByText(/5\.2 Korosi Besi sebagai Sel Volta Mini/i)).toBeInTheDocument();
    expect(screen.getByText(/Gambar 5\.1 Skema Sel Volta Mini di Bawah Tetesan Air/i)).toBeInTheDocument();

    // Klik tab 5.3 Faktor & Galvanik
    fireEvent.click(screen.getByRole('button', { name: /5\.3 Faktor & Galvanik/i }));
    expect(screen.getByText(/5\.3 Faktor yang Mempercepat dan Memperlambat Korosi/i)).toBeInTheDocument();
    expect(screen.getByText(/Korosi Galvanik/i)).toBeInTheDocument();
    expect(screen.getByText(/Mengapa Aluminium \(Al\) Tidak Rapuh\?/i)).toBeInTheDocument();

    // Klik tab 5.4 Metode Pencegahan
    fireEvent.click(screen.getByRole('button', { name: /5\.4 Metode Pencegahan/i }));
    expect(screen.getByText(/5\.4 Prinsip Berbagai Metode Pencegahan Korosi/i)).toBeInTheDocument();
    expect(screen.getByText(/Gambar 5\.2 Skema Proteksi Katodik: Mg sebagai Anode Tumbal/i)).toBeInTheDocument();

    // Klik tab 5.5 Kasus & Rangkuman
    fireEvent.click(screen.getByRole('button', { name: /5\.5 Kasus & Rangkuman/i }));
    expect(screen.getByText(/5\.5 Menentukan Solusi untuk Kasus Nyata di Lapangan/i)).toBeInTheDocument();
    expect(screen.getByText(/Rangkuman Inti Modul 5: Korosi & Metode Pencegahannya/i)).toBeInTheDocument();
  });
});
