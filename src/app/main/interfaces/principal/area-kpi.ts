import { KpiVariables } from "../kpi-variables";
import { ChartData } from "../chart-data";
import { KPIData } from "../kpi-data";

export interface AreaKpi extends KpiVariables<{
  data: ChartData[];
  card?: KPIData;
}> {
  title?: string;
  code?: string | any;
}
