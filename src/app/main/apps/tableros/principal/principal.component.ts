import { Component, OnInit } from '@angular/core';
import { PrincipalService } from './principal.service';
import { KPIVariable } from 'app/main/enums/kpi-variable';
import { ChartData } from 'app/main/interfaces/chart-data';
import { ChartsService } from 'app/main/services/charts.service';
import { DashboardArea, DashboardDivision } from 'app/main/interfaces/dashboard-areas';
import { operations } from 'app/main/apps/constants/areas/dashboard';
import { firstDayOfMonth } from 'app/main/utils/first-day';
import { getYesterday } from 'app/main/utils/get-yesterday';
import { calculatePastDate } from 'app/main/utils/calculate-past-date';
import { AreaKpi } from 'app/main/interfaces/principal/area-kpi';
import { globalDisponibilityRatios } from 'app/main/apps/constants/global-disponibility-ratios';
import { roundNumber } from 'app/main/utils/round-number';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
import { MiningOperation } from 'app/main/enums/mining-operation';
import { KPIData } from 'app/main/interfaces/kpi-data';
import { KpiVariables } from 'app/main/interfaces/kpi-variables';
import { KpiChartMaxPipe } from '../../../pipes/kpi-chart-max.pipe';
import { ChartColorPipe } from '../../../pipes/chart-color.pipe';
import { KpiNamePipe } from '../../../pipes/kpi-name.pipe';
import { BarChartWithGoalsComponent } from '../../../components/bar-chart-with-goals/bar-chart-with-goals.component';
import { MatIcon } from '@angular/material/icon';
import { MatProgressBar } from '@angular/material/progress-bar';
import { SimpleLineChartComponent } from '../../../components/simple-line-chart/simple-line-chart.component';
import { KpiIndicatorComponent } from '../../../components/kpi-indicator/kpi-indicator.component';
import { NgFor, NgClass, NgIf } from '@angular/common';

@Component({
    selector: 'app-principal',
    templateUrl: './principal.component.html',
    styleUrls: ['./principal.component.scss'],
    standalone: true,
    imports: [NgFor, NgClass, NgIf, KpiIndicatorComponent, SimpleLineChartComponent, MatProgressBar, MatIcon, BarChartWithGoalsComponent, KpiNamePipe, ChartColorPipe, KpiChartMaxPipe]
})
export class PrincipalComponent implements OnInit {
  placeholderWeeklyChart: ChartData[];
  selectedDivision: {
    operationIndex: number;
    divisionIndex: number;
  };
  selectedArea?: AreaKpi;
  selectedKpi: KPIVariable;
  operations: DashboardArea[] = operations;
  areaKpis: Record<any, AreaKpi> | {} = {};
  isLoadingKpis: boolean;
  isLoadingAreas: boolean;
  icons?: Record<MiningOperation, SafeUrl>;

  constructor(
    private principalService: PrincipalService,
    private chartService: ChartsService,
    private sanitizer: DomSanitizer,
  ) {
    this.icons = {
      [MiningOperation.MOLIENDA]: this.sanitizer.bypassSecurityTrustResourceUrl('assets/images/operations/molienda.svg'),
      [MiningOperation.APILAMIENTO]: this.sanitizer.bypassSecurityTrustResourceUrl('assets/images/operations/apilamiento.svg'),
      [MiningOperation.FUSION]: this.sanitizer.bypassSecurityTrustResourceUrl('assets/images/operations/fusion.svg'),
    };
  }

  async ngOnInit() {
    this.clearDivisionSelection();
    this.placeholderWeeklyChart = this.chartService.getEmptyWeeklyChart();
    await this.queryDashboard();
  }

  async queryDashboard() {
    this.isLoadingKpis = true;
    this.isLoadingAreas = true;
    const kpiDate = firstDayOfMonth();
    const chartStartDate = calculatePastDate(7);
    const chartEndDate = getYesterday().toISOString().slice(0, 10);
    this.operations = await Promise.all(operations.map(({ title, operation, divisions, fake }) => {
      return new Promise<DashboardArea>(async (resolve) => {
        let globalDisponibility = 0;
        let globalDisponibilityChart: ChartData[] = [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 2, y: 0 }, { x: 3, y: 0 }, { x: 4, y: 0 }, { x: 5, y: 0 }, { x: 6, y: 0 }];
        const divisionPromise = await Promise.all(divisions.map(({ title, code, areas }) => {
          return new Promise<DashboardDivision>(async (resolve) => {
            if (!fake) {
              const [kpis, charts] = await Promise.all([
                this.principalService.getAcumuladoMes(code, kpiDate),
                this.principalService.getGraficoPorArea(code, chartStartDate, chartEndDate),
              ]);

              console.log('Charts:', charts);
              console.log('Charts.DIS:', charts.DIS);
              console.log('ENDDATE', chartEndDate);

              // const ratio = globalDisponibilityRatios[operation][code];
              // globalDisponibility += ratio * kpis.DIS.value;
              // globalDisponibilityChart = charts.DIS.data

              const ratio = globalDisponibilityRatios[operation][code];
              console.log('RATIO:', ratio, code, operation);
              globalDisponibility += ratio * (kpis.DIS ? kpis.DIS.value : 0);
              globalDisponibilityChart = charts.DIS ? charts.DIS.data
                .map(({ x, y }: ChartData, index) => ({ x, y: (globalDisponibilityChart[index] ? globalDisponibilityChart[index].y : 0) + (y * ratio) })) : [];

              console.log('globalDisponibilityChart:', globalDisponibilityChart);
              // .map(({ x, y }: ChartData, index) => ({ x, y: (globalDisponibilityChart[index] ? globalDisponibilityChart[index].y : 0) + (y * ratio) }));
              resolve({
                title,
                code,
                areas,
                kpis,
                charts,
              });
            } else {
              resolve({
                title,
                code,
                areas,
                kpis: {
                  [KPIVariable.DISPONIBILITY]: { value: 0, delta: 0 },
                  [KPIVariable.USAGE]: { value: 0, delta: 0 },
                  [KPIVariable.TMEF]: { value: 0, delta: 0 },
                  [KPIVariable.TMPR]: { value: 0, delta: 0 }
                },
                charts: {
                  [KPIVariable.DISPONIBILITY]: { data: [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 2, y: 0 }, { x: 3, y: 0 }, { x: 4, y: 0 }, { x: 5, y: 0 }, { x: 6, y: 0 }] },
                  [KPIVariable.USAGE]: { data: [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 2, y: 0 }, { x: 3, y: 0 }, { x: 4, y: 0 }, { x: 5, y: 0 }, { x: 6, y: 0 }] },
                  [KPIVariable.TMEF]: { data: [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 2, y: 0 }, { x: 3, y: 0 }, { x: 4, y: 0 }, { x: 5, y: 0 }, { x: 6, y: 0 }] },
                  [KPIVariable.TMPR]: { data: [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 2, y: 0 }, { x: 3, y: 0 }, { x: 4, y: 0 }, { x: 5, y: 0 }, { x: 6, y: 0 }] },
                },
              })
            }
          });
        }));

        resolve({
          title,
          operation,
          globalDisponibility,
          globalDisponibilityChart: globalDisponibilityChart.map(({ x, y }) => ({ x, y: roundNumber(y, 2) })),
          divisions: divisionPromise,
        });
      });
    }));
    this.isLoadingKpis = false;
    const areaKpisCharts: AreaKpi[] = await Promise.all(operations
      .reduce((op, { divisions }) => [...op, ...divisions
        .reduce((div, { areas }) => [
          ...div,
          ...areas
            .map((area) => this.principalService.getGraficoPorArea(area, chartStartDate, chartEndDate)),
        ], [])
      ], [])
    );
    const areaKpisAcumulado: KpiVariables<KPIData>[] = await Promise.all(operations
      .reduce((op, { divisions }) => [...op, ...divisions
        .reduce((div, { areas }) => [
          ...div,
          ...areas
            .map((area) => this.principalService.getAcumuladoMes(area, kpiDate)),
        ], [])
      ], [])
    );

    const areaKpis: AreaKpi[] = areaKpisCharts.map((area, index) => ({
      ...area,
      [KPIVariable.DISPONIBILITY]: {
        ...area[KPIVariable.DISPONIBILITY],
        card: areaKpisAcumulado[index][KPIVariable.DISPONIBILITY],
      },
      [KPIVariable.USAGE]: {
        ...area[KPIVariable.USAGE],
        card: areaKpisAcumulado[index][KPIVariable.USAGE],
      },
      [KPIVariable.TMEF]: {
        ...area[KPIVariable.TMEF],
        card: areaKpisAcumulado[index][KPIVariable.TMEF],
      },
      [KPIVariable.TMPR]: {
        ...area[KPIVariable.TMPR],
        card: areaKpisAcumulado[index][KPIVariable.TMPR],
      },
    }));
    this.areaKpis = areaKpis.reduce((acc, kpi) => ({ ...acc, [kpi.code]: kpi }), this.areaKpis);
    const { operationIndex, divisionIndex } = this.selectedDivision;
    if (operationIndex > 0 && divisionIndex > 0)
      this.selectedArea = this.areaKpis[this.operations[operationIndex].divisions[divisionIndex].areas[0]];
    this.isLoadingAreas = false;
  }

  checkSelectedDivision(operationIndex: number, divisionIndex: number): boolean {
    const isSelected = this.selectedDivision.operationIndex === operationIndex &&
      this.selectedDivision.divisionIndex === divisionIndex;
    return isSelected;
  }

  selectDivision(operationIndex: number, divisionIndex: number) {
    if (this.isLoadingKpis) return;
    if (this.checkSelectedDivision(operationIndex, divisionIndex)) {
      return this.clearDivisionSelection();
    }
    this.selectedDivision = {
      operationIndex,
      divisionIndex,
    };
    this.selectDisponibilityKpi();
    if (this.isLoadingAreas) return;
    this.selectedArea = this.areaKpis[this.operations[operationIndex].divisions[divisionIndex].areas[0]];
  }

  clearDivisionSelection() {
    this.selectedDivision = {
      operationIndex: -1,
      divisionIndex: -1,
    };
    this.selectedArea = null;
    this.selectDisponibilityKpi();
  }

  selectDivisionArea(area: any) {
    this.selectedArea = this.areaKpis[area];
  }

  selectKpi(kpi: KPIVariable) {
    this.selectedKpi = kpi;
  }

  selectUsageKpi() {
    this.selectKpi(KPIVariable.USAGE);
  }

  selectDisponibilityKpi() {
    this.selectKpi(KPIVariable.DISPONIBILITY);
  }

  selectTMEFKpi() {
    this.selectKpi(KPIVariable.TMEF);
  }

  selectTMPRKpi() {
    this.selectKpi(KPIVariable.TMPR);
  }

  isUsageSelected() {
    return this.selectedKpi === KPIVariable.USAGE;
  }

  isDisponibilitySelected() {
    return this.selectedKpi === KPIVariable.DISPONIBILITY;
  }

  isTMEFSelected() {
    return this.selectedKpi === KPIVariable.TMEF;
  }

  isTMPRSelected() {
    return this.selectedKpi === KPIVariable.TMPR;
  }

  getOperationTitleClass(operationIndex: number): string {
    const isSelected = this.selectedDivision.operationIndex === operationIndex;
    const spanLength = this.operations[operationIndex].divisions.length + (isSelected ? 1 : 0);
    return 'principal__title principal__span-' + spanLength.toString();
  }

  getFullDateFromYesterday() {
    const months = [
      'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
      'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ];

    const yesterday = getYesterday();

    const day = yesterday.getDate().toString().padStart(2, '0');
    const month = months[yesterday.getMonth()];
    const year = yesterday.getFullYear();

    return `${day} de ${month} de ${year}`;
  }
}