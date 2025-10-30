import { Pipe, PipeTransform } from '@angular/core';
import { KPIVariable } from '../enums/kpi-variable';

@Pipe({
    name: 'kpiChartMax',
    standalone: true
})
export class KpiChartMaxPipe implements PipeTransform {
  transform(kpi: KPIVariable): number | undefined {
    switch (kpi) {
      case KPIVariable.USAGE:
      case KPIVariable.DISPONIBILITY:
        return 100;
      default:
        return undefined;
    }
  }
}
