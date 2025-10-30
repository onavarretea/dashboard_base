import { Pipe, PipeTransform } from '@angular/core';
import { MiningOperation } from '../enums/mining-operation';
import { MiningOperationName, MiningOperationNames } from '../apps/constants/mining-operation-name';

@Pipe({
    name: 'operationName',
    standalone: true
})
export class OperationNamePipe implements PipeTransform {
  transform(operationCode: MiningOperation): MiningOperationName {
    return MiningOperationNames[operationCode];
  }
}
