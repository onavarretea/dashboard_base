import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import {  MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import {  MatMenuModule } from '@angular/material/menu';
import { MatToolbarModule } from '@angular/material/toolbar';

import { FuseShortcutsModule } from '@fuse/components';


import { ToolbarComponent } from 'app/layout/components/toolbar/toolbar.component';
import {  MatDialogModule } from '@angular/material/dialog';
import { DialogComponent } from '../dialog/dialog.component';

import {  MatCheckboxModule } from '@angular/material/checkbox';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatBadgeModule } from '@angular/material/badge';
import {  MatFormFieldModule } from '@angular/material/form-field';
import {  MatInputModule } from '@angular/material/input';
import {  MatSnackBar,  MatSnackBarModule } from '@angular/material/snack-bar';
import { MatRippleModule } from '@angular/material/core';
import {  MatTableModule } from '@angular/material/table';
import {  MatTooltipModule } from '@angular/material/tooltip';


import { MyProfileFormDialogComponent } from '../../../main/apps/my-profile/my-profile.component';
import { AvatarViewerDialogComponent } from 'app/main/components/avatar-viewer/avatar-viewer.component';
import { DataService } from '../../../main/services/data.service';



@NgModule({
    imports: [
    RouterModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatToolbarModule,
    MatDialogModule,
    FuseShortcutsModule,
    MatButtonModule,
    MatCheckboxModule,
    MatDatepickerModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatMenuModule,
    MatRippleModule,
    MatTableModule,
    MatToolbarModule,
    MatTooltipModule,
    MatSnackBarModule,
    MatBadgeModule,
    ToolbarComponent,
    MyProfileFormDialogComponent
],
    exports: [
        ToolbarComponent
    ],
    providers: [
        DataService
    ]
})
export class ToolbarModule
{
}
