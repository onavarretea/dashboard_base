export function getYesterday(): Date {
  const yesterday = new Date();
  yesterday.setUTCDate(yesterday.getUTCDate() - 1);
  yesterday.setHours(0, 0, 0, 0);

  return yesterday;
}
