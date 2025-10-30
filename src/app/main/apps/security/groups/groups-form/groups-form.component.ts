import { Component, Inject, ViewEncapsulation } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import {  MAT_DIALOG_DATA,  MatDialogRef } from '@angular/material/dialog';
import { Feature, UserGroup } from 'app/main/models/security.model';
import { GroupsService } from '../groups.service';
import { MatInput } from '@angular/material/input';
import { MatFormField, MatLabel, MatSuffix } from '@angular/material/form-field';
import { FusePerfectScrollbarDirective } from '../../../../../../@fuse/directives/fuse-perfect-scrollbar/fuse-perfect-scrollbar.directive';
import { MatIcon } from '@angular/material/icon';
import { MatIconButton, MatButton } from '@angular/material/button';
import { FlexModule } from '@angular/flex-layout/flex';
import { MatToolbar, MatToolbarRow } from '@angular/material/toolbar';


@Component({
    selector: 'groups-group-form-dialog',
    templateUrl: './groups-form.component.html',
    styleUrls: ['./groups-form.component.scss'],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [MatToolbar, MatToolbarRow, FlexModule, MatIconButton, MatIcon, FusePerfectScrollbarDirective, FormsModule, ReactiveFormsModule, MatFormField, MatLabel, MatSuffix, MatInput, MatButton]
})

export class GroupsGroupFormDialogComponent {
  action: string;
  feature: Feature;
  system: string;
  group: UserGroup;

  groupForm: UntypedFormGroup;
  dialogTitle: string;
  disabled = false;
  features: any[] = [];
  users: any[] = [];

  visible = true;
  selectable = true;
  removable = true;

  eventImport = {};
  returnJSON = true;

  constructor(
      public matDialogRef: MatDialogRef<GroupsGroupFormDialogComponent>,
      @Inject(MAT_DIALOG_DATA) private _data: any,
      private _formBuilder: UntypedFormBuilder,
      private _dataService: GroupsService
  )
  {

      this.eventImport = {
        onImport: this.onImport
      }

      // Set the defaults
      this.action = _data.action;

      if ( this.action === 'edit' )
      {
          this.dialogTitle = 'Editar Grupo';
          this.group = _data.record;
          // if (typeof this.feature.groups === 'string') {
          //     for (const g of this.feature.groups.replace(/\s/g, '').split(',')) {
          //         if (g !== '') {
          //             const group = {
          //                 id: g,
          //                 name: _dataService.recordGroups.find( (_group: FeatureGroup) => _group.id === g ).name
          //             };   
          //             this.groups.push(group);
          //         }
          //     }
          // }
          
          this.disabled = true;
          
      }
      else
      {
          this.dialogTitle = 'Nuevo Grupo';
          this.group = new UserGroup({});
      }

      this.groupForm = this.createForm();

  }

  onImport(result: any): void {
    console.log('Resultado: ===> ' , result);
  }
  // remove(group: any): void {
  //     const data = {
  //         group: group.id,
  //         feature: this.feature.id,
  //         checked: false
  //     };
  //     this._dataService.actionGroup(data);
  //     const index = this.groups.indexOf(group);
  //     if (index >= 0) {
  //       this.groups.splice(index, 1);
  //     }
  //     this._dataService.getFeatures();
  //   }

    createForm(): UntypedFormGroup
  {
      return this._formBuilder.group({
          id          : [this.group.id],
          name        : [this.group.name],
          description : [this.group.description],
          members     : [this.group.members],
          enabled     : [this.group.enabled],
      });
  }
}
