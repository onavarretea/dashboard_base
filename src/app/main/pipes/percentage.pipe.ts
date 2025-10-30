import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'percentage',
    standalone: true,
})
export class PercentagePipe implements PipeTransform {
  transform(value: number, decimalPlaces: number = 2): string {
    if (isNaN(value)) {
      return 'Invalid Number';
    }

    const percentageValue = (value * 100).toFixed(decimalPlaces);
    return `${percentageValue}%`;
  }
}
