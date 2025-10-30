import { ChartData } from "./chart-data";
import { KPIData } from "./kpi-data";
import { KpiVariables } from "./kpi-variables";
import { AreaKpi } from "./principal/area-kpi";

export interface DashboardDivision {
  title: string;
  code: string | any;
  areas: Array<string | any>;
  kpis?: KpiVariables<KPIData>;
  charts?: AreaKpi;
};

// export interface DashboardArea {
//   title: string;
//   operation: MiningOperation;
//   globalDisponibility?: number;
//   globalDisponibilityChart?: ChartData[];
//   divisions: Array<DashboardDivision>;
//   fake?: boolean;
// };

interface Division {
  title: string;
  code: string;
  areas: string[];
}

export interface DashboardArea {
  title: string;
  operation: string;
  divisions: Division[];
  fake?: boolean;
  globalDisponibility?: number;
  globalDisponibilityChart?: ChartData[];
}
