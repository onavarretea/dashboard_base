import { Pipe, PipeTransform } from '@angular/core';
import { hoursToTime } from '../utils/hours-to-time';

@Pipe({
    name: 'hoursToTime',
    standalone: true
})
export class HoursToTimePipe implements PipeTransform {
  transform(floatHours: number): string {
    return hoursToTime(floatHours);
  }
}