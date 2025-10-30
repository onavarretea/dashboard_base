import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'roundToTwoDecimals',
    standalone: true
})
export class RoundToTwoDecimalsPipe implements PipeTransform {
  transform(value: number): string {
    if (value === 100) return '100';
    return value.toFixed(2);
  }
}