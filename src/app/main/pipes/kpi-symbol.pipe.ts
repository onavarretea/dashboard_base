import { Pipe, PipeTransform } from '@angular/core';
import { KPIVariable } from '../enums/kpi-variable';

@Pipe({
    name: 'kpiSymbol',
    standalone: true
})
export class KpiSymbolPipe implements PipeTransform {
  transform(kpi: KPIVariable): string {
    switch (kpi) {
      case KPIVariable.DISPONIBILITY:
      case KPIVariable.USAGE:
        return '%';
      case KPIVariable.TMEF:
      case KPIVariable.TMPR:
        return 'h';
      default:
        return;
    }
  }
}
