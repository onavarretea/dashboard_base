import { Component } from '@angular/core';
import { MatDialogRef, MatDialogTitle, MatDialogContent, MatDialogActions } from '@angular/material/dialog';
import { FormGroup, UntypedFormBuilder,Validators } from '@angular/forms';
import { MatButton } from '@angular/material/button';

@Component({
    selector: 'fuse-confirm-dialog',
    templateUrl: './confirm-dialog.component.html',
    styleUrls: ['./confirm-dialog.component.scss'],
    standalone: true,
    imports: [MatDialogTitle, MatDialogContent, MatDialogActions, MatButton]
})
export class FuseConfirmDialogComponent
{
    public confirmMessage: string;
    constructor(public dialogRef: MatDialogRef<FuseConfirmDialogComponent>,private _formBuilder: UntypedFormBuilder){
    }
}
