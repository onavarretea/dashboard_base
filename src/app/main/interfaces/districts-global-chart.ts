import { MiningOperation } from "../enums/mining-operation";
import { MiningDivision } from "../enums/mining-division";
import { OperationCodes } from "../enums/area-codes/operations";
import { DivisionVariables } from "./division-variables";
import { ApexAxisChartSeries } from "ng-apexcharts";

export interface DistrictGlobalDivision {
  division: MiningDivision;
  code: OperationCodes;
}

export interface DistrictsGlobalChart {
  operation: MiningOperation;
  divisions: Array<DistrictGlobalDivision>;
  divisionDisponibility?: DivisionVariables<{
    disponibility: number;
    ratio: number;
  }>;
  chartSeries?: ApexAxisChartSeries;
  globalDisponibility?: number;
  selectedDisponibility?: number;
  fake?: boolean;
}
