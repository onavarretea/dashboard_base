import { Component } from '@angular/core';
import { MatDialogRef, MatDialogTitle, MatDialogContent, MatDialogActions } from '@angular/material/dialog';
import { UntypedFormGroup, UntypedFormBuilder, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatInput } from '@angular/material/input';
import { MatIcon } from '@angular/material/icon';
import { MatFormField, MatLabel, MatSuffix } from '@angular/material/form-field';

@Component({
    selector: 'confirm-dialog-documents',
    templateUrl: './confirm-dialog-documents.component.html',
    styleUrls: ['./confirm-dialog-documents.component.scss'],
    standalone: true,
    imports: [MatDialogTitle, MatDialogContent, FormsModule, ReactiveFormsModule, MatFormField, MatLabel, MatIcon, MatSuffix, MatInput, MatDialogActions, MatButton]
})
export class ConfirmDialogDocumentsComponent
{
    public confirmMessage: string;

    public includeComment:boolean = false;

    recordForm: UntypedFormGroup;

    constructor(public dialogRef: MatDialogRef<ConfirmDialogDocumentsComponent>,private _formBuilder: UntypedFormBuilder){
        this.recordForm = this._formBuilder.group({
            comments : ["",[Validators.required]]
        })
    }

}
