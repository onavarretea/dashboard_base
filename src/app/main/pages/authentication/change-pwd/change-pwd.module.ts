import { NgModule } from '@angular/core';
import {  MatButtonModule } from '@angular/material/button';
import {  MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import {  MatInputModule } from '@angular/material/input';



import { ChangePwdComponent } from './change-pwd.component';
import { RouterModule } from '@angular/router';

const routes = [
  {
      path     : 'auth/change-pwd/:token',
      component: ChangePwdComponent
  }
];

@NgModule({
    imports: [
    RouterModule.forChild(routes),
    MatButtonModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    ChangePwdComponent
]
})
export class ChangePwdModule { }
