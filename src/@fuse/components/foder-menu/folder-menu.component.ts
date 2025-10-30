import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { MenuItemComponent } from './menu-item/menu-item.component';
import { MatMenuTrigger } from '@angular/material/menu';
import { MatButton } from '@angular/material/button';
 

@Component({
    selector: 'folder-menu',
    templateUrl: './folder-menu.component.html',
    styleUrls: ['./folder-menu.component.scss'],
    standalone: true,
    imports: [MatButton, MatMenuTrigger, MenuItemComponent]
})
export class FolderMenuComponent implements OnInit{

    @Input() items = [];

    rootName = 'Laboratorio';

    constructor(){

    }

    ngOnInit(): void{
        console.log(this.items);
    }
}
