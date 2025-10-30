import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'dateFormat',
    standalone: true,
})
export class DateFormatPipe implements PipeTransform {
  transform(value: string): string {
    if (!value) {
      return value;
    }

    const dateParts = value.split('-');
    const year = dateParts[0];
    const month = this.getMonthName(+dateParts[1]);
    const day = dateParts[2];

    return `${day} de ${month} de ${year}`;
  }

  private getMonthName(monthNumber: number): string {
    const months = [
      'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
      'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
    ];
    return months[monthNumber - 1];
  }
}