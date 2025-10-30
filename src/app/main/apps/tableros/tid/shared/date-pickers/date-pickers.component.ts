import { Component, OnInit, OnChanges, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { UntypedFormGroup, UntypedFormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import { MatDatepickerInput, MatDatepicker } from '@angular/material/datepicker';
import { MatInput } from '@angular/material/input';
import { MatFormField, MatError } from '@angular/material/form-field';

export const MY_FORMATS = {
  parse: {
    dateInput: 'DD-MM-YYYY',
  },
  display: {
    dateInput: 'DD-MM-YYYY',
    monthYearLabel: 'MMMM YYYY',
    dateA11yLabel: 'DD-MM-YYYY',
    monthYearA11yLabel: 'MMMM YYYY',
  },
};

@Component({
  selector: 'app-date-pickers',
  templateUrl: './date-pickers.component.html',
  styleUrls: ['./date-pickers.component.scss'],
  providers: [
    { provide: MAT_DATE_FORMATS, useValue: MY_FORMATS },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [
    MatFormField,
    MatInput,
    MatDatepickerInput,
    FormsModule,
    ReactiveFormsModule,
    MatDatepicker,
    MatError,
  ],
})
export class DatePickersComponent implements OnInit, OnChanges {
  @Input() granularity: string = 'SEM';
  @Input() module: string;
  @Output() date = new EventEmitter<any[]>();
  @Output() dateDay = new EventEmitter<any>();
  maxDate = new Date();

  readonly range = new UntypedFormGroup({
    start: new UntypedFormControl(new Date()),
    end: new UntypedFormControl(new Date()),
  });

  constructor(private dateAdapter: DateAdapter<Date>) { }

  ngOnInit(): void {
    this.configureDateAdapter();
    if (this.module === 'grmd') {
      this.setThursdayDates();
      this.setupThurdayRangeSubscription();
    } else {
      this.setDefaultDates();
      this.setupRangeSubscription();
    }
  }

  ngOnChanges(): void {
    if (this.module === 'grmd') {
      this.setThursdayDates();
    } else {
      this.setDefaultDates();
    }
  }

  private setDefaultDates(): void {
    const now = new Date();
    let start: Date;
    let end: Date;
    const dateArray: string[] = [];

    if (this.granularity === 'SEM') {
      start = this.startOfWeek(now);
      end = new Date(start);
      end.setDate(end.getDate() + 6);

      // Verificar si la fecha de inicio es el día actual
      if (start.getTime() === now.setHours(0, 0, 0, 0)) {
        // Ajustar al día anterior
        start.setDate(start.getDate() - 1);
        end.setDate(end.getDate() - 1);
      }
    } else { // 'MES'
      start = new Date(now.getFullYear(), now.getMonth(), 1);
      end = new Date(now.getFullYear(), now.getMonth() + 1, 0);

      // Verificar si el primer día del mes es el día actual
      if (start.getTime() === now.setHours(0, 0, 0, 0)) {
        // Ajustar al día anterior
        start.setDate(start.getDate() - 1);
        end.setDate(end.getDate() - 1);
      }
    }

    this.range.setValue({ start, end });

    dateArray.push(this.formatDate(start));
    dateArray.push(this.formatDate(end));
    this.date.emit(dateArray);
    this.dateDay.emit(this.formatDate(new Date(start)));
  }

  private setThursdayDates(): void {
    const now = new Date();
    let start: Date;
    let end: Date;
    start = this.startThursdayOfWeek(now);
    start.setDate(start.getDate() - 7);
    end = new Date(start);
    end.setDate(end.getDate() + 6);
    this.range.setValue({ start, end });
    const dateArray = [this.formatDate(start), this.formatDate(end)];
    this.date.emit(dateArray);
  }

  private setupThurdayRangeSubscription(): void {
    this.range.controls.start.valueChanges.subscribe({
      next: (selectedDate) => {
        const startDate = this.startThursdayOfWeek(new Date(selectedDate));
        const endDate = new Date(startDate);
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (selectedDate >= today) {
          startDate.setDate(startDate.getDate() - 7);
          endDate.setDate(startDate.getDate() + 6);
        } else {
          endDate.setDate(startDate.getDate() + 6);
        }

        this.range.patchValue({ start: startDate }, { emitEvent: false });
        this.range.controls.end.setValue(endDate);

        const dateArray = [this.formatDate(startDate), this.formatDate(endDate)];
        this.date.emit(dateArray);
      },
      error: (error) => {
        console.log('error: ', error);
      }
    });
  }

  private startThursdayOfWeek(date: Date): Date {
    const day = date.getDay();
    const diff = (day >= 4 ? day - 4 : day + 3); // Calcular el jueves de la semana
    const start = new Date(date);
    start.setDate(start.getDate() - diff);
    start.setHours(0, 0, 0, 0);
    return start;
  }

  private resetDatepicker(): void {
    this.range.reset({ start: null, end: null });
    this.date.emit([]);
    this.dateDay.emit(null);
  }

  private configureDateAdapter(): void {
    this.dateAdapter.getFirstDayOfWeek = () => 1;
    this.dateAdapter.getDayOfWeekNames = (): string[] => ['D', 'L', 'M', 'M', 'J', 'V', 'S'];
    this.dateAdapter.getMonthNames = (): string[] => ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'];
  }

  private setupRangeSubscription(): void {
    this.range.controls.start.valueChanges.subscribe({
      next: (selectedDate) => {
        let endDate: Date;
        const dateArray: string[] = [];
        let startDate: Date;

        if (this.granularity === 'SEM') {
          startDate = this.startOfWeek(new Date(selectedDate));
          console.log('startOfWeek', startDate);

          endDate = new Date(startDate);
          endDate.setDate(endDate.getDate() + 6);
          console.log('endDate', endDate);
          dateArray.push(this.formatDate(startDate));
          dateArray.push(this.formatDate(endDate));
          console.log('dateArray', dateArray);
          this.range.patchValue({ start: startDate }, { emitEvent: false });
          this.range.controls.end.setValue(endDate);
          this.date.emit(dateArray);
          this.dateDay.emit(this.formatDate(new Date(selectedDate)));
        } else { // 'MES'
          startDate = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1);
          console.log('startDate', startDate);
          endDate = new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1, 0);
          console.log('endDate', endDate);
          startDate = startDate; // for consistency in array pushing
          dateArray.push(this.formatDate(startDate));
          dateArray.push(this.formatDate(endDate));
          this.range.patchValue({ start: startDate }, { emitEvent: false });
          console.log('this.range', this.range);

          this.range.controls.end.setValue(endDate);
          this.date.emit(dateArray);
          this.dateDay.emit(this.formatDate(new Date(selectedDate)));
        }
      },
      error: (error) => {
        console.log('error: ', error);
      }
    });
  }

  private setupfirstDayOfWeekThursdaySubscription(): void {
    this.range.controls.start.valueChanges.subscribe({
      next: (selectedDate) => {
        const { startDate, endDate } = this.firstDayOfWeekThursday(new Date(selectedDate));
        this.range.patchValue({ start: startDate }, { emitEvent: false });
        this.range.controls.end.setValue(endDate);
      },
      error: (error) => {
        console.log('error: ', error);
      }
    });
  }

  private startOfWeek(date: Date): Date {
    const day = date.getDay();
    const diff = date.getDate() - day + (day === 0 ? -6 : 1);
    date.setHours(0, 0, 0, 0);
    return new Date(date.setDate(diff));
  }

  private firstDayOfWeekThursday(date: Date): any {
    const dateArray: string[] = [];
    const currentDate = new Date(date);
    const dayOfWeek = currentDate.getDay();
    let diff: number;

    if (dayOfWeek >= 4) {
      diff = currentDate.getDate() - dayOfWeek + 4 - 7;
    } else {
      diff = currentDate.getDate() - dayOfWeek + 4 - 14;
    }

    currentDate.setDate(diff);
    currentDate.setHours(0, 0, 0, 0);
    const endDate = new Date(currentDate);
    endDate.setDate(currentDate.getDate() + 6);
    endDate.setHours(23, 59, 59, 999);
    this.range.setValue({ start: currentDate, end: endDate });

    dateArray.push(this.formatDate(currentDate));
    dateArray.push(this.formatDate(endDate));
    this.date.emit(dateArray);

    return { startDate: currentDate, endDate };
  }

  private formatDate(date: Date): string {
    const dateFormat = date.toISOString().split('T')[0];
    return dateFormat;
  }
}
