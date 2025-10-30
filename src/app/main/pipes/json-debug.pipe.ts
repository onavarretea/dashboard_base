import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'jsonDebug',
    standalone: true,
})
export class JsonDebugPipe implements PipeTransform {
  transform(value: any): string {
    return JSON.stringify(value, null, 2);
  }
}