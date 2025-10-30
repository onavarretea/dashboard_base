import { NgModule } from '@angular/core';
import {  MatButtonModule } from '@angular/material/button';
import {  MatDialogModule } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import {  MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import {  MatInputModule } from '@angular/material/input';
import {FolderMenuComponent} from './folder-menu.component'
import { BrowserAnimationsModule, NoopAnimationsModule } from '@angular/platform-browser/animations';
import {  MatMenuModule} from '@angular/material/menu';
import {MenuItemComponent} from './menu-item/menu-item.component'

@NgModule({
    declarations: [
        FolderMenuComponent,
        MenuItemComponent
    ],
    imports: [
        MatDialogModule,
        MatButtonModule,
        CommonModule,
        FormsModule,
        MatFormFieldModule,
        MatIconModule,
        ReactiveFormsModule,
        MatInputModule,
        /*BrowserAnimationsModule,NoopAnimationsModule,*/
        MatMenuModule,
    ],
    exports: [FolderMenuComponent]
})
export class FolderMenuModule
{
    
}
