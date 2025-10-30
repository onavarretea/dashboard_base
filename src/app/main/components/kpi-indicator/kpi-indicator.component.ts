import { Component, Input, OnChanges } from '@angular/core';
import { HoursToTimePipe } from '../../pipes/hours-to-time.pipe';
import { RoundToTwoDecimalsPipe } from '../../pipes/round-to-two-decimals.pipe';
import { AbsolutePipe } from '../../pipes/absolute.pipe';
import { MatIcon } from '@angular/material/icon';
import { ExtendedModule } from '@angular/flex-layout/extended';
import { NgClass } from '@angular/common';

@Component({
    selector: 'app-kpi-indicator',
    templateUrl: './kpi-indicator.component.html',
    styleUrls: ['./kpi-indicator.component.scss'],
    standalone: true,
    imports: [NgClass, ExtendedModule, MatIcon, AbsolutePipe, RoundToTwoDecimalsPipe, HoursToTimePipe]
})
export class KpiIndicatorComponent implements OnChanges {
  @Input() symbol: '%' | 'h';
  @Input() value: number;
  @Input() delta?: number;
  @Input() deltaPosition : 'top' | 'bottom' = 'top'; 
  @Input() size: 'normal' | 'large' | 'small' = 'normal';
  containerClass: string;
  deltaClass: string;
  deltaIcon: string;

  setClassForDelta() {
    const baseClass = 'kpi-delta';
    if (this.delta > 0) {
      this.deltaClass = `${baseClass} kpi-delta-positive`;
    } else if (this.delta < 0) {
      this.deltaClass = `${baseClass} kpi-delta-negative`;
    } else {
      this.deltaClass = `${baseClass} kpi-delta-zero`;
    }
  }

  setContainerClass() {
    const positionClass = this.deltaPosition === 'bottom' ? 'kpi-delta-bottom' : '';
    let sizeClass = '';
    switch (this.size) {
      case 'large':
        sizeClass = 'kpi-large';
        break;
      case 'small':
        sizeClass = 'kpi-small';
        break;
      case 'normal':
      default:
        break;
    }
    this.containerClass = `kpi-indicator ${positionClass} ${sizeClass}`;
  }

  setIconForDelta() {
    if (this.delta > 0) {
      this.deltaIcon = 'arrow_circle_up';
    } else if (this.delta < 0) {
      this.deltaIcon = 'arrow_circle_down';
    } else {
      this.deltaIcon = 'check_circle_outline';
    }
  }

  ngOnChanges(): void {
    this.setClassForDelta();
    this.setContainerClass();
    this.setIconForDelta();
  }
}
