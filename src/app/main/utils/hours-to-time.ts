export function hoursToTime(floatHours: number): string {
  const hours = Math.floor(floatHours);
  const minutes = Math.round((floatHours - hours) * 60);

  return `${hours}h ${minutes}m`;
}