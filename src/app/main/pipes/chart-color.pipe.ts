import { Pipe, PipeTransform } from '@angular/core';
import { DeltaColor } from '../enums/delta-color';

@Pipe({
    name: 'chartColor',
    standalone: true
})
export class ChartColorPipe implements PipeTransform {
  transform(delta: number): DeltaColor {
    if (delta > 0) {
      return DeltaColor.POSITIVE;
    } else if (delta < 0) {
      return DeltaColor.NEGATIVE;
    } else {
      return DeltaColor.ZERO;
    }
  }
}
