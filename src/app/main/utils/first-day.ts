// export function firstDayOfMonth(date = new Date()) {
//   date.setHours(0, 0, 0, 0);
//   date.setUTCDate(1);

//   return date.toISOString().slice(0, 10);
// }

export function firstDayOfMonth(date = new Date()): string {
  date.setHours(0, 0, 0, 0);
  const currentDate = new Date();
  if (date.getUTCDate() === 1 && currentDate.getDate() === 1) {
    date.setUTCMonth(date.getUTCMonth() - 1);
  }
  date.setUTCDate(1);
  console.log('firstDayOfMonth', date.toISOString().slice(0, 10));
  return date.toISOString().slice(0, 10);
}


export function firstDayOfNthMonth(months = 0): string {
  const today = new Date();
  today.setMonth(today.getMonth() - months);

  return firstDayOfMonth(today);
}

export function firstDayOfWeek(date = new Date()): string {
  const day = date.getDay();
  const diff = (day - 1 + 7) % 7;
  date.setHours(0, 0, 0, 0);
  date.setUTCDate(date.getDate() - diff);

  return date.toISOString().slice(0, 10);
}

export function firstDayOfNthWeek(weeks = 0): string {
  const date = new Date();
  const millisecondsPerDay = 24 * 60 * 60 * 1000;
  const daysPerWeek = 7;
  const targetDate = new Date(date.getTime() - (daysPerWeek * weeks * millisecondsPerDay));

  return firstDayOfWeek(targetDate);
}
