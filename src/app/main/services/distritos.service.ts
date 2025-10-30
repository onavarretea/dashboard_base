import { Injectable } from "@angular/core";
import { KPICard } from "../interfaces/kpi-card";
import { KPIVariable } from "../enums/kpi-variable";
import { Area, DistrictNavigation } from "../interfaces/district-navigation";
import { TreeNode } from "../classes/treeNode";
import { DashboardDataService } from "./dashboard-data.service";
import { DistrictsResponse } from "../interfaces/dashboard-data";
import { AreaType } from "../interfaces/area-type";
import { GraphGranularity } from "../enums/graph-granularity";
import { firstDayOfNthMonth } from "../utils/first-day";
import { getKpiDeltaForArea } from "../utils/kpi-delta";
import { KpiCharts } from "../interfaces/kpi-chart";
import { formatChartData } from "../utils/format-chart-data";
import { AreasTableRow } from "../interfaces/areas-table-row";
import { formatKPIData } from "../utils/format-kpi-data";
import { nestedAreas } from "../apps/constants/areas/nested-areas";
import { Top10TableRow } from "../interfaces/top-10-table-row";

@Injectable({
  providedIn: "root",
})
export class DistritosService {
  constructor(private ds: DashboardDataService) {}

  sortByAscendingDate(a: DistrictsResponse, b: DistrictsResponse): number {
    return +new Date(a.Date) - +new Date(b.Date);
  }

  mapDisChartData({ Date: x, DIS: y }: DistrictsResponse) {
    return formatChartData({ x, y });
  }

  mapUsoChartData({ Date: x, UTIL: y }: DistrictsResponse) {
    return formatChartData({ x, y });
  }

  mapTMEFChartData({ Date: x, TMEF: y }: DistrictsResponse) {
    return formatChartData({ x, y });
  }

  mapTMPRChartData({ Date: x, TMPR: y }: DistrictsResponse) {
    return formatChartData({ x, y });
  }

  getKpiCards(
    charts: KpiCharts,
    code: string | any
  ): KPICard[] {
    const kpiVariables = [
      KPIVariable.DISPONIBILITY,
      KPIVariable.USAGE,
      KPIVariable.TMEF,
      KPIVariable.TMPR,
    ];

    return kpiVariables.map((variable) => {
      const value = charts[variable][charts[variable].length - 1].y;
      const delta = getKpiDeltaForArea(code, variable, value);

      return {
        variable,
        value,
        delta,
      };
    });
  }

  generateDateRange(startDate, endDate) {
    const dateRange = [];

    let currentDate = new Date(
      Date.UTC(
        Number(startDate.slice(0, 4)),
        Number(startDate.slice(5, 7)) - 1, // Restamos 1 porque los meses en JavaScript van de 0 a 11
        Number(startDate.slice(8))
      )
    );

    const lastDate = new Date(
      Date.UTC(
        Number(endDate.slice(0, 4)),
        Number(endDate.slice(5, 7)) - 1,
        Number(endDate.slice(8))
      )
    );

    while (currentDate <= lastDate) {
      const year = currentDate.getUTCFullYear();
      const month = currentDate.getUTCMonth() + 1; // Sumamos 1 porque los meses en JavaScript van de 0 a 11
      const day = currentDate.getUTCDate();

      dateRange.push(
        `${year}-${month < 10 ? "0" : ""}${month}-${day < 10 ? "0" : ""}${day}`
      );

      // Avanzar al próximo mes
      currentDate.setUTCMonth(currentDate.getUTCMonth() + 1);

      // Asegurarse de que siempre sea el primer día del mes
      currentDate.setUTCDate(1);
    }

    // console.log("WHILE DATARANGE", dateRange);
    return dateRange;
  }

  async getKPITable(
    code: string,
    granularity: GraphGranularity,
    startDate: string,
    endDate: string
  ): Promise<KpiCharts> {
    const body = {
      dsCode: "ds-002",
      queryCode: "distritos__graficoTreeArea",
      granularity: granularity,
      code: code,
      finicio: startDate,
      ffinal: endDate,
    };

    const data = await this.ds.getDataFromAPI(body);
    const dateRange = this.generateDateRange(startDate, endDate);
    let paddedArray = [];
    if (granularity == "MES") {
      paddedArray = dateRange.map((date) => {
        const formattedDate = formatDate(date);
        const existingData = data.find(
          (item) => formatDate(item.Date) === formattedDate
        );
        // const existingData = data.find(item => item.Date === date);
        return (
          existingData || {
            AreaCode: data[0].AreaCode,
            DIS: 0,
            UTIL: 0,
            TMEF: 0,
            TMPR: 0,
            Date: date,
          }
        );
      });
    } else {
      paddedArray = data;
    }

    function formatDate(date) {
      const formattedDate = new Date(date).toISOString().split("T")[0];
      return formattedDate;
    }

    return {
      [KPIVariable.DISPONIBILITY]: paddedArray
        .sort(this.sortByAscendingDate)
        .map(this.mapDisChartData),
      [KPIVariable.USAGE]: paddedArray
        .sort(this.sortByAscendingDate)
        .map(this.mapUsoChartData),
      [KPIVariable.TMEF]: paddedArray
        .sort(this.sortByAscendingDate)
        .map(this.mapTMEFChartData),
      [KPIVariable.TMPR]: paddedArray
        .sort(this.sortByAscendingDate)
        .map(this.mapTMPRChartData),
    };
  }

  mapDistrictArea({ AreaCode: code, Title: name }: DistrictsResponse): Area {
    return {
      code: code.toString(),
      name,
    };
  }

  filterDistrictEquipment({ Type }: DistrictsResponse): boolean {
    return Type !== AreaType.EQUIPMENT;
  }

  getDistricts(): DistrictNavigation {
    const districts: DistrictNavigation = new TreeNode({});
    nestedAreas
      .filter((area) => !area.hide)
      .forEach(({ name, areas = [] }) => {
        const district = new TreeNode({ name });
        areas
          .filter((area) => !area.hide)
          .forEach(({ name, code, areas = [] }) => {
            const division = new TreeNode({ name, code });
            areas
              .filter((area) => !area.hide)
              .forEach(({ name, code, areas = [] }) => {
                const area3 = new TreeNode({ name, code });
                areas
                  .filter((area) => !area.hide)
                  .forEach(({ name, code, areas = [] }) => {
                    const area4 = new TreeNode({ name, code });
                    areas
                      .filter((area) => !area.hide)
                      .forEach(({ name, code, areas = [] }) => {
                        const area5 = new TreeNode({ name, code });
                        areas
                          .filter((area) => !area.hide)
                          .forEach(({ name, code, areas = [] }) => {
                            const area6 = new TreeNode({ name, code });
                            areas
                              .filter((area) => !area.hide)
                              .forEach(({ name, code, areas = [] }) => {
                                const area7 = new TreeNode({ name, code });
                                areas
                                  .filter((area) => !area.hide)
                                  .forEach(({ name, code, areas = [] }) => {
                                    const area8 = new TreeNode({ name, code });
                                    areas
                                      .filter((area) => !area.hide)
                                      .forEach(({ name, code, areas = [] }) => {
                                        const area9 = new TreeNode({ name, code });
                                        areas
                                          .filter((area) => !area.hide)
                                          .forEach(({ name, code, areas = [] }) => {
                                            const area10 = new TreeNode({ name, code });
                                            areas
                                              .filter((area) => !area.hide)
                                              .forEach(({ name, code }) => {
                                                const area11 = new TreeNode({ name, code });
                                                area10.addChild(area11);
                                              });
                                            area9.addChild(area10);
                                          });
                                        area8.addChild(area9);
                                      });
                                    area7.addChild(area8);
                                  });
                                area6.addChild(area7);
                              });
                            area5.addChild(area6);
                          });
                        area4.addChild(area5);
                      });
                    area3.addChild(area4);
                  });
                division.addChild(area3);
              });
            district.addChild(division);
          });
        districts.addChild(district);
      });
  
    return districts;
  }
  

  async getAreaTree(level: number, parentCode: string): Promise<Area[]> {
    const date = firstDayOfNthMonth();
    const body = {
      dsCode: "ds-002",
      queryCode: "distritos__treeArea",
      granularity: "MES",
      fecha: date,
      code: parentCode.replace("AR_", ""),
      level,
    };

    const areas: DistrictsResponse[] = await this.ds.getDataFromAPI(body);

    return areas.filter(this.filterDistrictEquipment).map(this.mapDistrictArea);
  }

  mapTableData({
    Type,
    Title: detail,
    DIS,
    UTIL,
    TMEF,
    TMPR,
  }: DistrictsResponse): AreasTableRow {
    return {
      element: Type === "AR" ? "Area" : "Equipo",
      detail,
      [KPIVariable.DISPONIBILITY]: formatKPIData(
        KPIVariable.DISPONIBILITY,
        DIS
      ),
      [KPIVariable.USAGE]: formatKPIData(KPIVariable.USAGE, UTIL),
      [KPIVariable.TMEF]: formatKPIData(KPIVariable.TMEF, TMEF),
      [KPIVariable.TMPR]: formatKPIData(KPIVariable.TMPR, TMPR),
    };
  }

  mapTop10TableData({
    Title: title,
    Duration: duration,
    StartDate: start,
    EndDate: end,
    FaultMode: fault,
  }: DistrictsResponse): Top10TableRow {
    return {
      title,
      duration,
      start,
      end,
      fault,
    };
  }

  async getTableData(
    granularity: GraphGranularity,
    fecha: string,
    code: string
  ): Promise<AreasTableRow[]> {
    const body = {
      dsCode: "ds-002",
      queryCode: "distritos__tablas",
      granularity: granularity,
      fecha: fecha,
      code: code,
    };

    const data: DistrictsResponse[] = await this.ds.getDataFromAPI(body);

    return data.map(this.mapTableData);
  }

  async getTop10TableData(
    codesRoute: string,
    startDate: string,
    endDate: string
  ): Promise<Top10TableRow[]> {
    const body = {
      dsCode: "ds-002",
      queryCode: "distritos__tablaFallasTOP10",
      codesRoute,
      startDate,
      endDate,
    };

    const data: DistrictsResponse[] = await this.ds.getDataFromAPI(body);

    if (data) return data.map(this.mapTop10TableData);
  }

  async getTop10AbiertasTableData(
    codesRoute: string,
    startDate: string
  ): Promise<Top10TableRow[]> {
    const body = {
      dsCode: "ds-002",
      queryCode: "distritos__tablaNullTOP10",
      codesRoute,
      startDate,
    };

    const data: DistrictsResponse[] = await this.ds.getDataFromAPI(body);

    if (data) return data.map(this.mapTop10TableData);
  }
}
