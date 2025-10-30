export function calculatePastDate(numberOfDays: number) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  today.setUTCDate(today.getUTCDate() - numberOfDays);
  
  return today.toISOString().slice(0, 10);
}
