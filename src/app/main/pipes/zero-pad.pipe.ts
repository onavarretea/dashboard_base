import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'zeroPad',
    standalone: true
})
export class ZeroPadPipe implements PipeTransform {
  transform(value: number | string): string {
    const strValue = value.toString();

    if (strValue.includes('.')) {
      const [integerPart, decimalPart] = strValue.split('.');

      const paddedIntegerPart = integerPart.length === 1 ? '0' + integerPart : integerPart;

      return paddedIntegerPart + '.' + decimalPart;
    } else {
      return strValue.length === 1 ? '0' + strValue : strValue;
    }
  }
}