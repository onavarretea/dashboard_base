export function getLastDateBasedOnDay(day: string) {
  const daysOfWeekAbbrev = ['Dom', 'Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab'];
  const daysOfWeekFull = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  const today = new Date();
  const currentDay = today.getDay();
  const targetDayIndex = daysOfWeekAbbrev.indexOf(day);

  if (targetDayIndex === -1) return '';

  let daysToSubtract = (currentDay - targetDayIndex + 7) % 7;

  if (currentDay === targetDayIndex) {
    daysToSubtract += 7;
  }

  today.setDate(today.getDate() - daysToSubtract);

  const month = today.toLocaleString('es-ES', { month: 'long' });
  const date = today.getDate();

  return `${daysOfWeekFull[targetDayIndex]} ${date} de ${month}`;
}
