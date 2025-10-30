import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { MatMenu, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
 
@Component({
    selector: 'menu-item',
    templateUrl: './menu-item.component.html',
    styleUrls: ['./menu-item.component.scss'],
    standalone: true,
    imports: [MatMenu, MatMenuItem, MatMenuTrigger, MatIcon]
})
export class MenuItemComponent{

    @Input() items = [];
    @ViewChild('childMenu',{static:true}) public childMenu;

    constructor(){
    }
}
