export function roundNumber(number: number, decimals: number): number {
  if (decimals <= 0) {
    return Math.round(number);
  } else {
    const multiplier = Math.pow(10, decimals);
    return Math.round((number + Number.EPSILON) * multiplier) / multiplier;
  }
}