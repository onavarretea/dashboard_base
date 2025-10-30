import { KPIVariable } from "../enums/kpi-variable";
import { MiningDivision } from "../enums/mining-division";
import { AreaType } from "./area-type";

export interface DashboardDataResponse {
  Variable: KPIVariable;
  Division: MiningDivision;
  KPI: number;
  Fecha: string;
  Area: string;
}

export interface DistrictsResponse {
  AreaCode: number | string;
  Title: string;
  Division?: MiningDivision;
  Type?: AreaType;
  DIS?: number;
  UTIL?: number;
  TMEF?: number;
  TMPR?: number;
  Date?: string;
  EquipmentCode?: string;
  FaultMode?: string;
  StartDate?: string;
  EndDate?: string;
  Duration?: number;
}