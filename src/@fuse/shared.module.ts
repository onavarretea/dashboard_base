import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatGridListModule } from '@angular/material/grid-list';
import { FlexLayoutModule } from '@angular/flex-layout';

@NgModule({
    imports  : [
        CommonModule,
        FormsModule,
        ReactiveFormsModule,

        FlexLayoutModule,

        
    ],
    exports  : [
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        MatGridListModule,
        FlexLayoutModule,
    ]
})
export class FuseSharedModule
{
}
