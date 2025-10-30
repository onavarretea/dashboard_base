import { Pipe, PipeTransform } from '@angular/core';
import { MiningDivisionNames, MiningDivisionName } from '../apps/constants/mining-division-name';
import { MiningDivision } from '../enums/mining-division';

@Pipe({
    name: 'divisionName',
    standalone: true
})
export class DivisionNamePipe implements PipeTransform {
  transform(divisionCode: MiningDivision): MiningDivisionName {
    return MiningDivisionNames[divisionCode];
  }
}
