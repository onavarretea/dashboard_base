import { KPIVariable } from "../enums/kpi-variable";
import { KPIData } from "../interfaces/kpi-data";
import { getKpiDelta } from "./kpi-delta";
import { roundNumber } from "./round-number";

export function formatKPIData(kpi: KPIVariable, kpiValue: number): KPIData {
  const value = roundNumber(kpiValue, 2);
  const delta = getKpiDelta(kpi, value);
  return {
    value,
    delta,
  };
}
