import { KPIVariable } from "app/main/enums/kpi-variable";
import { KpiVariables } from "app/main/interfaces/kpi-variables";


export const kpiGoals: KpiVariables<number> = {
  [KPIVariable.DISPONIBILITY]: 90,
  [KPIVariable.USAGE]: 90,
  [KPIVariable.TMEF]: 70,
  [KPIVariable.TMPR]: 4,
}
