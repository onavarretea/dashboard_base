import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'thousands',
    standalone: true
})
export class ThousandsPipe implements PipeTransform {

  transform(value: any, ...args: any[]): any {
    if ( value !== null ) {
      return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    }
    return value;
  }
}
