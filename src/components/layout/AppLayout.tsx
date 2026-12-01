import { useState } from 'react';
import { NavLink, Outlet, Link, useNavigate } from 'react-router-dom';
import {
  Atom,
  Menu,
  X,
  BookOpen,
  Map,
  Award,
  BookMarked,
  Info,
  UserCheck,
  Lock,
  LogOut,
  Cloud,
  Sun,
  Moon,
} from 'lucide-react';
import { useStudentStore } from '../../stores/useStudentStore.ts';
import { useTheme } from '../../lib/theme.ts';

const CURRENT_YEAR = 2026;

export default function AppLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === 'light';
  const navigate = useNavigate();
  const {
    studentName,
    className: studentClass,
    email,
    isEntered,
    leaveSession,
  } = useStudentStore();

  const handleLogout = () => {
    leaveSession();
    setMobileMenuOpen(false);
    navigate('/masuk');
  };

  const navItems = [
    { to: '/', label: 'Beranda', icon: Atom },
    { to: '/peta', label: 'Peta Belajar', icon: Map },
    { to: '/latihan', label: 'Latihan', icon: BookOpen },
    { to: '/asesmen', label: 'Asesmen', icon: Award },
    { to: '/glosarium', label: 'Glosarium & E°', icon: BookMarked },
    { to: '/tentang', label: 'Tentang', icon: Info },
  ];

  return (
    <div className="pixel-world min-h-screen flex flex-col antialiased">
      {/* Header Navigasi Global */}
      <header className="pixel-shell-header sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo & Judul Aplikasi */}
            <Link
              to={isEntered ? '/' : '/masuk'}
              className="pixel-brand flex items-center gap-2.5 py-2"
            >
              <div className="pixel-brand__icon flex items-center justify-center">
                <Atom className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="pixel-brand__name">Chem-ElectroLabs</span>
                <span className="pixel-brand__tagline">Tiga Representasi Kimia SMA</span>
              </div>
            </Link>

            {/* Menu Navigasi Baru Muncul Setelah Siswa Masuk */}
            {isEntered ? (
              <>
                {/* Navigasi Desktop */}
                <div className="hidden xl:flex items-center gap-2">
                  <nav className="pixel-nav flex items-center gap-1" aria-label="Navigasi Utama">
                    {navItems.map((item) => {
                      const Icon = item.icon;
                      return (
                        <NavLink
                          key={item.to}
                          to={item.to}
                          end={item.to === '/'}
                          className={({ isActive }) =>
                            `pixel-nav-link flex items-center gap-1.5 px-3 py-2 min-h-[44px] ${isActive ? 'pixel-nav-link--active' : ''}`
                          }
                        >
                          <Icon className="w-4 h-4 shrink-0" />
                          <span>{item.label}</span>
                        </NavLink>
                      );
                    })}
                  </nav>

                  {/* Badge Identitas Siswa Aktif */}
                  <div className="pixel-profile hidden xl:flex items-center gap-1.5 px-3 py-1.5 ml-1">
                    {email ? (
                      <Cloud className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <UserCheck className="w-3.5 h-3.5 text-sky-600" />
                    )}
                    <span className="max-w-[130px] truncate" title={`${studentName} (${studentClass})${email ? ` • ${email}` : ''}`}>
                      {studentName}
                    </span>
                  </div>

                  {/* Tombol Ganti Tema Terang/Gelap */}
                  <button
                    type="button"
                    onClick={toggleTheme}
                    className="pixel-theme-toggle"
                    aria-label={isLight ? 'Ganti ke tema gelap' : 'Ganti ke tema terang'}
                    title={isLight ? 'Ganti ke tema gelap' : 'Ganti ke tema terang'}
                  >
                    {isLight ? <Moon className="w-4 h-4 shrink-0" /> : <Sun className="w-4 h-4 shrink-0" />}
                    <span>{isLight ? 'Gelap' : 'Terang'}</span>
                  </button>

                  {/* Tombol Keluar Sesi Siswa */}
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="pixel-button pixel-button--danger ml-1"
                    aria-label="Keluar sesi siswa"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Keluar</span>
                  </button>
                </div>

                {/* Tombol Hamburger Mobile */}
                <div className="pixel-mobile-actions flex xl:hidden items-center gap-2">
                  <button
                    type="button"
                    onClick={toggleTheme}
                    className="pixel-icon-button"
                    aria-label={isLight ? 'Ganti ke tema gelap' : 'Ganti ke tema terang'}
                    title={isLight ? 'Ganti ke tema gelap' : 'Ganti ke tema terang'}
                  >
                    {isLight ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                  </button>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="pixel-button pixel-button--danger"
                    aria-label="Keluar sesi siswa"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span className="text-[11px]">Keluar</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className="pixel-icon-button"
                    aria-expanded={mobileMenuOpen}
                    aria-label="Menu Utama"
                  >
                    {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                  </button>
                </div>
              </>
            ) : (
              /* Saat Belum Masuk: Tampilkan Toggle Tema & Tautan Masuk Guru di Pojok Header */
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="pixel-theme-toggle"
                  aria-label={isLight ? 'Ganti ke tema gelap' : 'Ganti ke tema terang'}
                  title={isLight ? 'Ganti ke tema gelap' : 'Ganti ke tema terang'}
                >
                  {isLight ? <Moon className="w-4 h-4 shrink-0" /> : <Sun className="w-4 h-4 shrink-0" />}
                  <span className="hidden sm:inline">{isLight ? 'Gelap' : 'Terang'}</span>
                </button>
                <Link
                  to="/guru"
                  className="pixel-nav-secondary inline-flex items-center gap-1.5 py-2 px-3 min-h-[44px]"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Masuk Guru</span>
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Menu Navigasi Mobile Dropdown (Hanya jika siswa sudah masuk) */}
        {isEntered && mobileMenuOpen && (
          <div className="pixel-mobile-menu xl:hidden px-4 pt-2 pb-4 space-y-1">
            <div className="pixel-profile flex items-center justify-between gap-2 px-3 py-2 mb-2 text-xs font-semibold">
              <div className="flex items-center gap-2 truncate">
                <UserCheck className="w-4 h-4 text-sky-600 shrink-0" />
                <span className="truncate">
                  Peserta: <strong>{studentName}</strong> ({studentClass})
                </span>
              </div>
            </div>

            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `pixel-nav-link flex items-center gap-3 px-3 py-2.5 min-h-[44px] ${isActive ? 'pixel-nav-link--active' : ''}`
                  }
                >
                  <Icon className="w-5 h-5 shrink-0" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </div>
        )}
      </header>

      {/* Konten Utama */}
      <main className="pixel-main flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Outlet />
      </main>

      {/* Footer Global */}
      <footer className="pixel-shell-footer mt-auto py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left">
            <span className="font-semibold text-slate-700">Chem-ElectroLabs &copy; {CURRENT_YEAR}</span>
            <span className="hidden sm:inline">&bull;</span>
            <span>Media Pembelajaran Kimia Elektrokimia Berbasis Tiga Representasi</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/glosarium" className="hover:text-sky-600 transition-colors py-1">
              Glosarium &amp; E°
            </Link>
            <Link to="/tentang" className="hover:text-sky-600 transition-colors py-1">
              Tentang
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
