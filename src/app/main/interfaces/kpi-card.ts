import { KPIVariable } from "../enums/kpi-variable";

export interface KPICard {
  variable: KPIVariable;
  value?: number;
  delta?: number;
}
