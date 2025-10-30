import {
  Component,
  Inject,
  Input,
  OnChanges,
  OnInit,
  SimpleChanges,
  ViewEncapsulation,
} from '@angular/core';
import {
  animate,
  state,
  style,
  transition,
  trigger,
} from '@angular/animations';
import { Subscription } from 'rxjs';
import { TreeNode } from '../../models/tree-node.model';
import { DashboardDataService } from '../../services/dashboard-data.service';
import { ActivatedRoute } from '@angular/router';
import { NgClass, NgFor, NgIf } from '@angular/common';
import { MatIcon } from '@angular/material/icon';
import { RoundToTwoDecimalsPipe } from 'app/main/pipes/round-to-two-decimals.pipe';
import { HoursToTimePipe } from 'app/main/pipes/hours-to-time.pipe';
import { SemaforoComponent } from '../semaforo/semaforo.component';
import { RoundTOneDecimalsPipe } from 'app/main/pipes/round-to-one-decimals.pipe';
import { TidService } from '../../services/tid.service';
import { MatProgressBar } from '@angular/material/progress-bar';

@Component({
  selector: 'app-expanded-table',
  templateUrl: './expanded-table.component.html',
  styleUrls: ['./expanded-table.component.scss'],
  encapsulation: ViewEncapsulation.None,
  animations: [
    trigger('detailExpand', [
      state('collapsed, void', style({ height: '0px', minHeight: '0' })),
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
    NgIf,
    MatIcon,
    NgFor,
    RoundToTwoDecimalsPipe,
    RoundTOneDecimalsPipe,
    HoursToTimePipe,
    SemaforoComponent,
    MatProgressBar
  ],
})
export class ExpandedTableComponent implements OnInit, OnChanges {

  constructor(
    private dashboardDataService: DashboardDataService,
    private activatedRoute: ActivatedRoute,
    private tidService: TidService
  ) { }

  public sharedGranularity = '';
  public sharedDate: any[] = [];
  public sharedCodeLists: any[] = [];
  public sharedDataKPIs: any[] = [];
  public sharedDateDay: any = '';
  public isChange = false;

  @Input() node: TreeNode | undefined;
  @Input() code: string | undefined;
  @Input() granularity = '';
  @Input() date: any[] = [];
  @Input() dateDay: any;
  @Input() codeLists: any[] = [];
  @Input() dataKPIs: any[] = [];

  ngOnInit(): void {
    if (this.granularity !== '') {
      this.sharedGranularity = this.granularity;
    }

    if (this.date.length > 0) {
      this.sharedDate = this.date;
    }

    if (this.codeLists) {
      this.sharedCodeLists = this.codeLists;
    }

    if (this.dataKPIs) {
      this.sharedDataKPIs = this.dataKPIs;
    }

    if (this.dateDay) {
      this.sharedDateDay = this.dateDay;
    }

    if (this.code) {
      this.fetchDataKPIUnique();
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (this.granularity !== '') {
      this.sharedGranularity = this.granularity;
    }

    if (this.date.length > 0) {
      this.sharedDate = this.date;
    }

    if (this.codeLists) {
      this.sharedCodeLists = this.codeLists;
    }

    if (this.dateDay) {
      this.sharedDateDay = this.dateDay;
      this.fetchDataKPIUnique();
    }

    if (changes.date) {
      this.fetchDataKPIUnique();
    }

    if (changes.code && changes.code.currentValue) {
      this.fetchDataKPIUnique();
    }
  }

  fetchDataKPIUnique(): void {
    this.isChange = false;
    this.codeLists = [this.code];
    this.tidService.fetchDataKPI(this.codeLists, this.granularity, this.date[0]).subscribe({
      next: (response: any) => {
        this.sharedDataKPIs = response;
      }, complete: () => {
        if (this.granularity === 'MES') {
          this.fetchDataPAM();
        } else {
          this.isChange = true;
        }
      }
    });
  }

  fetchDataPAM(): void {
    console.log('fetchDataPAM', this.codeLists, this.dateDay);
    this.tidService.fetchDateDayKPI(this.codeLists, this.dateDay).subscribe({
      next: (response: any) => {
        if (this.sharedDataKPIs.length !== 0 && response.length !== 0) {
          this.sharedDataKPIs[0].CDM_PAM = response[0].CDM_PAM;
          this.sharedDataKPIs[0].DIS_PAM = response[0].DIS_PAM;
          this.sharedDataKPIs[0].UTIL_PAM = response[0].UTIL_PAM;
          this.sharedDataKPIs[0].TMEF_PAM = response[0].TMEF_PAM;
          this.sharedDataKPIs[0].TMPR_PAM = response[0].TMPR_PAM;
        }
      }, complete: () => {
        this.isChange = true;
      }
    });
  }

  getSharedGranularity(): string {
    return this.sharedGranularity;
  }

  getSharedKPIs(): any {
    return this.sharedDataKPIs;
  }

  getSharedCodeLists(): any {
    return this.sharedCodeLists;
  }

  toggleChildren(item: TreeNode): void {
    item.expanded = !item.expanded;
    if (!item.expanded) {
      this.closeDescendants(item);
    }
  }

  closeDescendants(item: TreeNode): void {
    if (item.children) {
      item.children.forEach((child: TreeNode) => {
        child.expanded = false;
        this.closeDescendants(child);
      });
    }
  }

  getNodeData(code: string): any {
    return this.sharedDataKPIs.find(
      (item) => item.code === code
    );
  }
}
