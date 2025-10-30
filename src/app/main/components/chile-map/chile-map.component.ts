import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MiningDivision } from 'app/main/enums/mining-division';
import { MatTooltip } from '@angular/material/tooltip';

@Component({
    selector: 'app-chile-map',
    templateUrl: './chile-map.component.html',
    styleUrls: ['./chile-map.component.scss'],
    standalone: true,
    imports: [MatTooltip]
})
export class ChileMapComponent {
  @Input() division: MiningDivision;
  @Output() selectDivisionEvent: EventEmitter<MiningDivision> = new EventEmitter<MiningDivision>();

  selectDivision(division: string) {
    this.selectDivisionEvent.emit(division as MiningDivision);
  }
}
