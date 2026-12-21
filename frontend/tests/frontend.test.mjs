// Run with node --import tsx --test tests/frontend.test.mjs
import assert from 'node:assert/strict';
import test from 'node:test';
import { parseRoute } from '../src/router.ts';
import { wibDay } from '../src/utils/wib.ts';
import { calculateSragenPrayerTimes, getNextPrayerInfo } from '../src/utils/prayerTimes.ts';

test('Malformed detail links show 404 while valid slugs still work', () => {
  for (const section of ['berita', 'layanan']) {
    assert.equal(parseRoute('/' + section + '/%', '').name, 'not-found');
    assert.equal(parseRoute('/' + section + '/kajian', '').slug, 'kajian');
  }
});

test('The agenda and schedule roll over at midnight in Sragen', () => {
  const before = new Date('2026-12-20T16:59:59Z');
  const after = new Date('2026-12-20T17:00:00Z');
  assert.equal(wibDay(before), '2026-12-20');
  assert.equal(wibDay(after), '2026-12-21');
  assert.match(calculateSragenPrayerTimes(after).dateLabel, /21 Desember 2026/);
});

test('Countdown uses WIB and the next day’s Fajr after Isha', () => {
  const today = [{key: 'Fajr', label: 'Subuh', time: '04:15'}];
  const tomorrow = [{...today[0], time: '04:17'}];
  const countdown = time => getNextPrayerInfo(today, new Date(time), tomorrow).countdown;
  assert.equal(countdown('2026-12-21T04:00:00+07:00'), '00:15:00');
  assert.equal(countdown('2026-12-21T23:00:00+07:00'), '05:17:00');
});
