import { kpiGoals } from "app/main/apps/constants/kpi-goals";
import { KPIVariable } from "app/main/enums/kpi-variable";
import { kpiGoalsPerArea } from "../apps/constants/kpi-goals/kpi-goals-per-area";
import { KpiVariables } from "../interfaces/kpi-variables";


export function getKpiDelta(kpi: KPIVariable, value: number, customGoal?: number): number {
  const goal = customGoal || kpiGoals[kpi];
  switch (kpi) {
    case KPIVariable.DISPONIBILITY:
    case KPIVariable.USAGE:
    case KPIVariable.TMEF:
      return value - goal;
    case KPIVariable.TMPR:
      return goal - value;
    default:
      console.error(`Invalid KPI for delta; ${kpi}`);
      return 0;
  }
}

export function getKpiDeltaForArea(area: string | any, kpi: KPIVariable, value: number): number {
  console.log('getKpiDeltaForArea area', area);
  const variables: KpiVariables<number> | {} = kpiGoalsPerArea[area];
  const goal: number | undefined = variables[kpi];
  return getKpiDelta(kpi, value, goal);
}
