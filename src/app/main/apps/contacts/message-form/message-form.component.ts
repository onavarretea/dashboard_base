import { Component, OnInit, ViewEncapsulation, Inject } from '@angular/core';
import { fuseAnimations } from '../../../../../@fuse/animations/index';
import { Notification, User } from '../../../models/security.model';
import { UntypedFormGroup, UntypedFormBuilder, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import {  MatDialogRef,  MAT_DIALOG_DATA } from '@angular/material/dialog';
import {  MatDialog } from '@angular/material/dialog';
import { UsersService } from 'app/main/apps/contacts/users.service';
import { NotificatorService } from 'app/main/services/notificator.service';
import { AvatarViewerDialogComponent } from 'app/main/components/avatar-viewer/avatar-viewer.component';
import { environment } from 'environments/environment.prod';
import { MatTooltip } from '@angular/material/tooltip';
import { MatInput } from '@angular/material/input';
import { MatFormField, MatLabel, MatSuffix } from '@angular/material/form-field';
import { FusePerfectScrollbarDirective } from '../../../../../@fuse/directives/fuse-perfect-scrollbar/fuse-perfect-scrollbar.directive';
import { MatIcon } from '@angular/material/icon';
import { MatIconButton, MatButton } from '@angular/material/button';
import { FlexModule } from '@angular/flex-layout/flex';
import { MatToolbar, MatToolbarRow } from '@angular/material/toolbar';

@Component({
    selector: 'message-form-dialog',
    templateUrl: './message-form.component.html',
    styleUrls: ['./message-form.component.scss'],
    encapsulation: ViewEncapsulation.None,
    animations: fuseAnimations,
    standalone: true,
    imports: [
        MatToolbar,
        MatToolbarRow,
        FlexModule,
        MatIconButton,
        MatIcon,
        FusePerfectScrollbarDirective,
        FormsModule,
        ReactiveFormsModule,
        MatFormField,
        MatLabel,
        MatSuffix,
        MatInput,
        MatButton,
        MatTooltip,
    ],
})
export class MessageFormDialogComponent {


    action: string;
    notification: Notification;
    user: User;
    notificationForm: UntypedFormGroup;
    dialogTitle: string;
    disabled = false;
    dialogAvatarViewer: any;
    fileToUpload: File = null;

    constructor(public matDialogRef: MatDialogRef<MessageFormDialogComponent>,
                @Inject(MAT_DIALOG_DATA) private _data: any,
                private _formBuilder: UntypedFormBuilder,
                private _matDialog: MatDialog,
                private _user: UsersService,
                private _notificator: NotificatorService) {
        // Set the defaults
        this.dialogTitle = _data.title || 'Envío de Notificación';
        this.user = _data.user;
        if (this.user !== undefined) {
          this.notification = new Notification({
            recipient: this.user.id || '',
            subject: '',
            message: ''
          });
        } else {
          this.notification = new Notification({
            recipient: '',
            subject: '',
            message: ''
          });
        }
        this.notificationForm = this.createContactForm();
    }

  ngOnInit() {
  }


  handleFileInput(files: FileList): void {
    this.fileToUpload = files.item(0);
    // Validaciones

    // Upload
    this._user.updateUserAvatar(this.fileToUpload, this.user).then( (resp: any) => {
        if (resp.ok) {
            if (resp.data.response) {
                if (environment.api_server.substr(environment.api_server.length - 1, 1).includes('/')) {
                    this.user.avatar = environment.api_server.substr(0, environment.api_server.length - 1 ) + resp.data.response.avatar;
                  } else {
                    this.user.avatar = environment.api_server + resp.data.response.avatar;
                  }
            }
        } else {
            this._notificator.alert(resp.fileError.message, 'Cerrar', 5000);
        }
    });

}

  callAvatarViewer(): void {
        this.dialogAvatarViewer = this._matDialog.open(AvatarViewerDialogComponent, {
            panelClass: 'avatar-viewer-dialog',
            data      : {
                imageUrl: this.user.avatar,
                name: this.user.name + ' ' + this.user.lastName,
                jobTitle: this.user.jobTitle,
                notes: this.user.notes
            }
        });
}

createContactForm(): UntypedFormGroup
{
    return this._formBuilder.group({
        recipient: [this.notification.recipient],
        subject  : [this.notification.subject, Validators.required],
        message  : [this.notification.message, Validators.required]
    });
}

}
