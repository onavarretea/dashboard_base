import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PrincipalComponent } from './principal/principal.component';
import { RouterModule, Routes } from '@angular/router';
import { SecurityGuard } from 'app/main/guards/security.guard';

import { MatButtonModule } from '@angular/material/button';
import { MAT_DATE_LOCALE, MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatTableModule } from '@angular/material/table';
import { PrincipalService } from './principal/principal.service';
import { NgApexchartsModule } from 'ng-apexcharts';
import { DistritosComponent } from './distritos/distritos.component';
import { DivisionMapsComponent } from 'app/main/components/division-maps/division-maps.component';
import { DistrictDashboardComponent } from 'app/main/components/district-dashboard/district-dashboard.component';

import { DistritosService } from 'app/main/services/distritos.service';
import { TidComponent } from './tid/tid.component';
import { DatePickersComponent } from './tid/shared';
import { ExpandedTableComponent } from './tid/components/expanded-table/expanded-table.component';
import { ReactiveFormsModule } from '@angular/forms';
import { GRMDComponent } from './grmd/grmd.component';
import { TidHomeComponent } from './tid/pages/tid-home.component';

// const routes: Routes = [{ path: 'principal', component: PrincipalComponent, canActivate: [SecurityGuard], pathMatch: 'full' }, { path: 'divisiones', canActivate: [SecurityGuard], component: DistritosComponent, children: [{ path: '', component: DivisionMapsComponent }, { path: ':areaCode2', component: DistrictDashboardComponent }, { path: ':areaCode2/:areaCode3', component: DistrictDashboardComponent }, { path: ':areaCode2/:areaCode3/:areaCode4', component: DistrictDashboardComponent }, { path: ':areaCode2/:areaCode3/:areaCode4/:areaCode5', component: DistrictDashboardComponent }, { path: ':areaCode2/:areaCode3/:areaCode4/:areaCode5/:areaCode6', component: DistrictDashboardComponent },], }, { path: 'divisiones/chuquicamata', canActivate: [SecurityGuard], component: DistritosComponent, children: [{ path: '', component: DivisionMapsComponent }, { path: ':areaCode2', component: DistrictDashboardComponent }, { path: ':areaCode2/:areaCode3', component: DistrictDashboardComponent }, { path: ':areaCode2/:areaCode3/:areaCode4', component: DistrictDashboardComponent },], }, { path: 'divisiones/:areaCode2/hidrometalurgia', canActivate: [SecurityGuard], component: DistritosComponent, children: [{ path: '', component: DivisionMapsComponent }, { path: ':areaCode3', component: DistrictDashboardComponent }, { path: ':areaCode3/:areaCode4', component: DistrictDashboardComponent }, { path: ':areaCode3/:areaCode4/:areaCode5', component: DistrictDashboardComponent }, { path: ':areaCode3/:areaCode4/:areaCode5/:areaCode6', component: DistrictDashboardComponent },], }, { path: 'divisiones/:areaCode2/planta-sewell', canActivate: [SecurityGuard], component: DistritosComponent, children: [{ path: '', component: DivisionMapsComponent }, { path: ':areaCode3', component: DistrictDashboardComponent }, { path: ':areaCode3/:areaCode4', component: DistrictDashboardComponent }, { path: ':areaCode3/:areaCode4/:areaCode5', component: DistrictDashboardComponent }, { path: ':areaCode3/:areaCode4/:areaCode5/:areaCode6', component: DistrictDashboardComponent },], },];

const routes: Routes = [
  {
    path: 'divisiones/',
    redirectTo: 'divisiones',
  },
  {
    path: 'principal',
    component: PrincipalComponent,
    canActivate: [SecurityGuard],
  },
  {
    path: 'divisiones/chuquicamata',
    canActivate: [SecurityGuard],
    component: DistritosComponent,
    children: [
      {
        path: '',
        component: DivisionMapsComponent,
      },
      {
        path: ':areaCode2',
        component: DistrictDashboardComponent,
      },
      {
        path: ':areaCode2/:areaCode3',
        component: DistrictDashboardComponent,
      },
      {
        path: ':areaCode2/:areaCode3/:areaCode4',
        component: DistrictDashboardComponent,
      },
    ],
  },
  {
    path: 'divisiones',
    canActivate: [SecurityGuard],
    component: DistritosComponent,
    children: [
      {
        path: '',
        component: DivisionMapsComponent,
      },
      {
        path: ':areaCode2',
        component: DistrictDashboardComponent,
      },
      {
        path: ':areaCode2/:areaCode3',
        component: DistrictDashboardComponent,
      },
      {
        path: ':areaCode2/:areaCode3/:areaCode4',
        component: DistrictDashboardComponent,
      },
      {
        path: ':areaCode2/:areaCode3/:areaCode4/:areaCode5',
        component: DistrictDashboardComponent,
      },
      {
        path: ':areaCode2/:areaCode3/:areaCode4/:areaCode5/:areaCode6',
        component: DistrictDashboardComponent,
      },
      {
        path: ':areaCode2/:areaCode3/:areaCode4/:areaCode5/:areaCode6/:areaCode7',
        component: DistrictDashboardComponent,
      },
      {
        path: ':areaCode2/:areaCode3/:areaCode4/:areaCode5/:areaCode6/:areaCode7/:areaCode8',
        component: DistrictDashboardComponent,
      },
      {
        path: ':areaCode2/:areaCode3/:areaCode4/:areaCode5/:areaCode6/:areaCode7/:areaCode8/:areaCode9',
        component: DistrictDashboardComponent,
      },
      {
        path: ':areaCode2/:areaCode3/:areaCode4/:areaCode5/:areaCode6/:areaCode7/:areaCode8/:areaCode9/:areaCode10',
        component: DistrictDashboardComponent,
      }
    ],
  },
  {
    path: 'tid',
    component: TidHomeComponent,
    canActivate: [SecurityGuard],
  },
  {
    path: 'tid/:division',
    component: TidComponent,
    canActivate: [SecurityGuard],
  },
  {
    path: 'grmd',
    component: GRMDComponent,
    canActivate: [SecurityGuard],
  },
];

@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    MatIconModule,
    NgApexchartsModule,
    MatProgressBarModule,
    MatButtonModule,
    MatTableModule,
    MatExpansionModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
    PrincipalComponent,
    DistritosComponent,
    TidComponent,
    DatePickersComponent,
    ExpandedTableComponent,
    GRMDComponent,
  ],
  exports: [DatePickersComponent, ExpandedTableComponent],
  providers: [
    PrincipalService,
    DistritosService,
    { provide: MAT_DATE_LOCALE, useValue: 'es-ES' },
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class TablerosModule {}
