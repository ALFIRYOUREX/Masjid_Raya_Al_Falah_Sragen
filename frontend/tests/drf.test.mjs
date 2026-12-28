import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalizeApiBase } from '../src/services/api.ts';
import { loadPublic, request, ApiError, allRows } from '../src/services/drf.ts';

test('The contact page keeps mosque social links when using the API', async (t) => {
  t.mock.method(globalThis, 'fetch', async (url) =>
    Response.json(url === '/api/profil/' ? { nama: 'Profil uji' } : []));
  const { profile } = await loadPublic({ name: 'kontak' }, new AbortController().signal);
  assert.equal(profile.name, 'Profil uji');
  assert.equal(profile.email, 'masjidrayaalfalahsragen@gmail.com');
  const links = Object.fromEntries(profile.socials.map(s => [s.label, s.url]));
  assert.equal(links.YouTube, 'https://www.youtube.com/@MasjidRayaAlFalah');
  assert.equal(links.Facebook, 'https://www.facebook.com/masjidrayaalfalah');
});

test('The API can supply a new contact address without restoring the old placeholder', async (t) => {
  let email = 'sekretariat@alfalahsragen.id';
  t.mock.method(globalThis, 'fetch', async (url) =>
    Response.json(url === '/api/profil/' ? { email } : []));
  const contact = async () => (await loadPublic({ name: 'kontak' }, new AbortController().signal)).profile;
  assert.equal((await contact()).email, 'masjidrayaalfalahsragen@gmail.com');
  email = 'custom@example.org';
  assert.equal((await contact()).email, email);
});

test('DRF search preserves the server count and requests page 2', async (t) => {
  const urls = [];
  t.mock.method(globalThis, 'fetch', async (url) => {
    urls.push(url);
    if (url === '/api/profil/') return Response.json({ nama: 'Profil uji', misi: 'A\nB' });
    if (url === '/api/tautan/') return Response.json([]);
    return Response.json({ count: 7, results: [{ id: 7, judul: 'Hasil 7', slug: 'hasil' }] });
  });
  const data = await loadPublic(
    { name: 'berita', q: 'kabar baru', page: 2 },
    new AbortController().signal,
  );
  assert.ok(urls.includes('/api/berita/?page=2&search=kabar+baru'));
  assert.equal(data.articleCount, 7);
  assert.equal(data.articles[0].title, 'Hasil 7');
  assert.deepEqual(data.profile.missions, ['A', 'B']);
});

test('Detail 404 overrides a stale public list', async (t) => {
  t.mock.method(globalThis, 'fetch', async (url) => {
    if (url === '/api/layanan/hilang/') return Response.json({}, { status: 404 });
    if (url === '/api/layanan/') return Response.json([{ id: 1, slug: 'hilang' }]);
    return Response.json(url === '/api/profil/' ? {} : []);
  });
  const data = await loadPublic(
    { name: 'layanan-detail', slug: 'hilang' },
    new AbortController().signal,
  );
  assert.deepEqual(data.programs, []);
});

test('Dashboard forwards bearer token, leaves multipart boundary to browser and exposes 401', async (t) => {
  const form = new FormData();
  form.append('gambar_sampul', new Blob(['test']), 'test.jpg');
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    assert.equal(url, '/api/kelola/berita/');
    assert.equal(options.headers.get('Authorization'), 'Bearer demo');
    assert.equal(options.headers.has('Content-Type'), false);
    assert.equal(options.body, form);
    return Response.json({}, { status: 401 });
  });
  await assert.rejects(
    request('kelola/berita/', new AbortController().signal, 'demo', { method: 'POST', body: form }),
    (e) => e instanceof ApiError && e.status === 401,
  );
});

test('API origin accepts a pasted /api/ suffix and preserves the nginx proxy', () => {
  assert.equal(normalizeApiBase(' https://example.org/api/ '), 'https://example.org');
  assert.equal(normalizeApiBase('https://example.org/'), 'https://example.org');
  assert.equal(normalizeApiBase(''), '');
});

test('SPA HTML is never accepted as Django data', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => new Response('<html></html>', {
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  }));
  await assert.rejects(request('profil/', new AbortController().signal), /VITE_API_URL/);
});

test('Pagination through the proxy reuses only the next query string', async (t) => {
  const urls = [];
  t.mock.method(globalThis, 'fetch', async (url) => {
    urls.push(url);
    return Response.json(urls.length === 1
      ? { results: [{ id: 1 }], next: 'https://example.org/api/pengurus/?page=2' }
      : { results: [{ id: 2 }], next: null });
  });
  assert.deepEqual(await allRows('pengurus/', new AbortController().signal), [{ id: 1 }, { id: 2 }]);
  assert.deepEqual(urls, ['/api/pengurus/', '/api/pengurus/?page=2']);
});
