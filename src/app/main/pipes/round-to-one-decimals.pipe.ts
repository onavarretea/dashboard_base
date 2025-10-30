import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'roundToOneDecimals',
  standalone: true,
})
export class RoundTOneDecimalsPipe implements PipeTransform {
  transform(value: number): string {
    if (value === 100) { return '100'; }
    return value.toFixed(1);
  }
}