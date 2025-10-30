import { Component, ViewEncapsulation } from '@angular/core';
import { NotificationsService } from '../../../main/services/notifications.service';
import { fuseAnimations } from '../../../../@fuse/animations/index';
import * as moment from 'moment';
import { ThemePalette, MatLine } from '@angular/material/core';
import { DomSanitizer } from '@angular/platform-browser';
import { MatButton } from '@angular/material/button';
import { MatCard, MatCardHeader, MatCardAvatar, MatCardTitle, MatCardSubtitle, MatCardContent, MatCardActions } from '@angular/material/card';
import { MatDivider } from '@angular/material/divider';
import { MatList, MatListItem } from '@angular/material/list';
import { FusePerfectScrollbarDirective } from '../../../../@fuse/directives/fuse-perfect-scrollbar/fuse-perfect-scrollbar.directive';
import { FlexModule } from '@angular/flex-layout/flex';

export interface ChipColor {
  name: string;
  color: ThemePalette;
}

@Component({
    selector: 'quick-panel',
    templateUrl: './quick-panel.component.html',
    styleUrls: ['./quick-panel.component.scss'],
    encapsulation: ViewEncapsulation.None,
    animations: fuseAnimations,
    standalone: true,
    imports: [
        FlexModule,
        FusePerfectScrollbarDirective,
        MatList,
        MatDivider,
        MatListItem,
        MatLine,
        MatCard,
        MatCardHeader,
        MatCardAvatar,
        MatCardTitle,
        MatCardSubtitle,
        MatCardContent,
        MatCardActions,
        MatButton,
    ],
})
export class QuickPanelComponent
{
    date: Date;
    events: any[];
    notes: any[];
    settings: any;
    bodyHtml:any;

    /**
     * Constructor
     */
    constructor(public _notifications: NotificationsService,private sanitizer: DomSanitizer)
    {
        // Set the defaults
        this.date = new Date();
        this.settings = {
            notify: true,
            cloud : false,
            retro : true
        };
    }

    sanitize(_html){
        return this.sanitizer.bypassSecurityTrustHtml(_html);
    }

    viewDate(date: string): any {
        return moment(date).locale('es-us').fromNow();
    }


    markToReaded(message): void {
        this._notifications.agreed(message).then ( (response) => {
            if (!response.data.response.ok) {
                return;
            }
        });
    }
}
