import { SocketService } from './../../../services/socket.service';
import { Component, OnInit, ViewEncapsulation, OnDestroy } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';

import { FuseConfigService } from '@fuse/services/config.service';
import { fuseAnimations } from '@fuse/animations';
import { AuthService } from 'app/main/services/auth.service';
import { Subject } from 'rxjs';
import { Router, RouterLink } from '@angular/router';
import { NotificatorService } from 'app/main/services/notificator.service';
import { UsersService } from 'app/main/apps/contacts/users.service';
import { MatButton } from '@angular/material/button';
import { MatCheckbox } from '@angular/material/checkbox';
import { MatIcon } from '@angular/material/icon';
import { MatInput } from '@angular/material/input';
import { MatFormField, MatLabel, MatSuffix, MatError } from '@angular/material/form-field';
import { FlexModule } from '@angular/flex-layout/flex';

@Component({
    selector: 'login',
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.scss'],
    encapsulation: ViewEncapsulation.None,
    animations: fuseAnimations,
    standalone: true,
    imports: [FlexModule, FormsModule, ReactiveFormsModule, MatFormField, MatLabel, MatInput, MatIcon, MatSuffix, MatError, MatCheckbox, RouterLink, MatButton]
})
export class LoginComponent implements OnInit, OnDestroy {
    loginForm: UntypedFormGroup;
    sending = false;
    viewLogin = false;
    rememberPassword = true;
    authType = '';


    private isConnect: boolean;

    // Private
    private _unsubscribeAll: Subject<any>;


    /**
     * Constructor
     *
     * @param {FuseConfigService} _fuseConfigService
     * @param {FormBuilder} _formBuilder
     */
    constructor(
        private _fuseConfigService: FuseConfigService,
        private _formBuilder: UntypedFormBuilder,
        private _authService: AuthService,
        private _notificator: NotificatorService,
        private ws: SocketService,
        private _user: UsersService,
        private router: Router
    ) {
        // Configure the layout
        this._fuseConfigService.config = {
            layout: {
                navbar: {
                    hidden: true
                },
                toolbar: {
                    hidden: true
                },
                footer: {
                    hidden: true
                },
                sidepanel: {
                    hidden: true
                }
            }
        };
    }

    ngOnInit(): void {
        this._authService.getAuthType().then((response: any) => {
            if (response.type) {
                this.authType = response.type;
            }
        });
        this.loginForm = this._formBuilder.group({
            email: ['', [Validators.required]],
            password: ['', Validators.required],
            remember: [this.rememberPassword]        
         });

        this._authService.isSessionActive()
        .subscribe(
             (response: any) => {
                 console.log('Esta es la respuesta = ', response);
                 if (!response.ok) {
                     this.viewLogin = true; // Redirige al login si la sesión no está activa
                 } else {
                     this.router.navigate(['/apps/tableros/principal'], { replaceUrl: true });
                 }
             },
             (error: any) => {
                 console.error('Error al verificar la sesión:', error);
                 this.viewLogin = true; // Mostrar login en caso de error
             }
        );

        // this._authService.loadRememberSession().then(async (remember) => {
        //     if (remember) {
        //         this._authService.loadToken().then(() => {
        //             if (this._authService.token) {
        //                 // Validar que el token no se encuentre expirado y sea válido
        //                 this._user.isTokenValid().then((isValid: boolean) => {
        //                     if (isValid) {
        //                         //                                this.router.navigate(['/apps/dashboards/main'], { replaceUrl: true });
        //                         // this.router.navigate(['/apps/tableros/principal'], { replaceUrl: true });
        //                         this.router.navigate(['/apps/tableros/principal'], { replaceUrl: true });
        //                     } else {
        //                         this.viewLogin = true;
        //                     }
        //                 });
        //             } else {
        //                 this.viewLogin = true;
        //             }
        //         });
        //     } else {
        //         this.viewLogin = true;
        //     }
        // });

    }

    ngOnDestroy(): void {
        // Unsubscribe from all subscriptions
    }

    remember(isChecked): void {
        this.rememberPassword = isChecked;
    }

    login(): void {
        this.sending = true;
        const data = {
            email: this.loginForm.controls.email.value,
            password: this.loginForm.controls.password.value
        };
        this.lockAndUnlockControls(false);
        this._authService.login(data)
            .then(async (response: any) => {

                if (!response.ok) {
                    this._notificator.alert(response.message, 'Cerrar', 5000);
                    this.sending = false;
                    this.lockAndUnlockControls(true);
                    return;
                }
                const serverResponse = response.data.response;
                // console.log(serverResponse);
                let token;
                if (!serverResponse.ok) {
                    if (serverResponse.changePassword) {
                        token = response.data.security.appToken;
                        await this._authService.saveToken(token, true || false);
                        // console.log("aaaaaaaa");
                        this.ws.loginWs(response.data.response.user_id, response.data.response.login_id)
                        // console.log("bbbbbbb");
                        this._authService.changePasswordRequired = true;
                        // console.log("ccccccc");
                        await this._authService.validateToken();
                        // console.log("ddddddd");
                        await this.router.navigate(['/pages/auth/reset-password/'], { replaceUrl: true });
                        // console.log("3333333");
                        return;
                    } else {
                        this._notificator.alert(serverResponse.message, 'Cerrar', 5000);
                        this.sending = false;
                        this.lockAndUnlockControls(true);
                        return;
                    }
                }

                // Guardar en el Storage
                token = response.data.security.appToken;
                await this._authService.saveToken(token, this.rememberPassword);
                this.ws.loginWs(serverResponse.user_id, serverResponse.login_id)
                this.router.navigate(['/apps/tableros/principal'], { replaceUrl: true });
            })
            .catch((error: any) => {
                if (error.error) {
                    this._notificator.alert(`Error ${error.status}: ${error.statusText}. ${error.error.message}`, 'Cerrar', 5000);
                } else {
                    this._notificator.alert(`Error ${error.status}: ${error.statusText}.`, 'Cerrar', 5000);
                }
                this.sending = false;
                this.lockAndUnlockControls(true);
            });
    }

    lockAndUnlockControls(enable: boolean) {
        if (enable) {
            this.loginForm.controls.email.enable();
            this.loginForm.controls.password.enable();
            this.loginForm.controls.remember.enable();
        } else {
            this.loginForm.controls.email.disable();
            this.loginForm.controls.password.disable();
            this.loginForm.controls.remember.disable();

        }
    }
}
