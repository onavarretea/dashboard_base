import { ChartData } from "../interfaces/chart-data";
import { roundNumber } from "./round-number";

export function formatChartData({ x, y }: ChartData): ChartData {
  return { x: new Date(x).toISOString().slice(0, 10), y: roundNumber(y, 2) };
}
