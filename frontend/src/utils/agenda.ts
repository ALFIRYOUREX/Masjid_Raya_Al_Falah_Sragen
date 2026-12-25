import type { AgendaItem } from '../types';
import { wibClock } from './wib';

const label = new Intl.DateTimeFormat('id-ID', {
  timeZone: 'UTC', dateStyle: 'full',
});

// Project only the next slot of each weekly schedule. Never invent past attendance.
export function agendaSchedule(agendas: AgendaItem[], now: Date) {
  const clock = wibClock(now);
  const today = clock.toISOString().slice(0, 10);
  const minute = clock.toISOString().slice(11, 16);
  const upcoming: AgendaItem[] = [];
  const past: AgendaItem[] = [];

  for (const item of agendas) {
    if (item.weekdays?.length) {
      const day = new Date(clock);
      // When only a weekday is published, show the next full day.
      if (!item.startTime || minute >= item.startTime) day.setUTCDate(day.getUTCDate() + 1);
      for (let offset = 0; offset < 7; offset++) {
        if (item.weekdays.includes(day.getUTCDay())) {
          upcoming.push({
            ...item,
            dateLabel: label.format(day).replace('Minggu', 'Ahad'),
            isoDate: day.toISOString().slice(0, 10),
          });
          break;
        }
        day.setUTCDate(day.getUTCDate() + 1);
      }
      continue;
    }

    const lastDay = item.endDate ?? item.isoDate;
    const pending = lastDay > today || (lastDay === today && (!item.startTime || minute < item.startTime));
    // Remote lists are already filtered by DRF.
    if (item.upcoming ?? pending) upcoming.push(item);
    else past.push(item);
  }

  const byStart = (a: AgendaItem, b: AgendaItem) =>
    a.isoDate.localeCompare(b.isoDate) || (a.startTime ?? '24:00').localeCompare(b.startTime ?? '24:00');
  return { upcoming: upcoming.sort(byStart), past: past.sort((a, b) => byStart(b, a)) };
}
