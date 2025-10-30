import { Component, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import {
  animate,
  state,
  style,
  transition,
  trigger,
} from '@angular/animations';
import { TidDteService } from './services/tid-dte.service';
import { ActivatedRoute, Router } from '@angular/router';
import { TreeNode } from './models/tree-node.model';
import { HttpClient } from '@angular/common/http';
import { DashboardDataService } from './services/dashboard-data.service';
import { ExpandedTableComponent } from './components/expanded-table/expanded-table.component';
import { DatePickersComponent } from './shared/date-pickers/date-pickers.component';
import { CommonModule, NgClass } from '@angular/common';
import { SemaforoComponent } from './components/semaforo/semaforo.component';
import { TidService } from './services/tid.service';
import { DivisionNamePipe } from 'app/main/pipes/division-name.pipe';
import { NewDatePickersComponent } from './shared/new-date-pickers/new-date-pickers.component';
import { getYesterday } from 'app/main/utils/get-yesterday';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-tid',
  templateUrl: './tid.component.html',
  styleUrls: ['./tid.component.scss'],
  animations: [
    trigger('detailExpand', [
      state('collapsed', style({ height: '0px', minHeight: '0' })),
      state('expanded', style({ height: '*' })),
      transition(
        'expanded <=> collapsed',
        animate('225ms cubic-bezier(0.4, 0.0, 0.2, 1)')
      ),
    ]),
  ],
  standalone: true,
  imports: [
    NgClass,
    DatePickersComponent,
    ExpandedTableComponent,
    SemaforoComponent,
    DivisionNamePipe,
    NewDatePickersComponent,
    MatMenuModule,
    MatButtonModule,
    CommonModule
  ],
})
export class TidComponent implements OnInit, OnChanges {
  public granularity = 'SEM';
  public treeData: TreeNode[];
  public codeLists: string[] = [];
  public date = '2024-07-01';
  public dateArray: any[] = [];
  public dateDay: any = '';
  public dataKPIs: any[] = [];
  public dataDayKPIs: any[] = [];
  public division: string;

  constructor(
    private tidDteService: TidDteService,
    private router: Router,
    private http: HttpClient,
    private dashboardDataService: DashboardDataService,
    private tidService: TidService,
    private route: ActivatedRoute
  ) {
    this.route.url.subscribe(urlSegments => {
      if (urlSegments.length > 0) {
        this.division = urlSegments[urlSegments.length - 1].path;
      }
    });
  }

  ngOnInit(): void {
    console.log(this.division);
    this.onChangeGranularity();
    this.getDataPB();
  }

  ngOnChanges(changes: SimpleChanges): void {}

  getDataPB(): void {
    this.tidService.getDataPB(this.division).subscribe({
      next: (response: TreeNode[]) => {
        this.treeData = this.buildTree(response);
        console.log(this.treeData);
      }
    });
  }

  getNodeDataKPI(code: string): any {
    return this.dataKPIs.find((item) => item.code === code);
  }

  setGranularity(granularity: string): void {
    this.granularity = granularity;
    this.onChangeGranularity();
  }

  navigateToGRMD(): void {
    this.router.navigate(['/apps/tableros/grmd']);
  }

  onChangeGranularity(granularity: string = 'SEM'): void {
    this.tidDteService.getAllKPI(
      this.granularity,
      this.codeLists.map((code) => `'${code}'`).join(', '),
      this.date
    );
  }

  setDate(date: any[]): void {
    this.dateArray = date;
  }

  setDateDay(date: any): void {
    this.dateDay = date;
  }

  formatearFechaDay(fecha: string): string {
    const dateUTC = new Date(`${fecha}T00:00:00Z`);
    const dateLocal = new Date(
      dateUTC.getTime() + dateUTC.getTimezoneOffset() * 60000
    );
    const dia = dateLocal.getDate();
    return `DÍA ${dia}`;
  }

  formatearFecha(fecha: string): string {
    const meses = [
      'enero',
      'febrero',
      'marzo',
      'abril',
      'mayo',
      'junio',
      'julio',
      'agosto',
      'septiembre',
      'octubre',
      'noviembre',
      'diciembre',
    ];

    const dateUTC = new Date(`${fecha}T00:00:00Z`);
    const dateLocal = new Date(
      dateUTC.getTime() + dateUTC.getTimezoneOffset() * 60000
    );

    const dia = dateLocal.getDate();
    const mes = dateLocal.getMonth();
    const año = dateLocal.getFullYear();

    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);

    if (dateLocal > hoy) {
      const diaHoy = hoy.getDate();
      const mesHoy = hoy.getMonth();
      const añoHoy = hoy.getFullYear();

      return `${diaHoy} DE ${meses[mesHoy].toUpperCase()} DE ${añoHoy}`;
    } else {
      const nombreMes = meses[mes].toUpperCase();
      return `${dia} DE ${nombreMes} DE ${año}`;
    }
  }

  buildTree(items: TreeNode[]): TreeNode[] {
    const map = new Map<string, TreeNode>();
    const roots: TreeNode[] = [];

    // Crear un mapa de nodos por ID
    items.forEach((item) =>
      map.set(item.id, { ...item, children: [], expanded: false })
    );
    // Construir el árbol
    map.forEach((node) => {
      if (node.parent) {
        const parent = map.get(node.parent);
        if (parent) {
          parent.children!.push(node);
        }
      } else {
        roots.push(node);
      }
    });

    return roots;
  }

  trackByFn(index: number, item: any): any {
    return item.id;
  }

  getFullDateFromYesterday(): any {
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
