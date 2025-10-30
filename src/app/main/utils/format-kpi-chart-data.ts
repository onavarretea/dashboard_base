import { roundNumber } from "./round-number";

export function formatKpiChartData(kpi: number, date: string) {
  const days = ["Dom", "Lun", "Mar", "Mie", "Jue", "Vie", "Sab"];
  const dateObj = new Date(date);
  const x = days[dateObj.getUTCDay()];
  const y = roundNumber(kpi, 2);
  return {
    x,
    y,
  };
}
