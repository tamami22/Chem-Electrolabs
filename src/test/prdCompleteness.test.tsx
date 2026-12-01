import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppRoutes } from '../App.tsx';
import { useStudentStore } from '../stores/useStudentStore.ts';
import { resetProgress, saveQuizScore, getExerciseScore } from '../lib/storage.ts';
import FaradayCalculator from '../components/modules/FaradayCalculator.tsx';
import TeacherPresentationMode from '../components/teacher/TeacherPresentationMode.tsx';

describe('PRD Completeness & Feature Integration Tests', () => {
  beforeEach(() => {
    window.localStorage.clear();
    resetProgress();
    useStudentStore.getState().reset();
    useStudentStore.getState().setProfile('Siti Rahma', 'XII-1');
    useStudentStore.getState().enterSession();
  });

  it('F1 & F2: displays module progress on HomePage and interactive SVG flowchart on LearningMapPage', () => {
    saveQuizScore('modul-1', 6, 6); // 100% Tuntas

    const { unmount } = render(
      <MemoryRouter initialEntries={['/']}>
        <AppRoutes />
      </MemoryRouter>
    );
    expect(screen.getByText(/Tuntas 100%/i)).toBeInTheDocument();
    unmount();

    render(
      <MemoryRouter initialEntries={['/peta']}>
        <AppRoutes />
      </MemoryRouter>
    );
    expect(screen.getByRole('img', { name: /Flowchart alur Modul 1 sampai Modul 5 menuju Asesmen Akhir/i })).toBeInTheDocument();
    expect(screen.getByText(/Tuntas \(100%\)/i)).toBeInTheDocument();
  });

  it('F7: FaradayCalculator computes 3 presets accurately, toggles steps, and validates invalid input', () => {
    render(<FaradayCalculator />);

    // Preset 1 default: AgNO3 (5 A * 1930 s * 108 / 96500 = 10,8 g)
    expect(screen.getAllByText(/10,8 gram/i).length).toBeGreaterThanOrEqual(1);

    // Preset 3: Gas Cl2 (9.65 A * 2000 s, n=2 -> 0,1 mol -> 2,24 L STP)
    fireEvent.click(screen.getByRole('button', { name: /Kasus 3: Gas Klorin/i }));
    expect(screen.getAllByText(/2,24 L/i).length).toBeGreaterThanOrEqual(1);

    // Collapse Langkah 1
    const step1Btn = screen.getByRole('button', { name: /Langkah 1: Hitung Muatan Listrik/i });
    expect(step1Btn).toHaveAttribute('aria-expanded', 'true');
    fireEvent.click(step1Btn);
    expect(step1Btn).toHaveAttribute('aria-expanded', 'false');

    // Validasi input tidak valid (arus = 0)
    const currentInput = screen.getByLabelText(/Kuat Arus Listrik \(I\)/i);
    fireEvent.change(currentInput, { target: { value: '0' } });
    expect(screen.getByRole('alert')).toHaveTextContent(/Input Parameter Tidak Valid/i);
  });

  it('F8: renders interactive tap-to-assign exercises on /latihan and saves score', () => {
    render(
      <MemoryRouter initialEntries={['/latihan']}>
        <AppRoutes />
      </MemoryRouter>
    );

    expect(screen.getByText(/Latihan Soal & Klasifikasi Interaktif/i)).toBeInTheDocument();
    expect(screen.getByText(/Klasifikasi Peran Reaksi Redoks/i)).toBeInTheDocument();

    // Pilih Filter Modul 1 agar hanya tampil 1 latihan dengan tombol unik
    fireEvent.click(screen.getByRole('button', { name: /Modul 1 \(TP1\)/i }));

    // Klik jawaban untuk 4 item di ex-1-1
    const groups = screen.getAllByRole('group');
    expect(groups.length).toBe(4);
    fireEvent.click(groups[0].querySelector('button:nth-child(1)')!); // Reduktor
    fireEvent.click(groups[1].querySelector('button:nth-child(2)')!); // Oksidator
    fireEvent.click(groups[2].querySelector('button:nth-child(3)')!); // Hasil Oksidasi
    fireEvent.click(groups[3].querySelector('button:nth-child(4)')!); // Hasil Reduksi

    fireEvent.click(screen.getByRole('button', { name: /Periksa Jawaban/i }));
    expect(screen.getByText(/4 dari 4 benar \(100%\)/i)).toBeInTheDocument();
    expect(getExerciseScore('ex-1-1')?.percent).toBe(100);
  });

  it('F10: TeacherPresentationMode supports slide navigation and simulator embeds', () => {
    render(<TeacherPresentationMode />);

    expect(screen.getByText(/Mode Presentasi Proyektor/i)).toBeInTheDocument();
    expect(screen.getByText(/Slide 1 \/ 5/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Slide Berikutnya/i }));
    expect(screen.getByText(/Slide 2 \/ 5/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Kalkulator Hukum Faraday/i }));
    expect(screen.getByText(/Kalkulator Hukum Faraday Bertahap/i)).toBeInTheDocument();
  });

  it('F11: routes /data/potensial-elektrode directly to Standard Potential (E°) table', () => {
    render(
      <MemoryRouter initialEntries={['/data/potensial-elektrode']}>
        <AppRoutes />
      </MemoryRouter>
    );

    expect(screen.getByText(/Persamaan Setengah Reaksi Reduksi/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /E° \(Volt vs SHE\)/i })).toBeInTheDocument();
  });

  it('F12: renders Asesmen Akhir (TP7) mode on /asesmen?mode=akhir', () => {
    render(
      <MemoryRouter initialEntries={['/asesmen?mode=akhir']}>
        <AppRoutes />
      </MemoryRouter>
    );

    expect(screen.getByText(/Asesmen Akhir Komprehensif • TP1–TP7/i)).toBeInTheDocument();
    expect(screen.getByText(/Soal 1 dari 15/i)).toBeInTheDocument();
  });

  it('F4: renders distinct, topic-specific 3-representation visuals across all modules and steps', () => {
    // Modul 1 Step 1 vs Step 2
    const m1 = render(
      <MemoryRouter initialEntries={['/modul/1-redoks']}>
        <AppRoutes />
      </MemoryRouter>
    );
    const labelM1S1 = screen.getByRole('img', { name: /Gambar 1\.1: Potongan apel di udara terbuka/i }).getAttribute('aria-label');
    fireEvent.click(screen.getByRole('button', { name: /Lanjut ke Langkah 2/i }));
    const labelM1S2 = screen.getByRole('img', { name: /gejala makroskopik oksidasi logam menyusut/i }).getAttribute('aria-label');
    expect(labelM1S1).not.toBe(labelM1S2);
    m1.unmount();

    // Modul 2 Step 1 vs Step 2 (tidak lagi kembar!)
    const m2 = render(
      <MemoryRouter initialEntries={['/modul/2-sel-volta']}>
        <AppRoutes />
      </MemoryRouter>
    );
    const labelM2S1 = screen.getByRole('img', { name: /Diagram makroskopik sel volta Zn-Cu/i }).getAttribute('aria-label');
    fireEvent.click(screen.getByRole('button', { name: /Lanjut ke Langkah 2/i }));
    const labelM2S2 = screen.getByRole('img', { name: /Perbandingan indikator voltmeter dan lampu antara reaksi spontan/i }).getAttribute('aria-label');
    expect(labelM2S1).not.toBe(labelM2S2);
    m2.unmount();

    // Modul 5 Step 1 & Step 2
    render(
      <MemoryRouter initialEntries={['/modul/5-korosi']}>
        <AppRoutes />
      </MemoryRouter>
    );
    expect(screen.getByRole('img', { name: /Perbandingan paku besi kering/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Lanjut ke Langkah 2/i }));
    expect(screen.getByRole('img', { name: /Pipa baja bawah tanah dilindungi balok anode tumbal Magnesium/i })).toBeInTheDocument();
  });
});
