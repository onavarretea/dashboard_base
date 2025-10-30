import { Pipe, PipeTransform } from '@angular/core';
import { GraphGranularity } from '../enums/graph-granularity';

@Pipe({
    name: 'graphGranularity',
    standalone: true
})
export class GraphGranularityPipe implements PipeTransform {
  transform(value: GraphGranularity): string {
    switch (value) {
      case GraphGranularity.MONTH:
        return 'Mes'
      case GraphGranularity.WEEK:
        return 'Semana'
      case GraphGranularity.DAY:
        return 'Día'
      default:
        return '';
    }
  }
}
