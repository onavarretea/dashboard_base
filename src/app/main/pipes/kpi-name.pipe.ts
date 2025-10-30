import { Pipe, PipeTransform } from '@angular/core';
import { KPIVariable } from '../enums/kpi-variable';
import { KPIVariableName, KPIVariableNames } from '../apps/constants/kpi-variable-name';

@Pipe({
    name: 'kpiName',
    standalone: true
})
export class KpiNamePipe implements PipeTransform {
  transform(kpi: KPIVariable): KPIVariableName {
    return KPIVariableNames[kpi];
  }
}
