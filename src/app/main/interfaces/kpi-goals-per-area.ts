import { KpiVariables } from "./kpi-variables";

export type KPIGoalsPerArea = Partial<{
  [K in any]: KpiVariables<number>;
}>
