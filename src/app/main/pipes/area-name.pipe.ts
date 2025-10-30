import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'areaName',
    standalone: true
})
export class AreaNamePipe implements PipeTransform {

  transform(value: any, ...args: any[]): any {
    return null;
  }

}
