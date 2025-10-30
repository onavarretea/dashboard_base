import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import { forkJoin, Observable, of } from 'rxjs';
import { DashboardDataService } from '../../../tid/services/dashboard-data.service';
import { map } from 'rxjs/operators';
import { firstDayOfMonth } from 'app/main/utils/first-day';
import { KpiIndicatorComponent } from 'app/main/components/kpi-indicator/kpi-indicator.component';
import { AsyncPipe, CommonModule, NgClass, NgStyle } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { MatProgressBar } from '@angular/material/progress-bar';
import { CsvService } from '../../services/csv.service';
import { SemaforoComponent } from '../../../tid/components/semaforo/semaforo.component';
import { getMonthName } from 'app/main/utils/get-month-name';
import { formatDate } from 'app/main/utils/formart-date';
import { environment } from 'environments/environment.development';

interface Item {
  code: string;
  collectionId: string;
  collectionName: string;
  created: string;
  id: string;
  level: number;
  name: string;
  parent: string;
  position: number;
  updated: string;
  kpi: string;
  kpi_name: string;
}

interface TreeNode {
  code: string;
  name: string;
  kpi?: string[];
  level: number;
  position: number;
  kpi_name: string[];
  areas?: TreeNode[];
  collectionName: string;
}

type KPIRecord = {
  name: string;
  area_name: string;
  kpi: string;
  semanal_value?: number;
  semanal_programa?: number;
  mensual_value?: number;
  mensual_programa?: number;
  anual_value?: number;
  anual_programa?: number;
};



interface InputArea {
  name: string;
  kpi: string[];
  kpi_name: string[];
  areas: InputArea[];
  semanal: { kpi: string; value: number }[];
  mensual: { kpi: string; value: number }[];
  anual: { kpi: string; value: number }[];
}


interface Metric {
  name: string;
  values: string[][];
}

interface Section {
  title: string;
  metrics: Metric[];
}

@Component({
  selector: "app-grmd-table",
  templateUrl: "./grmd-table.component.html",
  styleUrls: ["./grmd-table.component.scss"],
  standalone: true,
  imports: [
    AsyncPipe,
    KpiIndicatorComponent,
    NgStyle,
    NgClass,
    MatProgressBar,
    SemaforoComponent,
    CommonModule
  ],
})
export class GRMDTableComponent implements OnInit, OnChanges {
  @Input() dateArray: any;
  @Input() group: any[];
  @Input() endpoint: string;
  @Output() exportData: EventEmitter<Observable<any>> = new EventEmitter<Observable<any>>();
  dataKPIs: any;

  dataCM: any;
  dataDIS: any;
  dataUTIL: any;
  dataTMEF: any;
  dataTMPR: any;
  dataP0: any;
  dataPAM: any;
  dataMensual: any;
  dataAnual: any;
  fechaSemanal = [];
  fechaMensual = [];
  fechaAnual = '';
  dataP0Anual: any[] = [];
  dataPAMAnual: any[] = [];
  tituloSemanal: string;
  tituloMensual: string;
  tituloAnual: string;
  dataCSV: KPIRecord[] = [];

  public codeLists: string[] = [];
  kpiArray = [];

  public items$: Observable<any[]>;

  public sections: Section[] = [];

  constructor(
    private http: HttpClient,
    private dashboardDataService: DashboardDataService,
    private csvService: CsvService,
  ) { }

  ngOnInit(): void {
    if (this.dateArray && this.dateArray.length > 0) {
      // this.getDataItems(`assets/json/${this.endpoint}`);
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['dateArray']) {
      this.getDataItems(`${environment.api_pocketbase}${this.endpoint}`);
    }
  }

  transformData(input: any[]): any[] {
    return input.map(item => {
      const metrics = item.areas.reduce((acc: any[], area) => {
        const areaMetrics = area.kpi.map((kpi, index) => {
          const kpiName = item.kpi_name[index] || kpi;
          const name = `${kpiName.toUpperCase()} ${area.name.toUpperCase()}`;
          const values = {
            semanal: { 
              real: area.semanal.find(indicador => indicador.kpi === kpi)?.value, 
              program: area.semanal.find(indicador => indicador.kpi === kpi)?.programa, 
              variation: this.calculateVariation(
                area.semanal.find(indicador => indicador.kpi === kpi)?.value, 
                area.semanal.find(indicador => indicador.kpi === kpi)?.programa
              ) 
            },
            mensual: { 
              real: area.mensual.find(indicador => indicador.kpi === kpi)?.value, 
              program: area.mensual.find(indicador => indicador.kpi === kpi)?.programa, 
              variation: this.calculateVariation(
                area.mensual.find(indicador => indicador.kpi === kpi)?.value, 
                area.mensual.find(indicador => indicador.kpi === kpi)?.programa
              ) 
            },
            anual: { 
              real: area.anual.find(indicador => indicador.kpi === kpi)?.value, 
              program: area.anual.find(indicador => indicador.kpi === kpi)?.programa, 
              variation: this.calculateVariation(
                area.anual.find(indicador => indicador.kpi === kpi)?.value, 
                area.anual.find(indicador => indicador.kpi === kpi)?.programa
              ) 
            }
          };
          return { name, values };
        });
        return acc.concat(areaMetrics);
      }, []);
  
      // Ordenar las métricas según el orden de KPI proporcionado
      return {
        title: item.name.toUpperCase(),
        metrics: this.orderMetricsByKpi(metrics, item.kpi_name)
      };
    });
  }

  calculateVariation(real: number | undefined | null, program: number | undefined | null): number | any {
    if (real === undefined || program === undefined || real === null || program === null) { return '-'; }
    const result = real - program;
    return this.formatValue(result);
  }

  orderMetricsByKpi(metrics: any[], kpiOrder: string[]): Metric[] {
    const kpiMap = new Map(kpiOrder.map((kpi, index) => [kpi.toUpperCase(), index]));
  
    return metrics.sort((a, b) => {
      // Convertimos los nombres a mayúsculas para evitar problemas de mayúsculas/minúsculas
      const aName = a.name.toUpperCase();
      const bName = b.name.toUpperCase();
  
      // Encuentra el índice del KPI en el nombre de 'a' que coincida con alguno de los strings en 'kpiOrder'
      const aKpiKey = Array.from(kpiMap.keys()).find(kpi => aName.includes(kpi));
      const bKpiKey = Array.from(kpiMap.keys()).find(kpi => bName.includes(kpi));
  
      const aIndex = aKpiKey ? kpiMap.get(aKpiKey) : null;
      const bIndex = bKpiKey ? kpiMap.get(bKpiKey) : null;
  
      if (aIndex === null || bIndex === null) {
        return 0;
      }
  
      return aIndex - bIndex;
    });
  }
  
  formatValue(value: number | undefined): string {
    return value !== undefined && value !== null ? `${value.toFixed(2)}%` : '-';
  }

  getBackgroundColor(periodIndex: number): string {
    return periodIndex % 2 === 0 ? 'bg-sky-50' : 'bg-teal-50';
  }

  isLastColumn(valueIndex: number): boolean {
    return valueIndex === 2;
  }

  getDataItems(endpoint: string): any {
    this.http.get(endpoint).subscribe({
      next: (value: any) => {
        this.items$ = of(this.buildTree(value));
        
        this.items$.subscribe({
          next: (newValue) => {
            this.sections = [];
            console.log('items', newValue);
          },
        });
      },
      error: (err) => {
        console.error('error', err);
      },
      complete: () => {
        const fetchDataKPISemanal = this.fetchDataKPISemanal(
          this.codeLists,
          this.dateArray[0],
          this.dateArray[1]
        );
        const fetchProgramSemanal = this.fetchProgramSemanal(
          this.codeLists,
          this.dateArray[1]
        );
        const fetchKPIMensual = this.fetchKPIMensual(
          this.codeLists,
          this.dateArray[0],
          this.dateArray[1]
        );
        const fetchDataAnual = this.fetchDataAnual(
          this.codeLists,
          this.dateArray[1]
        );
        const fetchProgramAnual = this.fetchProgramAnual(
          this.codeLists,
          this.dateArray[1]
        );

        forkJoin([
          fetchDataKPISemanal,
          fetchProgramSemanal,
          fetchKPIMensual,
          fetchDataAnual,
          fetchProgramAnual,
        ]).subscribe({
          next: (response) => {
            this.kpiArray = this.createKpiArray();
          },
          complete: () => {
            this.items$.subscribe({
              next: (newValue) => {
                this.sections = this.transformData(newValue);
                console.log('sections', this.sections);
              },
            });

          },
          error: (err) => {
            console.error("Error al obtener los datos KPI o programas:", err);
          },
        });
      },
    });
  }

  buildTree(items: Item[]): TreeNode[] {
    const itemMap = new Map<string, TreeNode>();

    items.forEach((item) => {
      const kpiArray = item.kpi
        ? item.kpi.split(", ").map((kpi) => kpi.trim())
        : [];
      const kpiNameArray = item.kpi_name
        ? item.kpi_name.split(", ").map((kpiName) => kpiName.trim())
        : [];
      itemMap.set(item.id, {
        code: item.code,
        name: item.name,
        kpi: kpiArray,
        kpi_name: kpiNameArray,
        level: item.level,
        position: item.position,
        areas: [],
        collectionName: item.collectionName,
      });
      this.setCodeLists(item.code);
    });

    const result: TreeNode[] = [];
    items.forEach((item) => {
      if (item.parent === "") {
        result.push(itemMap.get(item.id)!);
      } else {
        const parentNode = itemMap.get(item.parent);
        if (parentNode) {
          parentNode.areas!.push(itemMap.get(item.id)!);
        }
      }
    });

    result.forEach(this.sortAreas);

    return result;
  }

  sortAreas(node: TreeNode): any {
    node.areas.sort((a, b) => (a.position || 0) - (b.position || 0));
  }

  fetchDataKPISemanal(codes: string[], startDate, endDate): Observable<void> {
    this.fechaSemanal = [startDate, endDate];

    const body = {
      dsCode: "ds-002",
      queryCode: "grmd__cm_dis_util",
      codes: codes.map((code) => `'${code}'`).join(", "),
      startDate: startDate,
      endDate: endDate,
    };

    return this.dashboardDataService.getDataFromAPI(body).pipe(
      map((response: any) => {
        this.dataCM = response.map((item) => {
          return {
            code: item.Code,
            CM: item.CM || 0,
          };
        });

        this.dataDIS = response.map((item) => {
          return {
            code: item.Code,
            DIS: item.DIS || 0,
          };
        });

        this.dataUTIL = response.map((item) => {
          return {
            code: item.Code,
            UTIL: item.UTILIDAD || 0,
          };
        });
      })
    );
  }

  fetchKPIMensual(codes: string[], startDate: string, endDate: string): Observable<void> {
    const start = new Date(startDate);
    let end = new Date(endDate);
    start.setUTCHours(23, 59, 59, 999);
    const dayOfWeek = start.getDay();
    const dayOfMonth = start.getDate();
    end.setUTCHours(23, 59, 59, 999);

    let fechaFinal;

    // Obtener el último día del mes actual
    function getLastDayOfMonth(year, month): any {
      return new Date(year, month + 1, 0); // Día 0 del siguiente mes es el último del mes actual
    }

    const year = start.getFullYear();
    const month = start.getMonth(); // Mes actual (base 0)

    // Obtener el último día del mes y su día de la semana
    const lastDayOfMonth = getLastDayOfMonth(year, month);
    const lastDayOfWeek = lastDayOfMonth.getDay(); // 0: Domingo, ..., 4: Jueves

    if (lastDayOfWeek === 4) {
      // Si el último día del mes es jueves
      console.log('El último día del mes es jueves:', lastDayOfMonth);
      fechaFinal = end; // Usar end como fecha final
    } else if (dayOfMonth <= 2) {
      // Si el día es 1 o 2, usar el último día del mes anterior
      fechaFinal = new Date(year, month - 1, 0);
      console.log(
        'El día es 1 o 2. Mostrando el último día del mes anterior:',
        fechaFinal
      );
    } else if (dayOfMonth === 3 && dayOfWeek === 4) {
      // Si el día es 3 y es jueves
      console.log('Si el día es 3 y es jueves:', start);
      fechaFinal = end;
    } else {
      // Para otros días, usar endDate como fecha final
      console.log('Usar endDate como fecha final:', end);
      fechaFinal = end;
    }

    // Ajustar la fechaFinal al primer día del mes ajustado
    const firstDay = firstDayOfMonth(start);
    console.log('Fecha startDate:', startDate);

    // Configurar this.fechaMensual con las fechas adecuadas
    this.fechaMensual = [startDate, formatDate(fechaFinal)];

    // Construir el cuerpo de la solicitud
    const body = {
      dsCode: "ds-002",
      queryCode: "tid__tablaAreas",
      granularity: "MES",
      codes: codes.map((code) => `'${code}'`).join(", "),
      date: firstDay,
    };

    return this.dashboardDataService.getDataFromAPI(body).pipe(
      map((response: any) => {
        this.dataMensual = response.map((item) => {
          return {
            code: item.code,
            DIS: item.DIS || null,
            UTIL: item.UTIL || null,
            TMEF: item.TMEF || null,
            TMPR: item.TMPR || null,
            CM: item.CDM || null,
            CM_P0: item.CDM_P0 || null,
            DIS_P0: item.DIS_P0 || null,
            UTIL_P0: item.UTIL_P0 || null,
            TMEF_P0: item.TMEF_P0 || null,
            TMPR_P0: item.TMPR_P0 || null,
          };
        });
      })
    );
  }


  fetchDataAnual(codes: string[], queryDate: string): Observable<void> {
    this.fechaAnual = queryDate;

    // Determinar el primer día del año
    const year = new Date(queryDate).getFullYear();
    const startDate = new Date(year, 0, 1);

    // El endDate ahora es simplemente la fecha de consulta
    const endDate = new Date(queryDate);

    // Convertir startDate y endDate a formato YYYY-MM-DD
    const formattedStartDate = startDate.toISOString().split("T")[0];
    const formattedEndDate = endDate.toISOString().split("T")[0];

    const body = {
      dsCode: "ds-002",
      queryCode: "grmd__cm_dis_util",
      codes: codes.map((code) => `'${code}'`).join(", "),
      startDate: formattedStartDate,
      endDate: formattedEndDate,
    };

    return this.dashboardDataService.getDataFromAPI(body).pipe(
      map((response: any) => {
        this.dataAnual = response.map((item) => {
          return {
            code: item.Code,
            DIS: item.DIS || 0,
            UTIL: item.UTILIDAD || 0,
            CM: item.CM || 0,
          };
        });
      })
    );
  }


  fetchDataTMEF(codes: string[], startDate, endDate): Observable<void> {
    const body = {
      dsCode: "ds-002",
      queryCode: "grmd__tmef",
      codes: codes.map((code) => `'${code}'`).join(", "),
      startDate: startDate,
      endDate: endDate,
    };

    return this.dashboardDataService.getDataFromAPI(body).pipe(
      map((response: any) => {
        this.dataTMEF = response.map((item) => {
          return {
            code: item.Code,
            TMEF: item.TMEF,
          };
        });
      })
    );
  }

  fetchDataTMPR(codes: string[], startDate, endDate): Observable<void> {
    const body = {
      dsCode: "ds-002",
      queryCode: "grmd__tmpr",
      codes: codes.map((code) => `'${code}'`).join(", "),
      startDate: startDate,
      endDate: endDate,
    };

    return this.dashboardDataService.getDataFromAPI(body).pipe(
      map((response: any) => {
        this.dataTMPR = response.map((item) => {
          return {
            code: item.Code,
            TMPR: item.TMPR,
          };
        });
      })
    );
  }

  fetchProgramSemanal(codes: string[], endDate): Observable<void> {
    const body = {
      dsCode: "ds-002",
      queryCode: "tid__tablaAreas",
      granularity: "DIA",
      codes: codes.map((code) => `'${code}'`).join(", "),
      date: endDate,
    };

    return this.dashboardDataService.getDataFromAPI(body).pipe(
      map((response: any) => {
        this.dataPAM = response.map((item) => {
          return {
            code: item.code,
            CM_PAM: item.CDM_PAM,
            DIS_PAM: item.DIS_PAM,
            UTIL_PAM: item.UTIL_PAM,
            TMEF_PAM: item.TMEF_PAM,
            TMPR_PAM: item.TMPR_PAM,
          };
        });
      })
    );
  }

  fetchProgramAnual(codes: string[], queryDate: string): Observable<void> {
    // Determinar el primer día del año
    const year = new Date(queryDate).getFullYear();
    const startDate = new Date(year, 0, 1);

    // El endDate ahora es simplemente la fecha de consulta
    const endDate = new Date(queryDate);

    // Convertir startDate y endDate a formato YYYY-MM-DD
    const formattedStartDate = startDate.toISOString().split('T')[0];
    const formattedEndDate = endDate.toISOString().split('T')[0];

    const body = {
      dsCode: 'ds-002',
      queryCode: 'grmd__p0_anual',
      codes: codes.map((code) => `'${code}'`).join(', '),
      start_date: formattedStartDate,
      end_date: formattedEndDate,
    };

    return this.dashboardDataService
      .getDataFromAPI(body)
      .pipe(map((response: any) => {}));
  }

  setCodeLists(code: string): void {
    if (code !== "") {
      this.codeLists.push(code);
    }
  }

  createKpiArray(): any[] {
    // Crear mapas para P0 y PAM para búsqueda rápida por código
    const pamMapSemanal = new Map<string, any>();
    const p0AnualMap = new Map<string, any>();

    if (this.dataPAM) {
      this.dataPAM.forEach((item) => pamMapSemanal.set(item.code, item));
    }

    if (this.dataP0Anual) {
      this.dataP0Anual.forEach((item) => p0AnualMap.set(item.code, item));
    }

    // Crear un conjunto de todos los códigos únicos
    const allCodes = new Set([
      ...this.dataDIS.map((data) => data.code),
      ...this.dataUTIL.map((data) => data.code),
      ...this.dataCM.map((data) => data.code),
    ]);

    // Crear el arreglo Semanal con valores P0 y PAM
    const semanal = Array.from(allCodes)
      .map((code) => {
        const dis = this.dataDIS.find((item) => item.code === code);
        const util = this.dataUTIL.find((item) => item.code === code);
        const cm = this.dataCM.find((item) => item.code === code);
        const pam = pamMapSemanal.get(code);

        return {
          code: code,
          kpi: 'DIS',
          value: dis ? dis.DIS : null,
          programa: pam ? pam.DIS_PAM : null,
        };
      })
      .concat(
        Array.from(allCodes).map((code) => {
          const util = this.dataUTIL.find((item) => item.code === code);
          const pam = pamMapSemanal.get(code);

          return {
            code: code,
            kpi: 'UTIL',
            value: util ? util.UTIL : null,
            programa: pam ? pam.UTIL_PAM : null,
          };
        })
      )
      .concat(
        Array.from(allCodes).map((code) => {
          const cm = this.dataCM.find((item) => item.code === code);
          const pam = pamMapSemanal.get(code);

          return {
            code: code,
            kpi: 'CM',
            value: cm ? cm.CM : null,
            programa: pam ? pam.CM_PAM : null,
          };
        })
      );

    // Crear el arreglo Mensual con valores reales o cero si no están disponibles
    const mensual = Array.from(allCodes)
      .map((code) => {
        const dis = this.dataDIS.find((item) => item.code === code);
        const mensualData = this.dataMensual.find((item) => item.code === code);

        return {
          code: code,
          kpi: 'DIS',
          value: mensualData ? mensualData.DIS : dis ? dis.DIS : null,
          programa: mensualData ? mensualData.DIS_P0 : dis ? dis.DIS_P0 : null,
        };
      })
      .concat(
        Array.from(allCodes).map((code) => {
          const util = this.dataUTIL.find((item) => item.code === code);
          const mensualData = this.dataMensual.find(
            (item) => item.code === code
          );
          return {
            code: code,
            kpi: 'UTIL',
            value: mensualData ? mensualData.UTIL : util ? util.UTIL : null,
            programa: mensualData
              ? mensualData.UTIL_P0
              : util
              ? util.UTIL_P0
              : null, // Ajuste para usar P0 para el programa mensual
          };
        })
      )
      .concat(
        Array.from(allCodes).map((code) => {
          const cm = this.dataCM.find((item) => item.code === code);
          const mensualData = this.dataMensual.find(
            (item) => item.code === code
          );
          return {
            code: code,
            kpi: 'CM',
            value: mensualData ? mensualData.CM : cm ? cm.CM : null,
            programa: mensualData ? mensualData.CM_P0 : cm ? cm.CM_P0 : null,
          };
        })
      );

    // Crear el arreglo Anual con valores reales
    const anual = Array.from(allCodes)
      .map((code) => {
        const dis = this.dataDIS.find((item) => item.code === code);
        const p0 = p0AnualMap.get(code);
        const anualData = this.dataAnual.find((item) => item.code === code);

        return {
          code: code,
          kpi: 'DIS',
          value: anualData ? anualData.DIS : dis ? dis.DIS : null,
          programa: p0 ? p0.DIS_P0 : null,
        };
      })
      .concat(
        Array.from(allCodes).map((code) => {
          const util = this.dataUTIL.find((item) => item.code === code);
          const p0 = p0AnualMap.get(code);
          const anualData = this.dataAnual.find((item) => item.code === code);

          return {
            code: code,
            kpi: 'UTIL',
            value: anualData ? anualData.UTIL : util ? util.UTIL : null,
            programa: p0 ? p0.UTIL_P0 : null,
          };
        })
      )
      .concat(
        Array.from(allCodes).map((code) => {
          const cm = this.dataCM.find((item) => item.code === code);
          const p0 = p0AnualMap.get(code);
          const anualData = this.dataAnual.find((item) => item.code === code);

          return {
            code: code,
            kpi: 'CM',
            value: anualData ? anualData.CM : cm ? cm.CM : null,
            programa: p0 ? p0.CM_P0 : null,
          };
        })
      );

    this.tituloSemanal = this.fechaSemanal[0].split('-').reverse().join('/') + ' al ' + this.fechaSemanal[1].split('-').reverse().join('/');


    // Mostraremos la fecha mensual como 'dd-MM-yyyy' al 'dd-MM-yyyy' donde usaremos el this.fechaMensual que es un array con dos fechas
    // this.tituloMensual = this.fechaMensual[0].split('-').reverse().join('/') + ' al ' + this.fechaMensual[1].split('-').reverse().join('/');
    this.tituloMensual = getMonthName(this.fechaMensual[0]).toUpperCase();
    const fechaAnual = new Date(this.fechaAnual.split('T')[0]);

    this.tituloAnual =
      '01/01/' +
      fechaAnual.getFullYear() +
      ' al ' +
      this.fechaAnual.split('T')[0].split('-').reverse().join('/');

    this.items$
      .pipe(
        map((objectsArray) =>
          objectsArray.map((obj) => {
            // Recorrer las áreas y agregar elementos a semanal, mensual y anual segun el code
            obj.kpi.forEach((mainKpi) => {
              obj.areas.forEach((area) => {
                if (!area["semanal"] && !area["mensual"] && !area["anual"]) {
                  area["semanal"] = [];
                  area["mensual"] = [];
                  area["anual"] = [];
                }
                const newSemanal = semanal.find(
                  (kpi) => kpi.code === area.code && kpi.kpi === mainKpi
                );
                const newMensual = mensual.find(
                  (kpi) => kpi.code === area.code && kpi.kpi === mainKpi
                );
                const newAnual = anual.find(
                  (kpi) => kpi.code === area.code && kpi.kpi === mainKpi
                );
                if (newSemanal) {
                  area["semanal"].push(newSemanal);
                }
                if (newMensual) {
                  area["mensual"].push(newMensual);
                }
                if (newAnual) {
                  area["anual"].push(newAnual);
                }
              });
            });
            return obj;
          })
        )
      )
      .subscribe({
        complete: () => {
          this.exportData.emit(this.items$);
        },
      });

    this.csvService.setTitles(
      this.tituloSemanal,
      this.tituloMensual,
      this.tituloAnual
    );
    return [
      { title: this.tituloSemanal, kpis: semanal },
      { title: this.tituloMensual, kpis: mensual },
      { title: this.tituloAnual, kpis: anual },
    ];
  }
}
