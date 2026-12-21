import { wibClock, wibDay } from './wib';
import { PrayerScheduleResult, PrayerTimeEntry } from '../types';

const SRAGEN_LAT = -7.4272;
const SRAGEN_LNG = 111.0218;
const TIMEZONE_OFFSET = 7; // WIB UTC+7

function deg2rad(deg: number): number {
  return (deg * Math.PI) / 180;
}

function rad2deg(rad: number): number {
  return (rad * 180) / Math.PI;
}

function fixAngle(angle: number): number {
  return angle - 360 * Math.floor(angle / 360);
}

function fixHour(hour: number): number {
  return hour - 24 * Math.floor(hour / 24);
}

function formatHour(hourValue: number): string {
  const normalized = fixHour(hourValue + 0.5 / 60);
  const hours = Math.floor(normalized);
  const minutes = Math.floor((normalized - hours) * 60);
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
}

/**
 * Kemenag RI standard calculation fallback (Fajr 20°, Isha 18°, +2 min safety ihtiyat).
 * Used immediately before API resolves and whenever offline.
 */
export function calculateSragenPrayerTimes(date: Date = new Date()): PrayerScheduleResult {
  const [year, month, day] = wibDay(date).split('-').map(Number);

  let y = year;
  let m = month;
  if (m <= 2) {
    y -= 1;
    m += 12;
  }
  const A = Math.floor(y / 100);
  const B = 2 - A + Math.floor(A / 4);
  const JD =
    Math.floor(365.25 * (y + 4716)) +
    Math.floor(30.6001 * (m + 1)) +
    day +
    B -
    1524.5;

  const D = JD - 2451545.0;
  const g = fixAngle(357.529 + 0.98560028 * D);
  const q = fixAngle(280.459 + 0.98564736 * D);
  const L = fixAngle(q + 1.915 * Math.sin(deg2rad(g)) + 0.02 * Math.sin(deg2rad(2 * g)));
  const e = 23.439 - 0.00000036 * D;
  const RA = rad2deg(Math.atan2(Math.cos(deg2rad(e)) * Math.sin(deg2rad(L)), Math.cos(deg2rad(L)))) / 15;
  const decl = rad2deg(Math.asin(Math.sin(deg2rad(e)) * Math.sin(deg2rad(L))));
  const eqt = q / 15 - fixHour(RA);

  const noon = fixHour(12 + TIMEZONE_OFFSET - SRAGEN_LNG / 15 - eqt);

  const sunAngleTime = (angle: number): number => {
    const cosH =
      (-Math.sin(deg2rad(angle)) - Math.sin(deg2rad(SRAGEN_LAT)) * Math.sin(deg2rad(decl))) /
      (Math.cos(deg2rad(SRAGEN_LAT)) * Math.cos(deg2rad(decl)));
    const clamped = Math.max(-1, Math.min(1, cosH));
    return rad2deg(Math.acos(clamped)) / 15;
  };

  const asrAngle = -rad2deg(
    Math.atan(1 / (1 + Math.tan(Math.abs(deg2rad(SRAGEN_LAT - decl)))))
  );

  const ihtiyat = 2 / 60;
  const fajr = noon - sunAngleTime(20) + ihtiyat;
  const imsak = fajr - 10 / 60;
  const sunrise = noon - sunAngleTime(0.833) - ihtiyat;
  const dhuhr = noon + ihtiyat;
  const asr = noon + sunAngleTime(asrAngle) + ihtiyat;
  const maghrib = noon + sunAngleTime(0.833) + ihtiyat;
  const isha = noon + sunAngleTime(18) + ihtiyat;

  const entries: PrayerTimeEntry[] = [
    { key: 'Imsak', label: 'Imsak', time: formatHour(imsak) },
    { key: 'Fajr', label: 'Subuh', time: formatHour(fajr) },
    { key: 'Sunrise', label: 'Terbit', time: formatHour(sunrise) },
    { key: 'Dhuhr', label: 'Dzuhur', time: formatHour(dhuhr) },
    { key: 'Asr', label: 'Ashar', time: formatHour(asr) },
    { key: 'Maghrib', label: 'Maghrib', time: formatHour(maghrib) },
    { key: 'Isha', label: 'Isya', time: formatHour(isha) },
  ];

  const dateLabel = new Intl.DateTimeFormat('id-ID', {
    timeZone: 'Asia/Jakarta',
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);

  let hijriLabel = 'Kalender Hijriah';
  try {
    hijriLabel = new Intl.DateTimeFormat('id-ID-u-ca-islamic', {
      timeZone: 'Asia/Jakarta',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(date);
  } catch {
    hijriLabel = 'Standar Kemenag RI';
  }

  return {
    dateLabel,
    hijriLabel,
    sourceLabel: 'Kab. Sragen · WIB (Standar Kemenag RI)',
    entries,
  };
}

export async function fetchSragenPrayerTimes(
  date: Date = new Date()
): Promise<PrayerScheduleResult> {
  const fallback = calculateSragenPrayerTimes(date);
  const [yyyy, mm, dd] = wibDay(date).split('-');

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 3500);
    const res = await fetch(
      `https://api.aladhan.com/v1/timings/${dd}-${mm}-${yyyy}?latitude=${SRAGEN_LAT}&longitude=${SRAGEN_LNG}&method=20`,
      { signal: controller.signal }
    );
    clearTimeout(timeout);
    if (!res.ok) return fallback;

    const json = await res.json();
    const t = json?.data?.timings;
    const h = json?.data?.date?.hijri;
    if (!t?.Fajr || !t?.Dhuhr || !t?.Asr || !t?.Maghrib || !t?.Isha) {
      return fallback;
    }

    const clean = (val: string) => val.split(' ')[0].slice(0, 5);
    const hijriLabel = h?.day
      ? `${h.day} ${h.month?.en ?? ''} ${h.year} H`
      : fallback.hijriLabel;

    return {
      dateLabel: fallback.dateLabel,
      hijriLabel,
      sourceLabel: 'Kab. Sragen · WIB (Kemenag RI)',
      entries: [
        { key: 'Imsak', label: 'Imsak', time: clean(t.Imsak || fallback.entries[0].time) },
        { key: 'Fajr', label: 'Subuh', time: clean(t.Fajr) },
        { key: 'Sunrise', label: 'Terbit', time: clean(t.Sunrise || fallback.entries[2].time) },
        { key: 'Dhuhr', label: 'Dzuhur', time: clean(t.Dhuhr) },
        { key: 'Asr', label: 'Ashar', time: clean(t.Asr) },
        { key: 'Maghrib', label: 'Maghrib', time: clean(t.Maghrib) },
        { key: 'Isha', label: 'Isya', time: clean(t.Isha) },
      ],
    };
  } catch {
    return fallback;
  }
}

export function getNextPrayerInfo(
  entries: PrayerTimeEntry[],
  now: Date,
  tomorrow?: PrayerTimeEntry[]
): { nextKey: PrayerTimeEntry['key']; nextLabel: string; nextTime: string; countdown: string } {
  const obligatory: PrayerTimeEntry[] = entries.filter((e) =>
    ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'].includes(e.key)
  );
  const local = wibClock(now);
  const currentSec = local.getUTCHours() * 3600 + local.getUTCMinutes() * 60 + local.getUTCSeconds();

  for (const item of obligatory) {
    const [hh, mm] = item.time.split(':').map(Number);
    const targetSec = hh * 3600 + mm * 60;
    if (targetSec > currentSec) {
      const diff = targetSec - currentSec;
      return {
        nextKey: item.key,
        nextLabel: item.label,
        nextTime: item.time,
        countdown: formatCountdown(diff),
      };
    }
  }

  const fajr = tomorrow?.find((entry) => entry.key === 'Fajr') || obligatory[0] || entries[1];
  const [hh, mm] = fajr.time.split(':').map(Number);
  const diff = 24 * 3600 - currentSec + (hh * 3600 + mm * 60);
  return {
    nextKey: fajr.key,
    nextLabel: fajr.label,
    nextTime: fajr.time,
    countdown: formatCountdown(diff),
  };
}

function formatCountdown(totalSeconds: number): string {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}
