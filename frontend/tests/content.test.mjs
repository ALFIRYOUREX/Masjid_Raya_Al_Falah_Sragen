import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { INITIAL_SITE_DATA as site } from '../src/data/initialData.ts';
import { ArticleDetailPage } from '../src/pages/ArticleDetailPage.tsx';
import { ContactPage } from '../src/pages/ContactPage.tsx';
import { Footer } from '../src/components/Footer.tsx';
import { ServiceDetailPage } from '../src/pages/ServiceDetailPage.tsx';
import { refreshCovers, upgradeLocal } from '../src/data/upgradeLocal.ts';
import { agendaSchedule } from '../src/utils/agenda.ts';

test('The contact page and footer link to the same official email for new and returning visitors', () => {
  const email = 'masjidrayaalfalahsragen@gmail.com';
  const saved = { profile: { ...site.profile, email: 'sekretariat@alfalahsragen.id' } };
  for (const { profile } of [site, upgradeLocal(saved), refreshCovers(saved)]) {
    assert.equal(profile.email, email);
    for (const component of [ContactPage, Footer]) {
      const html = renderToStaticMarkup(createElement(component, { profile }));
      assert.ok(html.includes(`href="mailto:${email}"`));
      assert.ok(html.includes(`>${email}</a>`));
      assert.ok(!html.includes(saved.profile.email));
    }
  }
});

test('Contact links open the mosque accounts for new, v2 and v3 visitors', () => {
  const custom = { label: 'Instagram', handle: '@custom', url: 'https://www.instagram.com/custom/' };
  const saved = { profile: { socials: [
    custom,
    { label: 'YouTube', url: 'https://youtube.com' },
    { label: 'Facebook', url: 'https://facebook.com' },
  ] } };
  const restored = [upgradeLocal(saved), refreshCovers(saved)];
  for (const data of restored) assert.deepEqual(data.profile.socials[0], custom);
  for (const { profile } of [site, ...restored]) {
    const html = renderToStaticMarkup(createElement(ContactPage, { profile }));
    assert.ok(html.includes('href="https://www.youtube.com/@MasjidRayaAlFalah" target="_blank"'));
    assert.ok(html.includes('href="https://www.facebook.com/masjidrayaalfalah" target="_blank"'));
    assert.ok(html.includes('@MasjidRayaAlFalah'));
    assert.ok(html.includes('@masjidrayaalfalah<'));
  }
});

test('Published local content has a source and a local file for every image', () => {
  for (const section of ['articles', 'agendas', 'programs', 'facilities', 'gallery']) {
    const items = site[section];
    assert.equal(new Set(items.map(item => item.id)).size, items.length);
    for (const item of items) {
      assert.equal(new URL(item.source.url).protocol, 'https:');
      assert.ok(item.source.label);
      if (item.id === 'fasilitas-jamaah') assert.equal(item.image, undefined);
      else assert.ok(item.image && existsSync(new URL('../public' + item.image, import.meta.url)), item.id);
    }
  }
  assert.ok(site.articles.filter(a => a.status === 'terbit').length > 6);
  for (const items of [site.articles, site.programs]) {
    assert.equal(new Set(items.map(item => item.slug)).size, items.length);
  }
});

test('An announced event leaves upcoming at the WIB start time', () => {
  const scheduled = time => agendaSchedule(site.agendas, new Date(time));
  const before = scheduled('2026-12-25T20:59:59Z');
  assert.equal(before.upcoming[0].id, 'acara-lari');
  assert.equal(before.past[0].id, 'acara-bazar');
  const after = scheduled('2026-12-25T21:00:00Z');
  assert.equal(after.past[0].id, 'acara-lari');
  assert.ok(!after.upcoming.some(a => a.id === 'acara-lari'));
  assert.ok(!after.past.some(a => a.weekdays));
});

test('Weekly estimates use WIB, skip past times and never alter stored rows', () => {
  const schedule = time => agendaSchedule(site.agendas, new Date(time)).upcoming;
  const nextNight = time => schedule(time).find(a => a.id === 'rutin-malam').isoDate;
  assert.equal(nextNight('2026-12-31T19:59:59+07:00'), '2026-12-31');
  assert.equal(nextNight('2026-12-31T20:00:00+07:00'), '2027-01-04');
  const next = schedule('2026-12-29T10:00:00+07:00');
  assert.ok(next.length >= 3);
  assert.ok(next.every(a => a.weekdays && a.isoDate >= '2026-12-29'));
  assert.ok(site.agendas.filter(a => a.weekdays).every(a => a.isoDate === ''));
});

test('Respect explicit remote agenda filters even on the same date', () => {
  const past = {id: 'one', isoDate: '2026-12-25', upcoming: false};
  const future = {id: 'two', isoDate: '2026-12-25', upcoming: true};
  assert.deepEqual(agendaSchedule([past, future], new Date('2026-12-25T08:00Z')),
    {past: [past], upcoming: [future]});
});

test('Upgrade of stored v2 samples keeps messages, profile, management and added entries', () => {
  const old = {profile: {stats: [{value: 'local'}], socials: site.profile.socials, email: 'custom@example.org'}, messages: [{id:'sample'}], takmir: [{id:'local'}],
    articles: [{id:'art-5'}, {id:'art-1234567'}], programs: [{id:'prg-1'}],
    agendas: [{id:'agd-6'}], facilities: [{id:'fac-7'}], gallery: [{id:'gal-8'}, {id:'gal-1234567'}]};
  const next = upgradeLocal(old);
  for (const k of ['messages', 'profile', 'takmir']) assert.deepEqual(next[k], old[k]);
  for (const k of ['articles', 'programs', 'agendas', 'facilities', 'gallery']) {
    assert.ok(!next[k].some(x => x.id === old[k][0].id));
    assert.ok(next[k].some(x => x.id === site[k][0].id));
  }
  assert.equal(next.articles[0].id, 'art-1234567');
  assert.equal(next.gallery[0].id, 'gal-1234567');
});

test('News, service and agenda covers are specific to the subject', () => {
  const byTopic = {
    'makan-siang': ['layanan-makan'],
    'ahad': ['layanan-ahad', 'rutin-ahad'],
    'malam': ['layanan-malam', 'rutin-malam'],
    'shubuh-quran': ['layanan-quran'],
    'buka-puasa': ['layanan-berbuka'],
    'umkm': ['layanan-umkm', 'rutin-umkm'],
    'muslimah': ['layanan-muslimah', 'rutin-muslimah'],
    'ramadhan-fest': ['layanan-ramadhan', 'berita-ramadhan'],
    'al-fajr-run': ['berita-lari', 'acara-lari'],
    'bazar-durian': ['berita-bazar', 'acara-bazar'],
    'bakti-sosial': ['berita-kesehatan', 'acara-kesehatan'],
    'kelas-baca': ['berita-kelas'],
    'kajian-pekanan': ['berita-malam'],
    'jadwal': ['berita-jadwal'],
  };
  const entries = [...site.articles, ...site.agendas, ...site.programs];
  for (const [topic, ids] of Object.entries(byTopic)) {
    for (const id of ids) assert.equal(entries.find(item => item.id === id)?.image, '/alfalah/poster/' + topic + '.webp', id);
  }
});

test('Detail pages display a single uncropped poster without a blurred copy', () => {
  const article = site.articles.find(item => item.id === 'berita-ramadhan');
  const program = site.programs.find(item => item.id === 'layanan-ramadhan');
  for (const page of [
    createElement(ArticleDetailPage, { article, relatedArticles: [] }),
    createElement(ServiceDetailPage, { program, otherPrograms: [] }),
  ]) {
    const html = renderToStaticMarkup(page);
    const posters = html.match(/<img[^>]+ramadhan-fest\.webp[^>]*>/g) ?? [];
    assert.equal(posters.length, 1);
    assert.match(posters[0], /object-contain/);
    assert.doesNotMatch(posters[0], /object-cover/);
  }
});

test('Refreshing stored covers preserves custom media, edits and deletions', () => {
  const saved = {
    articles: [
      {id: 'berita-lari', title: 'Edited title', image: '/alfalah/fasad.webp'},
      {id: 'berita-bazar', image: 'data:image/webp;base64,test'},
      {id: 'art-100', image: '/alfalah/fasad.webp'},
    ],
    facilities: [{id: 'fasilitas-jamaah', image: '/alfalah/papan-nama.webp'}],
  };
  const next = refreshCovers(saved);
  assert.deepEqual(next.articles[0], {...saved.articles[0], image: '/alfalah/poster/al-fajr-run.webp'});
  assert.deepEqual(next.articles.slice(1), saved.articles.slice(1));
  assert.equal(next.facilities[0].image, undefined);
  assert.deepEqual(refreshCovers(next), next);
});
