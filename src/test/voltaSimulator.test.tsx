import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppRoutes } from '../App.tsx';
import { useStudentStore } from '../stores/useStudentStore.ts';
import { resetProgress } from '../lib/storage.ts';
import VoltaCellSimulator, { analyzeVoltaCell } from '../components/simulations/VoltaCellSimulator.tsx';

describe('VoltaCellSimulator & Module 2 Integration Tests', () => {
  beforeEach(() => {
    window.localStorage.clear();
    resetProgress();
    useStudentStore.getState().reset();
    useStudentStore.getState().setProfile('Siti Rahma', 'XII-1');
    useStudentStore.getState().enterSession();
  });

  it('computes accurate anode, cathode, direction, and E°sel for 5 standard metal pairs and identical electrodes', () => {
    const pairs: Array<[string, string, string, string, number]> = [
      ['zn', 'cu', 'zn', 'cu', 1.1],
      ['zn', 'ag', 'zn', 'ag', 1.56],
      ['fe', 'cu', 'fe', 'cu', 0.78],
      ['mg', 'zn', 'mg', 'zn', 1.61],
      ['cu', 'ag', 'cu', 'ag', 0.46],
    ];

    for (const [left, right, expectedAnode, expectedCathode, expectedV] of pairs) {
      const res = analyzeVoltaCell(left, right);
      expect(res.anode.id).toBe(expectedAnode);
      expect(res.cathode.id).toBe(expectedCathode);
      expect(res.eCell).toBeCloseTo(expectedV, 2);
      expect(res.isSpontaneous).toBe(true);
    }

    const same = analyzeVoltaCell('zn', 'zn');
    expect(same.eCell).toBe(0);
    expect(same.isSpontaneous).toBe(false);
    expect(same.electronDirection).toBe('none');
  });

  it('shows materials on Step 1 and Step 2, and renders VoltaCellSimulator + 5-question Mini Quiz on Step 3 of Modul 2', () => {
    const { unmount } = render(
      <MemoryRouter initialEntries={['/modul/2-sel-volta']}>
        <AppRoutes />
      </MemoryRouter>
    );
    // Langkah 1: materi anatomi sel volta tanpa simulasi
    expect(screen.queryByRole('heading', { name: /Simulasi Sel Volta Interaktif/i })).not.toBeInTheDocument();

    // Pindah ke Langkah 2: materi perhitungan E°sel tanpa simulasi
    fireEvent.click(screen.getByRole('button', { name: /Lanjut ke Langkah 2/i }));
    expect(screen.queryByRole('heading', { name: /Simulasi Sel Volta Interaktif/i })).not.toBeInTheDocument();

    // Pindah ke Langkah 3: Simulasi Sel Volta + Mini Kuis 5 Soal
    fireEvent.click(screen.getByRole('button', { name: /Lanjut ke Langkah 3/i }));
    expect(screen.getByRole('heading', { name: /Simulasi Sel Volta Interaktif/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Mini Kuis Pemahaman \(5 Soal\)/i })).toBeInTheDocument();
    unmount();

    render(
      <MemoryRouter initialEntries={['/modul/1-redoks']}>
        <AppRoutes />
      </MemoryRouter>
    );
    expect(screen.queryByRole('heading', { name: /Simulasi Sel Volta Interaktif/i })).not.toBeInTheDocument();
  });

  it('starts in Uji Pemahaman mode, reveals Data & Reaksi Sel after passing, and handles non-spontaneous cells', () => {
    render(<VoltaCellSimulator />);

    // Awal simulasi langsung di Mode Uji Pemahaman
    expect(screen.getByLabelText(/Pilih Anoda/i)).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: /Data & Reaksi Sel/i })).not.toBeInTheDocument();

    // Jalankan simulasi -> lampu menyala & animasi SVG aktif
    fireEvent.click(screen.getByRole('button', { name: /Jalankan Simulasi/i }));
    expect(screen.getByText(/Lampu: Menyala/i)).toBeInTheDocument();
    expect(document.querySelectorAll('animateMotion').length).toBeGreaterThan(0);

    // Jawab Uji Pemahaman dengan benar -> otomatis masuk ke panel Data & Reaksi Sel tanpa KaTeX error
    fireEvent.change(screen.getByLabelText(/Pilih Anoda/i), { target: { value: 'zn' } });
    fireEvent.change(screen.getByLabelText(/Pilih Katoda/i), { target: { value: 'cu' } });
    fireEvent.change(screen.getByLabelText(/Hitung E°sel/i), { target: { value: '1.10' } });
    fireEvent.click(screen.getByRole('button', { name: /Periksa Jawaban/i }));

    expect(screen.getByRole('heading', { name: /Data & Reaksi Sel/i })).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent(/Tepat sekali/i);
    expect(document.querySelector('.katex-error')).toBeNull();

    // Ubah kanan jadi Zn (identik) -> otomatis kembali ke Mode Uji Pemahaman, lampu mati & peringatan muncul
    fireEvent.change(screen.getByLabelText(/Elektrode Kanan/i), { target: { value: 'zn' } });
    expect(screen.getByLabelText(/Pilih Anoda/i)).toBeInTheDocument();
    expect(screen.getByText(/Lampu: Mati/i)).toBeInTheDocument();
    expect(screen.getByText(/Sel tidak menghasilkan arus/i)).toBeInTheDocument();

    // Reset kembali ke Mode Uji Pemahaman
    fireEvent.click(screen.getByRole('button', { name: /Reset/i }));
    expect(screen.getByLabelText(/Pilih Anoda/i)).toBeInTheDocument();
  });
});
