import { Component } from '@angular/core';
import { MatDivider } from '@angular/material/divider';
import { MatList, MatListSubheaderCssMatStyler, MatListItem } from '@angular/material/list';

@Component({
    selector: 'fuse-demo-sidebar',
    templateUrl: './demo-sidebar.component.html',
    styleUrls: ['./demo-sidebar.component.scss'],
    standalone: true,
    imports: [MatList, MatListSubheaderCssMatStyler, MatListItem, MatDivider]
})
export class FuseDemoSidebarComponent
{
    /**
     * Constructor
     */
    constructor()
    {
    }
}
