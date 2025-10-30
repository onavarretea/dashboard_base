import { Component, OnInit, Input, ViewEncapsulation } from '@angular/core';
import { animate, AnimationBuilder, AnimationPlayer, style } from '@angular/animations';
import { fuseAnimations } from '../../../../@fuse/animations/index';
import { MatIcon } from '@angular/material/icon';
import { ExtendedModule } from '@angular/flex-layout/extended';
import { MatIconButton } from '@angular/material/button';
import { FlexModule } from '@angular/flex-layout/flex';

@Component({
    selector: 'app-dash-title',
    templateUrl: './dash-title.component.html',
    styleUrls: ['./dash-title.component.scss'],
    encapsulation: ViewEncapsulation.None,
    animations: fuseAnimations,
    standalone: true,
    imports: [FlexModule, MatIconButton, ExtendedModule, MatIcon]
})
export class DashTitleComponent implements OnInit {

  @Input() title = '';
  @Input() icon = 'dashboard';
  constructor() { }

  ngOnInit() {
  }

}
