import { Component, OnInit } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { AreaNames } from "app/main/apps/constants/areas/names/areas";
import { DivisionNames } from "app/main/apps/constants/areas/names/divisions";
import { OperationNames } from "app/main/apps/constants/areas/names/operations";
import { AreaEquipment } from "app/main/apps/constants/equipment";
import { KPIVariableNames } from "app/main/apps/constants/kpi-variable-name";
import { DivisionCodes } from "app/main/enums/area-codes/divisions";
import { GraphGranularity } from "app/main/enums/graph-granularity";
import { KPIVariable } from "app/main/enums/kpi-variable";
import { AreasTableRow } from "app/main/interfaces/areas-table-row";
import { GranularityVariable } from "app/main/interfaces/granularity-variable";
import { KPICard } from "app/main/interfaces/kpi-card";
import { KpiCharts } from "app/main/interfaces/kpi-chart";
import { Top10TableRow } from "app/main/interfaces/top-10-table-row";
import { DistritosService } from "app/main/services/distritos.service";
import { calculatePastDate } from "app/main/utils/calculate-past-date";
import {
  firstDayOfNthMonth,
  firstDayOfNthWeek,
} from "app/main/utils/first-day";
import { getYesterday } from "app/main/utils/get-yesterday";
import { ApexAxisChartSeries } from "ng-apexcharts";
import { HoursToTimePipe } from "../../pipes/hours-to-time.pipe";
import { GraphGranularityPipe } from "../../pipes/graph-granularity.pipe";
import { KpiChartMaxPipe } from "../../pipes/kpi-chart-max.pipe";
import { ChartColorPipe } from "../../pipes/chart-color.pipe";
import { KpiSymbolPipe } from "../../pipes/kpi-symbol.pipe";
import { KpiNamePipe } from "../../pipes/kpi-name.pipe";
import { AreaChartComponent } from "../area-chart/area-chart.component";
import { MatProgressBar } from "@angular/material/progress-bar";
import { SimpleLineChartComponent } from "../simple-line-chart/simple-line-chart.component";
import { KpiIndicatorComponent } from "../kpi-indicator/kpi-indicator.component";
import { DatepickerComponent } from "../datepicker/datepicker.component";
import {
  NgIf,
  NgFor,
  UpperCasePipe,
  DatePipe,
  CommonModule,
} from "@angular/common";

@Component({
  selector: "app-district-dashboard",
  templateUrl: "./district-dashboard.component.html",
  styleUrls: ["./district-dashboard.component.scss"],
  standalone: true,
  imports: [
    NgIf,
    DatepickerComponent,
    NgFor,
    KpiIndicatorComponent,
    SimpleLineChartComponent,
    MatProgressBar,
    AreaChartComponent,
    UpperCasePipe,
    DatePipe,
    KpiNamePipe,
    KpiSymbolPipe,
    ChartColorPipe,
    KpiChartMaxPipe,
    GraphGranularityPipe,
    HoursToTimePipe,
    CommonModule,
  ],
})
export class DistrictDashboardComponent implements OnInit {
  division: string;
  operation?: string;
  area?: string;
  graphGranularity: GraphGranularity;
  startDate: string;
  endDate: string;
  isLoading: boolean;
  areasTable: AreasTableRow[] = [];
  top10Table: Top10TableRow[] = [];
  top10AbiertasTable: Top10TableRow[] = [];
  granularityChart?: GranularityVariable<KpiCharts> = {};
  granularityAreasTable?: GranularityVariable<AreasTableRow[]> = {};
  currentChart?: KpiCharts;
  routeCodes: string[];
  divisionCode: DivisionCodes;
  operationCode?: any;
  areaCode?: any;
  kpiCards: KPICard[];
  selectedKpis: KPIVariable[] = [];
  chartSeries: ApexAxisChartSeries = [];
  currentCode?: string | any;
  tableHeaders: string[] = [
    "Elemento",
    "Detalle",
    "Disponibilidad",
    "Utilización",
    "TMEF",
    "TMPR",
  ];
  top10Headers: string[] = [
    "Nro",
    "Equipo",
    "Duración",
    "Inicio",
    "Fin",
    "Falla",
  ];
  top10AbiertasHeaders: string[] = ["Nro", "Equipo", "Inicio", "Falla"];

  initialState() {
    this.setMonthlyDates();
    this.currentCode = undefined;
    this.isLoading = false;
    this.selectedKpis = [KPIVariable.DISPONIBILITY];
    this.routeCodes = [];
    this.division = "";
    this.operation = "";
    this.area = "";
    this.graphGranularity = undefined;
    this.currentChart = undefined;
    this.kpiCards = [
      {
        variable: KPIVariable.DISPONIBILITY,
      },
      {
        variable: KPIVariable.USAGE,
      },
      {
        variable: KPIVariable.TMEF,
      },
      {
        variable: KPIVariable.TMPR,
      },
    ];
    this.granularityChart = {};
    this.granularityAreasTable = {};
    this.chartSeries = [];
  }

  constructor(
    private route: ActivatedRoute,
    private distritosService: DistritosService
  ) {}

  rutaCompleta: string[];
  isView = true;

  // ngOnInit() {
  //   const rutaCompleta = this.location.path();
  //   const segmentos = rutaCompleta.split('/').filter(segmento => segmento !== '');
  //   this.rutaCompleta = segmentos.slice(3);
  //   // console.log('Segmentos de la ruta:', this.rutaCompleta);
  //   this.route.paramMap
  //     .subscribe(async (paramMap) => {
  //       try {
  //         this.initialState();
  //         const firstAreaLevel = 2;

  //         if (!paramMap.get(`areaCode${firstAreaLevel}`)) {
  //           this.routeCodes = this.rutaCompleta;
  //         } else {
  //           for (let level = firstAreaLevel; level <= 6; level++) {
  //             let routeAreaCode = paramMap.get(`areaCode${level}`);

  //             if (!routeAreaCode) break;

  //             this.routeCodes.push(routeAreaCode);
  //             // console.log("RUTAS", this.routeCodes);
  //           }
  //         }

  //         this.currentCode = this.routeCodes[this.routeCodes.length - 1] as AreaCodes | OperationCodes;
  //         this.divisionCode = this.routeCodes[0] as DivisionCodes;
  //         this.operationCode = this.routeCodes.length > 1 ? this.routeCodes[1] as OperationCodes : null;
  //         this.areaCode = this.routeCodes.length > 2 ? this.routeCodes[this.routeCodes.length - 1] as AreaCodes : null;

  //         this.division = DivisionNames[this.divisionCode];
  //         this.operation = OperationNames[this.operationCode];
  //         this.area = AreaNames[this.areaCode];
  //         await this.setMonthlyGranularity();
  //       } catch (error) {
  //         console.error(error);
  //         this.isLoading = false;
  //       }
  //     });
  // }
  ngOnInit() {
    this.route.paramMap.subscribe(async (paramMap) => {
      try {
        this.initialState();
        const firstAreaLevel = 2;
        for (let level = firstAreaLevel; level <= 8; level++) {
          const routeAreaCode = paramMap.get(`areaCode${level}`);

          if (!routeAreaCode) break;

          this.routeCodes.push(routeAreaCode);
        }
        // console.log("ROUTE CODE", this.routeCodes);

        if (
          this.routeCodes[this.routeCodes.length - 1] == "hidrometalurgia" ||
          this.routeCodes[this.routeCodes.length - 1] == "planta-sewell" ||
          this.routeCodes[this.routeCodes.length - 1] == "sulfuro"
        ) {
          this.isView = false;
        }

        this.currentCode = this.routeCodes[this.routeCodes.length - 1];
        this.divisionCode = this.routeCodes[0] as DivisionCodes;
        this.operationCode =
          this.routeCodes.length > 1
            ? (this.routeCodes[1])
            : null;
        this.areaCode =
          this.routeCodes.length > 2
            ? (this.routeCodes[this.routeCodes.length - 1])
            : null;

        this.division = DivisionNames[this.divisionCode];
        this.operation = OperationNames[this.operationCode];
        this.area = AreaNames[this.areaCode]
          ? AreaNames[this.areaCode]
          : OperationNames[this.areaCode];
        await this.setMonthlyGranularity();
      } catch (error) {
        if (this.isView) console.error("ERROR", error);

        this.isLoading = false;
      }
    });
  }

  setKpiCards() {
    if (!!this.currentChart)
      this.kpiCards = this.distritosService.getKpiCards(
        this.currentChart,
        this.currentCode
      );
  }

  setChartSeries() {
    if (!this.currentChart) return;

    this.chartSeries = this.kpiCards
      .filter((card) => this.selectedKpis.includes(card.variable))
      .map((card) => ({
        name: KPIVariableNames[card.variable],
        data: this.currentChart[card.variable],
      }));
  }

  selectKpi(kpi: KPIVariable) {
    if (this.isLoading) return;
    if (this.selectedKpis.includes(kpi)) {
      this.selectedKpis = this.selectedKpis.filter(
        (selected) => selected !== kpi
      );
    } else if (this.selectedKpis.length === 0) {
      this.selectedKpis.push(kpi);
    } else if (this.selectedKpis.length === 1) {
      if (this.areKpiComparable(kpi, this.selectedKpis[0])) {
        this.selectedKpis.push(kpi);
      } else {
        this.selectedKpis[0] = kpi;
      }
    } else {
      if (this.areKpiComparable(kpi, this.selectedKpis[1])) {
        this.selectedKpis[0] = this.selectedKpis[1];
        this.selectedKpis[1] = kpi;
      } else {
        this.selectedKpis = [];
        this.selectedKpis.push(kpi);
      }
    }
    this.setChartSeries();
  }

  areKpiComparable(kpi1: KPIVariable, kpi2: KPIVariable): boolean {
    return (
      (kpi1 === KPIVariable.DISPONIBILITY && kpi2 === KPIVariable.USAGE) ||
      (kpi1 === KPIVariable.USAGE && kpi2 === KPIVariable.DISPONIBILITY) ||
      (kpi1 === KPIVariable.TMEF && kpi2 === KPIVariable.TMPR) ||
      (kpi1 === KPIVariable.TMPR && kpi2 === KPIVariable.TMEF)
    );
  }

  isKpiSelected(kpi: KPIVariable) {
    return this.selectedKpis.includes(kpi);
  }

  isMonthGranularity(): boolean {
    return this.graphGranularity === GraphGranularity.MONTH;
  }

  isDayGranularity(): boolean {
    return this.graphGranularity === GraphGranularity.DAY;
  }

  isWeekGranularity(): boolean {
    return this.graphGranularity === GraphGranularity.WEEK;
  }

  async getTop10TableData() {
    const codesRoute = this.routeCodes
      .map((code) => code.replace("AR_", ""))
      .join(" ");
    const codesRouteClear = codesRoute
      .replace("hidrometalurgia ", "")
      .replace("planta-sewell ", "")
      .replace("sulfuro ", "");
    const startDate = firstDayOfNthMonth();
    const endDate = getYesterday().toISOString().slice(0, 10);
    return this.distritosService.getTop10TableData(
      codesRouteClear,
      startDate,
      endDate
    );
  }

  async getTop10AbiertasTableData() {
    const codesRoute = this.routeCodes
      .map((code) => code.replace("AR_", ""))
      .join(" ");
    const codesRouteClear = codesRoute
      .replace("hidrometalurgia ", "")
      .replace("planta-sewell ", "")
      .replace("sulfuro ", "");
    const startDate = firstDayOfNthMonth();
    return this.distritosService.getTop10AbiertasTableData(
      codesRouteClear,
      startDate
    );
  }

  async getTableData() {
    console.log(
      "getTableData",
      this.currentCode,
      AreaEquipment[this.currentCode]
    );
    const equipmentString = AreaEquipment[this.currentCode]
      .map((eq: string) => `'${eq}'`)
      .join(", ");
    return this.distritosService.getTableData(
      this.graphGranularity,
      this.endDate,
      equipmentString
    );
  }

  async setGranularity(granularity: GraphGranularity) {
    if (this.isLoading) return;
    this.isLoading = true;
    if (this.graphGranularity === granularity) return;
    this.graphGranularity = granularity;
    this.setGranularityDates(granularity);

    if (
      !!this.operationCode &&
      (!this.granularityChart[granularity] ||
        !this.granularityAreasTable[granularity])
    ) {
      // console.log("POR AQUI", this.routeCodes);
      // console.log("GRANULARIDAD", granularity);
      // console.log("StartDate", this.startDate);
      // console.log("endDate", this.endDate);
      const [granularityChart, areasTable] = await Promise.all([
        this.distritosService.getKPITable(
          this.routeCodes[this.routeCodes.length - 1],
          granularity,
          this.startDate,
          this.endDate
        ),
        this.getTableData(),
      ]);
      this.granularityChart[granularity] = granularityChart;
      this.granularityAreasTable[granularity] = areasTable;
    } else if (
      !this.operationCode &&
      !this.granularityAreasTable[granularity]
    ) {
      const areasTable = await this.getTableData();
      this.granularityAreasTable[granularity] = areasTable;
    }

    if (this.top10Table.length === 0 && this.top10AbiertasTable.length === 0) {
      const [top10Table, top10AbiertasTable] = await Promise.all([
        this.getTop10TableData(),
        this.getTop10AbiertasTableData(),
      ]);
      this.top10Table = top10Table;
      this.top10AbiertasTable = top10AbiertasTable;
    }

    this.areasTable = this.granularityAreasTable[granularity];
    this.currentChart = this.granularityChart[granularity];
    this.setKpiCards();
    this.setChartSeries();
    this.isLoading = false;
  }

  async setMonthlyGranularity() {
    this.setGranularity(GraphGranularity.MONTH);
  }

  async setWeeklyGranularity() {
    this.setGranularity(GraphGranularity.WEEK);
  }

  async setDailyGranularity() {
    this.setGranularity(GraphGranularity.DAY);
  }

  setDailyDates() {
    this.startDate = calculatePastDate(31);
    this.endDate = calculatePastDate(1);
  }

  setWeeklyDates() {
    this.startDate = firstDayOfNthWeek(11);
    this.endDate = firstDayOfNthWeek();
  }

  setMonthlyDates() {
    this.startDate = firstDayOfNthMonth(12);
    this.endDate = firstDayOfNthMonth();
  }

  setGranularityDates(granularity: GraphGranularity) {
    switch (granularity) {
      case GraphGranularity.DAY:
        return this.setDailyDates();
      case GraphGranularity.WEEK:
        return this.setWeeklyDates();
      case GraphGranularity.MONTH:
        return this.setMonthlyDates();
      default:
        console.error(`Invalid granularity: ${granularity}`);
        break;
    }
  }

  getFullDateFromYesterday() {
    const months = [
      "Enero",
      "Febrero",
      "Marzo",
      "Abril",
      "Mayo",
      "Junio",
      "Julio",
      "Agosto",
      "Septiembre",
      "Octubre",
      "Noviembre",
      "Diciembre",
    ];

    const yesterday = getYesterday();

    const day = yesterday.getDate().toString().padStart(2, "0");
    const month = months[yesterday.getMonth()];
    const year = yesterday.getFullYear();

    return `${day} de ${month} de ${year}`;
  }
}
