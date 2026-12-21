// Sragen uses UTC+7 throughout the year. Read UTC fields after shifting
// the instant so the device's time zone never changes the calendar day.
export function wibClock(date: Date) {
  return new Date(date.getTime() + 7 * 60 * 60 * 1000);
}

export function wibDay(date = new Date()) {
  return wibClock(date).toISOString().slice(0, 10);
}
