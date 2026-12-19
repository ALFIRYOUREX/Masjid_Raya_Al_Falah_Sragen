import { FormEvent, useState } from 'react';
import { ArrowLeft, KeyRound, Lock, ShieldAlert } from 'lucide-react';
import { AuthSession } from '../types';
import { HAS_REMOTE_API, loginWithApiOrLocal } from '../services/api';

interface LoginPageProps {
  onSuccess: (session: AuthSession) => void;
  onNavigate: (path: string) => void;
}

export function LoginPage({ onSuccess, onNavigate }: LoginPageProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const result = await loginWithApiOrLocal(username, password);
    setLoading(false);

    if (!result.ok) {
      setError(result.error);
      return;
    }

    onSuccess(result.session);
  };

  return (
    <section className="max-w-lg mx-auto px-5 sm:px-8 py-16 sm:py-24">
      <button
        type="button"
        onClick={() => onNavigate('/')}
        className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-[#14533C] hover:text-[#0D2F24] mb-6 cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Kembali ke Beranda
      </button>

      <div className="bg-[#FFFFFF] border border-[#E4DED2] rounded-lg p-7 sm:p-10">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-11 h-11 rounded-full bg-[#0D2F24] text-[#D5B166] flex items-center justify-center shrink-0">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-semibold tracking-[0.15em] uppercase text-[#B58938]">
              Akses Pengurus · /masuk
            </p>
            <h1 className="font-serif text-3xl font-semibold text-[#0D2F24]">
              Masuk Dashboard
            </h1>
          </div>
        </div>

        <p className="text-sm text-[#5A635E] leading-relaxed">
          {HAS_REMOTE_API
            ? 'Autentikasi terhubung ke endpoint POST /api/auth/token/ sesuai konfigurasi VITE_API_URL.'
            : 'Saat VITE_API_URL belum diisi, login menggunakan mode demo frontend lokal agar seluruh alur pengelolaan tetap dapat diuji.'}
        </p>

        {!HAS_REMOTE_API && (
          <div className="mt-5 p-4 rounded-md bg-[#F3EFE6] border border-[#E4DED2] text-xs text-[#3D4641] flex items-start gap-2.5">
            <KeyRound className="w-4 h-4 text-[#B58938] shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-[#0D2F24]">Akun Demo Lokal:</p>
              <p className="mt-0.5">
                Username: <strong className="font-semibold">admin</strong> · Sandi:{' '}
                <strong className="font-semibold">alfalah2026</strong>
              </p>
            </div>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="mt-5 p-3.5 rounded-md bg-[#FBF2F2] border border-[#E6C3C3] text-xs font-medium text-[#8F2A2A]"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="login-username"
              className="block text-xs font-semibold text-[#1E2421] mb-1.5"
            >
              Username
            </label>
            <input
              id="login-username"
              type="text"
              autoComplete="username"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                if (error) setError('');
              }}
              placeholder="admin"
              className="w-full px-4 py-2.5 text-sm bg-[#FBF9F5] border border-[#D8D1C4] rounded-md text-[#1E2421] focus:outline-none focus:border-[#14533C]"
            />
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="block text-xs font-semibold text-[#1E2421] mb-1.5"
            >
              Kata Sandi
            </label>
            <input
              id="login-password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) setError('');
              }}
              placeholder="••••••••"
              className="w-full px-4 py-2.5 text-sm bg-[#FBF9F5] border border-[#D8D1C4] rounded-md text-[#1E2421] focus:outline-none focus:border-[#14533C]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-md bg-[#0D2F24] text-[#FBF9F5] text-sm font-semibold hover:bg-[#14533C] disabled:opacity-60 transition-colors cursor-pointer"
          >
            {loading ? 'Memverifikasi...' : 'Masuk ke /kelola'}
          </button>
        </form>

        {/* Penjelasan Penyimpanan Token sesuai ketentuan Tugas 2 B2 */}
        <div className="mt-7 pt-5 border-t border-[#EFEAE0] text-xs text-[#5A635E] leading-relaxed flex items-start gap-2.5">
          <ShieldAlert className="w-4 h-4 text-[#14533C] shrink-0 mt-0.5" />
          <p>
            <strong className="text-[#0D2F24]">Catatan Keamanan Token:</strong>{' '}
            Token akses disimpan pada <code className="font-semibold">localStorage</code> browser agar sesi bertahan saat halaman dimuat ulang. Penyimpanan ini rentan terhadap XSS apabila terdapat celah skrip, sehingga wajib dihindari penyisipan HTML mentah. Saat token kedaluwarsa (respons 401 dari API) atau tombol Keluar ditekan, sesi dihapus otomatis dan pengguna diarahkan kembali ke halaman ini.
          </p>
        </div>
      </div>
    </section>
  );
}
