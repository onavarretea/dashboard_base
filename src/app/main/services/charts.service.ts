import { Injectable } from '@angular/core';
import { ChartData } from '../interfaces/chart-data';
import { DeltaColor } from '../enums/delta-color';

@Injectable({
  providedIn: 'root'
})
export class ChartsService {
  getEmptyWeeklyChart(): ChartData[] {
    return this.getWeeklyChart(new Array(7).fill(0));
  }

  getWeeklyChart(data: number[]): ChartData[] {
    const daysOfWeek = [
      { x: 'Dom' },
      { x: 'Lun' },
      { x: 'Mar' },
      { x: 'Mie' },
      { x: 'Jue' },
      { x: 'Vie' },
      { x: 'Sab' },
    ];
  
    const today = new Date().getDay();
  
    const sortedDaysOfWeek = [
      ...daysOfWeek.slice(today),
      ...daysOfWeek.slice(0, today)
    ];
  
    return sortedDaysOfWeek.map((date, index) => ({
      ...date,
      y: data[index],
    }));
  }
}
