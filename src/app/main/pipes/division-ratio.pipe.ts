import { Pipe, PipeTransform } from '@angular/core';
import { globalDisponibilityRatios } from '../apps/constants/global-disponibility-ratios';
import { MiningOperation } from '../enums/mining-operation';
import { OperationCodes } from '../enums/area-codes/operations';

@Pipe({
    name: 'divisionRatio',
    standalone: true
})
export class DivisionRatioPipe implements PipeTransform {
  transform(division: OperationCodes, operation: MiningOperation): number {
    if (globalDisponibilityRatios[operation] && globalDisponibilityRatios[operation][division]) {
      return globalDisponibilityRatios[operation][division];
    } else {
      return 0;
    }
  }
}
