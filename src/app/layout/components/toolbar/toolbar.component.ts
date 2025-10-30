import { Component, OnDestroy, OnInit, ViewEncapsulation } from '@angular/core';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { TranslateService } from '@ngx-translate/core';
import * as _ from 'lodash';

import { FuseConfigService } from '@fuse/services/config.service';
import { FuseSidebarService } from '@fuse/components/sidebar/sidebar.service';

import { navigation } from 'app/navigation/navigation';
import { AuthService } from 'app/main/services/auth.service';
import {  MatDialog,  MatDialogConfig } from '@angular/material/dialog';
import { DialogComponent } from '../dialog/dialog.component';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { UsersService } from 'app/main/apps/contacts/users.service';
import { UntypedFormGroup } from '@angular/forms';
import { MyProfileFormDialogComponent } from '../../../main/apps/my-profile/my-profile.component';
import { DataService } from '../../../main/services/data.service';
import { NotificationsService } from '../../../main/services/notifications.service';
import { HeaderNavigation } from 'app/main/interfaces/header-navigation';
import { headerNavigation } from 'app/navigation/header-navigation';
import { FuseFullscreenComponent } from '../../../../@fuse/components/fullscreen/fullscreen.component';
import { MatIcon } from '@angular/material/icon';
import { ExtendedModule } from '@angular/flex-layout/extended';
import { MatIconButton } from '@angular/material/button';
import { FlexModule } from '@angular/flex-layout/flex';
import { MatToolbar } from '@angular/material/toolbar';



@Component({
    selector: 'toolbar',
    templateUrl: './toolbar.component.html',
    styleUrls: ['./toolbar.component.scss'],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [MatToolbar, FlexModule, MatIconButton, ExtendedModule, MatIcon, RouterLink, FuseFullscreenComponent]
})

export class ToolbarComponent implements OnInit, OnDestroy
{
    horizontalNavbar: boolean;
    rightNavbar: boolean;
    hiddenNavbar: boolean;
    languages: any;
    navigation: any;
    headerNavigation: HeaderNavigation[];
    currentPath: string;
    selectedLanguage: any;
    userStatusOptions: any[];
    dialogRef: any;

    // Private
    private _unsubscribeAll: Subject<any>;

    /**
     * Constructor
     *
     * @param {FuseConfigService} _fuseConfigService
     * @param {FuseSidebarService} _fuseSidebarService
     * @param {TranslateService} _translateService
     */
    constructor(
        private _fuseConfigService: FuseConfigService,
        private _fuseSidebarService: FuseSidebarService,
        private _translateService: TranslateService,
        public dialog: MatDialog,
        public _router: Router,
        private _matDialog: MatDialog,
        public _auth: AuthService,
        private _contactsService: UsersService,
        private _ds: DataService,
        public notifications: NotificationsService
    )
    {
        // Set the defaults
        this.userStatusOptions = [
            {
                title: 'Online',
                icon : 'icon-checkbox-marked-circle',
                color: '#4CAF50'
            },
            {
                title: 'Away',
                icon : 'icon-clock',
                color: '#FFC107'
            },
            {
                title: 'Do not Disturb',
                icon : 'icon-minus-circle',
                color: '#F44336'
            },
            {
                title: 'Invisible',
                icon : 'icon-checkbox-blank-circle-outline',
                color: '#BDBDBD'
            },
            {
                title: 'Offline',
                icon : 'icon-checkbox-blank-circle-outline',
                color: '#616161'
            }
        ];

        this.languages = [
            {
                id   : 'en',
                title: 'English',
                flag : 'us'
            },
            {
                id   : 'tr',
                title: 'Turkish',
                flag : 'tr'
            }
        ];

        this._ds.menu.subscribe( (menu) => {
            this.navigation = menu;
        });


        // Set the private defaults
        this._unsubscribeAll = new Subject();
    }

    // -----------------------------------------------------------------------------------------------------
    // @ Lifecycle hooks
    // -----------------------------------------------------------------------------------------------------

    /**
     * On init
     */
    ngOnInit(): void
    {
        this.navigation = navigation;
        this.headerNavigation = headerNavigation;
        this._router.events.subscribe((event) => {
            if (event instanceof NavigationEnd) {
              // The route has changed, and the NavigationEnd event has occurred.
              this.currentPath = event.url;
            }
        });
        // Subscribe to the config changes
        this._fuseConfigService.config
            .pipe(takeUntil(this._unsubscribeAll))
            .subscribe((settings) => {
                this.horizontalNavbar = settings.layout.navbar.position === 'top';
                this.rightNavbar = settings.layout.navbar.position === 'right';
                this.hiddenNavbar = settings.layout.navbar.hidden === true;
            });

        // Set the selected language from default languages
        this.selectedLanguage = _.find(this.languages, {id: this._translateService.currentLang});
        
    }

    checkCurrentPath(path: string) {
        return this.currentPath && this.currentPath.includes(path);
    }

    /**
     * On destroy
     */
    ngOnDestroy(): void
    {
        // Unsubscribe from all subscriptions
        this._unsubscribeAll.next(null);
        this._unsubscribeAll.complete();
    }

    // -----------------------------------------------------------------------------------------------------
    // @ Public methods
    // -----------------------------------------------------------------------------------------------------

    /**
     * Toggle sidebar open
     *
     * @param key
     */
    toggleSidebarOpen(key): void
    {
        // this._fuseSidebarService.getSidebar(key).toggleOpen();
        this._fuseSidebarService.getSidebar('navbar').toggleFold();
    }

    /**
     * Search
     *
     * @param value
     */
    search(value): void
    {
        // Do your search here...
        console.log(value);
    }

    closeSession(): void {
        const dialogConfig = new MatDialogConfig();
        dialogConfig.disableClose = true;
        dialogConfig.autoFocus = true;
        dialogConfig.data  = {title: 'Hola ' + this._auth.user.name.split(' ')[0], 
                              message: '¿Seguro que deseas cerrar tu sesión?', 
                              options: [
                                  { value: 'ok', text: 'Cerrar sesión', icon: 'exit_to_app', color: 'accent'},
                                  { value: 'nok', text: 'No, Gracias', icon: '', color: 'navy'},
                              ]};
        const dialogRef = this.dialog.open(DialogComponent, dialogConfig);
        dialogRef.afterClosed().subscribe(result => {
          if (result === 'ok') {
            this._auth.closeSession();
          }
        });
    }

    viewProfile(): void {
        this.dialogRef = this._matDialog.open(MyProfileFormDialogComponent, {
            panelClass: 'my-profile-form-dialog',
            data      : {
                action: 'edit'
            }
        });

        this.dialogRef.afterClosed()
            .subscribe((response: UntypedFormGroup) => {
                if ( !response )
                {
                    return;
                }
                this._contactsService.updateProfile(response[0].value).then( (resp: any) => {
                    if (resp.ok) {
                        if (resp.data.response.ok) {
                            this._auth.user.name = resp.data.response.name;
                            this._auth.user.lastName = resp.data.response.lastName;
                            this._auth.user.notes = resp.data.response.notes;
                        }
                    }
                });
            });
    }

    changePassword(): void {
        this._router.navigateByUrl('/pages/auth/reset-password');
    }

    /**
     * Set the language
     *
     * @param lang
     */
    setLanguage(lang): void
    {
        // Set the selected language for the toolbar
        this.selectedLanguage = lang;

        // Use the selected language for translations
        this._translateService.use(lang.id);
    }
}
