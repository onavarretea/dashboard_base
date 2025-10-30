import { Component, OnInit } from '@angular/core';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
import { globalDisponibilityRatios } from 'app/main/apps/constants/global-disponibility-ratios';
import { OperationCodes } from 'app/main/enums/area-codes/operations';
import { GraphGranularity } from 'app/main/enums/graph-granularity';
import { MiningDivision } from 'app/main/enums/mining-division';
import { MiningOperation } from 'app/main/enums/mining-operation';
import { DistrictsGlobalChart } from 'app/main/interfaces/districts-global-chart';
import { DivisionVariables } from 'app/main/interfaces/division-variables';
import { DistritosService } from 'app/main/services/distritos.service';
import { firstDayOfNthMonth } from 'app/main/utils/first-day';
import { roundNumber } from 'app/main/utils/round-number';
import { ApexAxisChartSeries } from 'ng-apexcharts';
import { getYesterday } from 'app/main/utils/get-yesterday';
import { DivisionRatioPipe } from '../../pipes/division-ratio.pipe';
import { PercentagePipe } from '../../pipes/percentage.pipe';
import { OperationNamePipe } from '../../pipes/operation-name.pipe';
import { UpperCasePipe } from '@angular/common';
import { MatProgressBar } from '@angular/material/progress-bar';
import { GlobalDisponibilityChartComponent } from '../global-disponibility-chart/global-disponibility-chart.component';
import { KpiIndicatorComponent } from '../kpi-indicator/kpi-indicator.component';
import { ChileMapComponent } from '../chile-map/chile-map.component';

@Component({
    selector: 'app-division-maps',
    templateUrl: './division-maps.component.html',
    styleUrls: ['./division-maps.component.scss'],
    standalone: true,
    imports: [ChileMapComponent, KpiIndicatorComponent, GlobalDisponibilityChartComponent, MatProgressBar, UpperCasePipe, OperationNamePipe, PercentagePipe, DivisionRatioPipe]
})
export class DivisionMapsComponent implements OnInit {
  isLoading: boolean;
  icons?: Record<MiningOperation, SafeUrl>;
  divisions: Array<{
    code: MiningDivision;
    title: string;
    image: SafeUrl;
  }>;
  chileMap: SafeUrl;
  selectedDivision = MiningDivision.RODOMIRO_TOMIC;
  globalCharts: DistrictsGlobalChart[] = [{
    operation: MiningOperation.MOLIENDA,
    divisions: [{
      division: MiningDivision.MINISTRO_HALES,
      code: OperationCodes.DMH_MOLIENDA,
    }, {
      division: MiningDivision.ANDINA,
      code: OperationCodes.DAND_MOLIENDA,
    }, {
      division: MiningDivision.EL_TENIENTE,
      code: OperationCodes.DTE_MOLIENDA,
    }, {
      division: MiningDivision.CHUQUICAMATA,
      code: OperationCodes.DCH_SUL_MOLIENDA,
    }],
  }, {
    operation: MiningOperation.APILAMIENTO,
    divisions: [{
      division: MiningDivision.RODOMIRO_TOMIC,
      code: OperationCodes.DRT_APILAMIENTO_GRAL,
    }, {
      division: MiningDivision.SALVADOR,
      code: OperationCodes.DSAL_AREA_SECA,
    }, {
      division: MiningDivision.CHUQUICAMATA,
      code: OperationCodes.DCH_HID_AREA_SECA_GENERAL,
    }, {
      division: MiningDivision.GABRIELA_MISTRAL,
      code: OperationCodes.DGM_APILAMIENTO_GRAL,
    }]
  }, {
    operation: MiningOperation.FUSION,
    fake: false,

    divisions: [{
      division: MiningDivision.MINISTRO_HALES,
      code: OperationCodes.DMH_FUSION,
    }, {
      division: MiningDivision.SALVADOR,
      code: OperationCodes.DSAL_FUSION,
    }, {
      division: MiningDivision.CHUQUICAMATA,
      code: OperationCodes.DCH_FUSION,
    }, {
      division: MiningDivision.EL_TENIENTE,
      code: OperationCodes.DTE_FUSION,
    }]
  }];

  async ngOnInit() {
    this.isLoading = true;
    const startDate = firstDayOfNthMonth(12);
    const endDate = firstDayOfNthMonth();
    this.globalCharts = await Promise.all<DistrictsGlobalChart>(this.globalCharts
      .map(({ operation, divisions, fake }) => {
        return new Promise(async (resolve) => {
          if (!fake) {
            const charts = await Promise.all(divisions
              .map(({ code }) => this.distritosService.getKPITable(code, GraphGranularity.MONTH, startDate, endDate)));
            const chartSeries: ApexAxisChartSeries = charts
              .map((division, index) => ({
                name: `${operation};;${divisions[index].code};;${divisions[index].division}`,
                data: division.DIS
                  .map(({ x, y }) => ({
                    // y: roundNumber(y * globalDisponibilityRatios[operation][divisions[index].code], 3),
                    y: roundNumber(y, 3),
                    x,
                  }))
              }));
            const divisionsWithDis = divisions.map((division, index) => ({
              ...division,
              disponibility: charts[index].DIS[charts[index].DIS.length - 1].y,
              ratio: globalDisponibilityRatios[operation][division.code],
            }))
            const globalDisponibility = roundNumber(divisionsWithDis
              .reduce((sum, division) => sum + (division.disponibility * division.ratio), 0), 2);
            // .reduce((sum, division) => sum + (division.disponibility), 0), 2);
            const divisionDisponibility = divisionsWithDis
              .reduce((dict, division) => ({
                ...dict,
                [division.division]: {
                  disponibility: division.disponibility,
                  // ratio: division.ratio * 100,
                  ratio: division.ratio,
                },
              }), {} as DivisionVariables<{
                disponibility: number;
                ratio: number;
              }>);
            const selectedDisponibility: number = (divisionDisponibility[this.selectedDivision] || {}).disponibility;

            resolve({
              operation,
              divisions,
              chartSeries,
              globalDisponibility,
              divisionDisponibility,
              selectedDisponibility,
            });
          } else {
            resolve({
              operation,
              divisions,
              chartSeries: divisions.map((division) => ({
                name: division.division,
                data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
              })),
              globalDisponibility: 0,
              divisionDisponibility: divisions
                .reduce((dict, division) => ({
                  ...dict,
                  [division.division]: {
                    disponibility: 0,
                    ratio: 0,
                  }
                }), {} as DivisionVariables<{
                  disponibility: number;
                  ratio: number;
                }>),
              selectedDisponibility: 0,
            })
          }
        });
      })
    );
    this.isLoading = false;
  }

  constructor(
    private sanitizer: DomSanitizer,
    private distritosService: DistritosService,
  ) {
    this.icons = {
      [MiningOperation.MOLIENDA]: this.sanitizer.bypassSecurityTrustResourceUrl('assets/images/operations/molienda.svg'),
      [MiningOperation.APILAMIENTO]: this.sanitizer.bypassSecurityTrustResourceUrl('assets/images/operations/apilamiento.svg'),
      [MiningOperation.FUSION]: this.sanitizer.bypassSecurityTrustResourceUrl('assets/images/operations/fusion.svg'),
    };
    this.chileMap = this.sanitizer.bypassSecurityTrustResourceUrl('assets/images/district-maps/chile.svg');
    this.divisions = [{
      code: MiningDivision.RODOMIRO_TOMIC,
      title: 'Radomiro Tomic',
      image: this.sanitizer.bypassSecurityTrustResourceUrl('assets/images/district-maps/drt.png'),
    }, {
      code: MiningDivision.CHUQUICAMATA,
      title: 'Chuquicamata',
      image: this.sanitizer.bypassSecurityTrustResourceUrl('assets/images/district-maps/dch_sul.png'),
    }, {
      code: MiningDivision.MINISTRO_HALES,
      title: 'Ministro Hales',
      image: this.sanitizer.bypassSecurityTrustResourceUrl('assets/images/district-maps/dmh.png'),
    }, {
      code: MiningDivision.GABRIELA_MISTRAL,
      title: 'Gabriela Mistral',
      image: this.sanitizer.bypassSecurityTrustResourceUrl('assets/images/district-maps/dgm.png'),
    }, {
      code: MiningDivision.SALVADOR,
      title: 'El Salvador',
      image: this.sanitizer.bypassSecurityTrustResourceUrl('assets/images/district-maps/dsal.png'),
    }, {
      code: MiningDivision.VENTANAS,
      title: 'Ventanas',
      image: this.sanitizer.bypassSecurityTrustResourceUrl('assets/images/district-maps/dve.png'),
    }, {
      code: MiningDivision.ANDINA,
      title: 'Andina',
      image: this.sanitizer.bypassSecurityTrustResourceUrl('assets/images/district-maps/dand.png'),
    }, {
      code: MiningDivision.EL_TENIENTE,
      title: 'El Teniente',
      image: this.sanitizer.bypassSecurityTrustResourceUrl('assets/images/district-maps/dte.png'),
    }];
  }

  selectDivision(division: MiningDivision) {
    this.selectedDivision = division;
    this.globalCharts = this.globalCharts.map((global) => ({
      ...global,
      chartSeries: global.chartSeries.sort((a, b) => {
        const [_operationA, _codeA, divisionA] = a.name.split(';;')
        const [_operationB, _codeB, divisionB] = b.name.split(';;')
        if (divisionA === division) return -1;
        if (divisionB === division) return 1;

        return 0;
      }),
      selectedDisponibility: (global.divisionDisponibility[this.selectedDivision] || {}).disponibility,
    }));
    console.log(this.globalCharts, division)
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
