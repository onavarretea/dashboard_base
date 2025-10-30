import { JsonPipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Injectable,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DateAdapter, MAT_DATE_LOCALE } from '@angular/material/core';
import {
  DateRange,
  MAT_DATE_RANGE_SELECTION_STRATEGY,
  MatDatepickerModule,
  MatDateRangeSelectionStrategy,
} from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';

@Injectable()
export class DynamicRangeSelectionStrategy
  implements MatDateRangeSelectionStrategy<Date> {
  constructor(
    private dateAdapter: DateAdapter<Date>,
    private component: NewDatePickersComponent
  ) {}

  start: Date;
  end: Date;

  selectionFinished(date: Date | null): DateRange<Date> {
    this.component.setSelectedDay(this.end);
    return this.createRange(date);
  }

  createPreview(activeDate: Date | null): DateRange<Date> {
    return this.createRange(activeDate);
  }

  private createRange(date: Date | null): DateRange<Date> {
    if (date) {
      if (this.component.granularity === 'SEM') {
        this.start = this.startOfWeek(date);
        this.end = this.addDays(this.start, 6);
      } else {
        // 'MES'
        this.start = new Date(date.getFullYear(), date.getMonth(), 1);

        // Si el dia actual today es mayor al último día del mes, se selecciona el último día del mes
        const today = new Date();
        if (today > new Date(date.getFullYear(), date.getMonth() + 1, 0)) {
          this.end = new Date(date.getFullYear(), date.getMonth() + 1, 0);
        } else {
          this.end = new Date(date.getFullYear(), date.getMonth(), today.getDate() - 1);
        }
      }
      return new DateRange<Date>(this.start, this.end);
    }
    return new DateRange<Date>(null, null);
  }

  private startOfWeek(date: Date): Date {
    const day = date.getDay();
    const diff = (day < 1 ? -6 : 1) - day;
    return new Date(date.getFullYear(), date.getMonth(), date.getDate() + diff);
  }

  private addDays(date: Date, days: number): Date {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
  }
}

@Component({
  selector: 'app-new-date-pickers',
  standalone: true,
  imports: [
    MatFormFieldModule,
    MatDatepickerModule,
    FormsModule,
    ReactiveFormsModule,
    JsonPipe,
  ],
  templateUrl: './new-date-pickers.component.html',
  styleUrls: ['./new-date-pickers.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    { provide: MAT_DATE_LOCALE, useValue: 'es-ES' },
    {
      provide: MAT_DATE_RANGE_SELECTION_STRATEGY,
      useClass: DynamicRangeSelectionStrategy,
      deps: [DateAdapter, NewDatePickersComponent],
    },
    {
      provide: DynamicRangeSelectionStrategy
    }
  ],
})
export class NewDatePickersComponent implements OnInit, OnChanges {
  @Input() granularity = 'SEM';
  @Output() date = new EventEmitter<string[]>();
  @Output() dateDay = new EventEmitter<any>();
  selected: Date | null;
  maxDate = new Date();

  readonly range = new FormGroup({
    start: new FormControl<Date | null>(null),
    end: new FormControl<Date | null>(null),
  });

  constructor(
    private dateAdapter: DateAdapter<Date>,
    private changeDetectorRef: ChangeDetectorRef
  ) {
    this.configureDateAdapter();
  }

  ngOnInit(): void {
    this.range.valueChanges.subscribe({
      next: (value) => {
        // console.log('value', value);
      }
    });
    this.setupRangeSubscription();
    this.setDefaultDates();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['granularity']) {
      this.resetDatepicker();
      this.setDefaultDates();
      if (this.granularity === 'MES') {
        this.setSelectedDay(this.range.value.end);
      }
      this.changeDetectorRef.markForCheck();
    }
  }

  public setSelectedDay(date: any): void {
    this.selected = date;
    console.log('setSelectedDay', this.selected);
    this.dateDay.emit(this.formatDate(new Date(this.selected)));
  }

  private setDefaultDates(): void {
    const now = new Date();
    let start: Date;
    let end: Date;
    const dateArray: string[] = [];

    // Obtener el primer y último día del mes actual
    const firstDayOfCurrentMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const lastDayOfCurrentMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    // Comprobar si el mes actual es el mes actual o un mes pasado
    if (now.getMonth() === now.getMonth()) {
      // Fecha KPI real, P0 y PAM ACUM para el mes actual
      start = firstDayOfCurrentMonth;
      end = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
      if (end < start) {
        end = start;
      }
      dateArray.push(this.formatDate(start));
      dateArray.push(this.formatDate(end));
      this.date.emit(dateArray);
      const previousDay = new Date(end);
      previousDay.setDate(previousDay.getDate() - 1);
      this.setSelectedDay(previousDay);
    } else {
      // Mes pasado
      start = firstDayOfCurrentMonth;
      end = lastDayOfCurrentMonth;
      dateArray.push(this.formatDate(start));
      dateArray.push(this.formatDate(end));
      this.date.emit(dateArray);
      console.log('lastDayOfCurrentMonth', end);
      this.dateDay.emit(this.formatDate(new Date(end)));
    }

    // Configurar el rango de fechas por defecto para el mes seleccionado
    if (this.granularity === 'MES') {
      this.range.setValue({
        start: start,
        end: end,
      });
      this.date.emit(dateArray);
    } else {
      // Configuración para la granularidad 'SEM'
      const startOfWeek = this.startOfWeek(now);
      const endOfWeek = this.addDays(startOfWeek, 6);
      this.range.setValue({
        start: startOfWeek,
        end: endOfWeek,
      });
    }
  }

  private resetDatepicker(): void {
    this.range.reset({
      start: null,
      end: null,
    });
    this.date.emit([]);
    console.log('resetDatepicker');
    this.dateDay.emit(null);
  }

  private configureDateAdapter(): void {
    this.dateAdapter.getFirstDayOfWeek = () => 1;
    this.dateAdapter.getDayOfWeekNames = (): string[] => {
      return ['D', 'L', 'M', 'M', 'J', 'V', 'S'];
    };
    this.dateAdapter.getMonthNames = (): string[] => {
      return [
        'ENE',
        'FEB',
        'MAR',
        'ABR',
        'MAY',
        'JUN',
        'JUL',
        'AGO',
        'SEP',
        'OCT',
        'NOV',
        'DIC',
      ];
    };
  }

  private setupRangeSubscription(): void {
    this.range.valueChanges.subscribe((value) => {
      let start: string;
      let end: string;
      const dateArray: string[] = [];

      // Obtener las fechas del rango seleccionado
      const rangeStart = value.start;
      const rangeEnd = value.end;

      if (this.granularity === 'SEM') {
        start = this.formatDate(this.startOfWeek(rangeStart ?? new Date()));
        end = this.formatDate(
          this.addDays(this.startOfWeek(rangeStart ?? new Date()), 6)
        );
      } else { // 'MES'
        start = this.formatDate(
          new Date(
            (rangeStart ?? new Date()).getFullYear(),
            (rangeStart ?? new Date()).getMonth(),
            1
          )
        );
        end = this.formatDate(
          new Date(
            (rangeStart ?? new Date()).getFullYear(),
            (rangeStart ?? new Date()).getMonth() + 1,
            0
          )
        );
      }

      dateArray.push(start);
      dateArray.push(end);
      this.date.emit(dateArray);
    });
  }



  private startOfWeek(date: Date): Date {
    const day = date.getDay();
    const diff = (day < 1 ? -6 : 1) - day;
    return new Date(date.getFullYear(), date.getMonth(), date.getDate() + diff);
  }

  private addDays(date: Date, days: number): Date {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
  }

  private formatDate(date: Date): string {
    return date.toISOString().split('T')[0]; // Format as yyyy-MM-dd
  }
}
