import { useEffect, useRef, useState, type FormEvent } from 'react';
import type { ArticleItem, AuthSession, ContactMessage } from '../types';
import { allRows, ApiError, article, message, request } from '../services/drf';
import { wibDay } from '../utils/wib';
import { LoadingState } from '../components/StatusStates';

type Props = { session: AuthSession; onLogout: (expired?: boolean) => void };
const input = 'block w-full mt-1 border border-line-strong rounded-md p-3 bg-surface text-sm';
const button =
  'px-4 py-2 rounded-md bg-[#14533C] text-white text-sm disabled:opacity-50 cursor-pointer';

export function RemoteAdmin({ session, onLogout }: Props) {
  const [news, setNews] = useState<ArticleItem[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [editing, setEditing] = useState<ArticleItem>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [revision, setRevision] = useState(0);
  const [busy, setBusy] = useState(false);
  const errorRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (error) errorRef.current?.scrollIntoView({ block: 'center' });
  }, [error]);
  const token = session.accessToken;
  const [controller] = useState(() => new AbortController());
  useEffect(() => () => controller.abort(), [controller]);

  function failure(e: unknown) {
    if (e instanceof ApiError && e.status === 401) {
      onLogout(true);
      return;
    }
    setError(e instanceof ApiError ? e.message : 'Server tidak dapat dijangkau. Coba lagi.');
  }

  useEffect(() => {
    const pending = new AbortController();
    setLoading(true);
    setError('');
    Promise.all([
      allRows('kelola/berita/', pending.signal, token),
      allRows('kelola/pesan/', pending.signal, token),
    ])
      .then(([items, inbox]) => {
        if (pending.signal.aborted) return;
        setNews(items.map(article));
        setMessages(inbox.map(message));
      })
      .catch((e) => {
        if (!pending.signal.aborted) failure(e);
      })
      .finally(() => {
        if (!pending.signal.aborted) setLoading(false);
      });
    return () => pending.abort();
  }, [token, revision]);

  async function mutate(path: string, init: RequestInit, success: string, done?: () => void) {
    if (busy) return;
    setBusy(true);
    setError('');
    setNotice('');
    try {
      await request('kelola/' + path, controller.signal, token, init);
      if (!controller.signal.aborted) {
        done?.();
        setNotice(success);
        setRevision((n) => n + 1);
      }
    } catch (e) {
      if (!controller.signal.aborted) failure(e);
    } finally {
      setBusy(false);
    }
  }

  function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const body = new FormData(form);
    setNotice('');
    const textFields = ['judul', 'ringkasan', 'isi'];
    if (textFields.some((field) => !String(body.get(field) ?? '').trim())) {
      setError('Judul, ringkasan dan isi wajib diisi.');
      return;
    }
    const file = body.get('gambar_sampul');
    if (file instanceof File && file.name) {
      if (
        !file.size || file.size > 4 * 1024 * 1024 ||
        !['image/png', 'image/jpeg', 'image/webp'].includes(file.type)
      ) {
        setError('Gunakan gambar JPG, PNG, atau WebP dengan ukuran maksimal 4 MiB.');
        return;
      }
    } else body.delete('gambar_sampul');
    void mutate(
      editing ? 'berita/' + editing.id + '/' : 'berita/',
      { method: editing ? 'PATCH' : 'POST', body },
      'Berita tersimpan di server.',
      () => {
        form.reset();
        setEditing(undefined);
      },
    );
  }

  return (
    <section className="max-w-6xl mx-auto px-5 py-10 space-y-7">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-serif text-4xl text-link">Dashboard pengurus</h1>
        <button className={button} onClick={() => onLogout()}>
          Keluar
        </button>
      </div>
      {notice && (
        <p role="status" className="text-link">
          {notice}
        </p>
      )}
      {error && (
        <div ref={errorRef} role="alert" className="p-4 bg-danger-soft text-danger wrap-anywhere">
          {error}
          <button className="ml-4 underline" onClick={() => setRevision((n) => n + 1)}>
            Muat ulang data
          </button>
        </div>
      )}
      {loading && <LoadingState />}
      <fieldset disabled={busy || loading} className="min-w-0 space-y-8">
        <form
          key={editing?.id || 'new'}
          onSubmit={save}
          id="editor"
          className="scroll-mt-20 bg-surface border border-line rounded-xl p-5 space-y-4"
        >
          <h2 className="text-2xl font-serif">{editing ? 'Ubah berita' : 'Tambah berita'}</h2>
          <label className="block">
            Judul
            <input className={input} name="judul" maxLength={220} required defaultValue={editing?.title} />
          </label>
          <label className="block">
            Ringkasan
            <textarea className={input} name="ringkasan" maxLength={400} required defaultValue={editing?.summary} />
          </label>
          <label className="block">
            Isi berita
            <textarea
              className={input}
              rows={5}
              name="isi"
              minLength={20}
              required
              defaultValue={editing?.content.join('\n')}
            />
          </label>
          <div className="grid gap-4 md:grid-cols-2">
            <label>
              Tanggal terbit
              <input
                className={input}
                type="date"
                required
                name="tanggal_terbit"
                defaultValue={editing?.isoDate || wibDay()}
              />
            </label>
            <label>
              Status
              <select className={input} name="status" defaultValue={editing?.status || 'draf'}>
                <option value="draf">Draf</option>
                <option value="terbit">Terbit</option>
              </select>
            </label>
          </div>
          {editing?.image && (
            <img src={editing.image} alt="Sampul saat ini" className="w-40 rounded" />
          )}
          <label className="block">
            Gambar sampul (maksimal 4 MiB)
            <input
              className={input}
              type="file"
              name="gambar_sampul"
              accept="image/png,image/jpeg,image/webp"
              required={!editing}
            />
          </label>
          <button className={button}>{busy ? 'Memproses…' : 'Simpan berita'}</button>
          {editing && (
            <button type="button" className="ml-4 underline" onClick={() => setEditing(undefined)}>
              Batal
            </button>
          )}
        </form>
        <div className="min-w-0">
          <table className="w-full text-left text-sm max-sm:block">
            <caption className="text-left font-serif text-2xl mb-3 max-sm:block">
              Semua berita ({news.length})
            </caption>
            <thead className="bg-[#14533C] text-white max-sm:sr-only">
              <tr>
                {['Judul', 'Status', 'Tanggal', 'Tindakan'].map((t) => (
                  <th className="p-3" key={t}>
                    {t}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="max-sm:grid max-sm:gap-3">
              {news.map((a) => (
                <tr key={a.id} className="border-b border-line max-sm:grid max-sm:grid-cols-[auto_1fr] max-sm:gap-x-3 max-sm:gap-y-2 max-sm:rounded-xl max-sm:border max-sm:bg-surface max-sm:p-4">
                  <td className="p-3 wrap-anywhere max-sm:col-span-2 max-sm:p-0 max-sm:font-semibold">{a.title}</td>
                  <td className="capitalize">{a.status}</td>
                  <td className="max-sm:text-ink-muted">{a.date}</td>
                  <td className="max-sm:col-span-2 max-sm:flex max-sm:gap-3 max-sm:border-t max-sm:border-line max-sm:pt-1">
                    <button
                      className="min-h-11 px-3 underline"
                      onClick={() => {
                        setEditing(a);
                        document.getElementById('editor')?.scrollIntoView();
                      }}
                    >
                      Ubah
                    </button>
                    <button
                      className="min-h-11 px-3 text-danger underline"
                      onClick={() => {
                        if (window.confirm('Hapus berita “' + a.title + '”?'))
                          void mutate(
                            'berita/' + a.id + '/',
                            { method: 'DELETE' },
                            'Berita dihapus.',
                            () => {
                              if (editing?.id === a.id) setEditing(undefined);
                            },
                          );
                      }}
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h2 className="font-serif text-2xl">
          Pesan masuk ({messages.filter((m) => !m.isRead).length} belum dibaca)
        </h2>
        {messages.map((m) => (
          <article key={m.id} className="bg-surface p-5 rounded-xl space-y-3 wrap-anywhere">
            <h3 className="font-bold">
              {m.subject} · {m.isRead ? 'Dibaca' : 'Belum dibaca'}
            </h3>
            <p className="text-sm">
              {m.name} · {m.email} · {m.createdAt}
            </p>
            <p>{m.body}</p>
            {!m.isRead && (
              <button
                className={button}
                onClick={() =>
                  void mutate(
                    'pesan/' + m.id + '/',
                    {
                      method: 'PATCH',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({ sudah_dibaca: true }),
                    },
                    'Pesan ditandai sudah dibaca.',
                  )
                }
              >
                Tandai sudah dibaca
              </button>
            )}
          </article>
        ))}
      </fieldset>
    </section>
  );
}
