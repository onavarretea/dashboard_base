import { KPIVariable } from "../enums/kpi-variable";

export interface KpiVariables<T> {
  [KPIVariable.DISPONIBILITY]: T;
  [KPIVariable.USAGE]: T;
  [KPIVariable.TMEF]: T;
  [KPIVariable.TMPR]: T;
}