import { KPIVariable } from "../enums/kpi-variable";
import { KPIData } from "./kpi-data";

export interface AreasTableRow {
  element: string | number;
  detail: string;
  [KPIVariable.DISPONIBILITY]: KPIData;
  [KPIVariable.USAGE]: KPIData;
  [KPIVariable.TMEF]: KPIData;
  [KPIVariable.TMPR]: KPIData;
}
