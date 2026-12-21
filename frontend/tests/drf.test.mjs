import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadPublic, request, ApiError } from '../src/services/drf.ts';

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
