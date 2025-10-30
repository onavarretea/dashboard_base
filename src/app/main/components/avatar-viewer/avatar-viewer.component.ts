import { Component, OnInit, Inject } from '@angular/core';
import {  MatDialogRef,  MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FusePerfectScrollbarDirective } from '../../../../@fuse/directives/fuse-perfect-scrollbar/fuse-perfect-scrollbar.directive';
import { MatIcon } from '@angular/material/icon';
import { MatIconButton } from '@angular/material/button';

@Component({
    selector: 'app-avatar-viewer',
    templateUrl: './avatar-viewer.component.html',
    styleUrls: ['./avatar-viewer.component.scss'],
    standalone: true,
    imports: [MatIconButton, MatIcon, FusePerfectScrollbarDirective]
})
export class AvatarViewerDialogComponent implements OnInit {

  imageUrl = '';
  name = '';
  jobTitle = '';
  notes = '';
  constructor(public matDialogRef: MatDialogRef<AvatarViewerDialogComponent>,
              @Inject(MAT_DIALOG_DATA) private _data: any) { 
                this.imageUrl = _data.imageUrl;
                this.name = _data.name;
                this.jobTitle = _data.jobTitle;
                this.notes = _data.notes;
              }

  ngOnInit() {
  }

}
