import { AfterViewInit, Component, OnInit } from '@angular/core';
import { AsyncPipe, DatePipe } from '@angular/common';
import { map } from 'rxjs/operators';
import { Observable, of } from 'rxjs';
import { environment } from 'environments/environment.development';
import { HttpClient } from '@angular/common/http';
import { GRMDTableComponent } from './components/table/grmd-table.component';
import { DatePickersComponent, GRMDDatePickersComponent } from '../tid/shared';
import { CsvService } from './services/csv.service';

@Component({
    selector: 'app-grmd',
    templateUrl: './grmd.component.html',
    styleUrls: ['./grmd.component.scss'],
    providers: [DatePipe],
    standalone: true,
    imports: [
        DatePipe,
        GRMDTableComponent,
        DatePickersComponent,
        AsyncPipe,
        GRMDDatePickersComponent
    ],
})
export class GRMDComponent implements OnInit {
    date = new Date();
    granularity: any;
    dateArray: any;
    dataKPIs: any;
    group$: Observable<any[]>;
    endpoint: string;
    allTablesData: any[] = [];
    dataExcel: any[];

    constructor(
        private http: HttpClient,
        private csvService: CsvService,
    ) { }

    ngOnInit(): void {
        this.getDataPB();
    }

    getDataPB(): void {
        this.http.get(`${environment.api_pocketbase}/api/collections/GRMD_ROUTES`).subscribe({
            next: (response: any) => {
                console.log('getDataPB response', response);
                this.group$ = of(
                    response.map((item: any, index: number) => {
                        return item.ENDPOINT;
                    })
                );
            },
            error: (error) => {
                console.log('error', error);
            },
        });
    }

    setDate(date: any[]): void {
        this.dateArray = date;
        this.allTablesData = [];
    }

    arrayForExcel(): any[] {
        let dataExcel = [];
        let dataOrder = [];
        if (this.allTablesData) {
            this.allTablesData.forEach((obj) => {
                dataOrder = obj.kpi;
                let dataForTable: any[] = [];
                obj.areas.forEach((area) => {
                    let maxLength;
                    if (area.semanal.length > 0) {
                        maxLength = Math.max(
                            area.semanal.length,
                            area.mensual.length,
                            area.anual.length
                        );
                    }
                    for (let i = 0; i < maxLength; i++) {
                        const indexKpi = obj.kpi.indexOf(area.semanal[i].kpi);
                        const kpi_name = obj.kpi_name[indexKpi];

                        const semanal = { ...area.semanal[i] } || {
                            kpi: '',
                            value: 0,
                            programa: 0,
                        };

                        const mensual = area.mensual[i] || {
                            kpi: '',
                            value: 0,
                            programa: 0,
                        };
                        const anual = area.anual[i] || {
                            kpi: '',
                            value: 0,
                            programa: 0,
                        };
                        dataForTable.push({
                            name: obj.name,
                            level: obj.level,
                            position: obj.position,
                            area_level: area.level,
                            area_position: area.position,
                            area_name: kpi_name + ' ' + area.name,
                            kpi: semanal.kpi || mensual.kpi || anual.kpi,
                            semanal_value: semanal.value,
                            semanal_programa: semanal.programa,
                            mensual_value: mensual.value,
                            mensual_programa: mensual.programa,
                            anual_value: anual.value,
                            anual_programa: anual.programa,
                        });
                    }
                    
                    
                });
                dataExcel.push({
                    data: dataForTable,
                    order: dataOrder,
                    group: obj.collectionName,
                });
            });
        }
        return dataExcel;
    }

    onExportData(event: Observable<any>) {
        event.subscribe({
            next: (value) => {
                this.allTablesData.push(...value);
            },
            complete: () => {
                this.dataExcel = this.arrayForExcel();
            }
        });
    }

    exportToExcel() {
        this.csvService.exportToExcel(this.dataExcel);
    }

    printPDF() {
        window.print();
    }
}
