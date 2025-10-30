import { JsonPipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Injectable,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { DateAdapter, MAT_DATE_LOCALE } from '@angular/material/core';
import {
  DateRange,
  MAT_DATE_RANGE_SELECTION_STRATEGY,
  MatDatepickerModule,
  MatDateRangeSelectionStrategy,
} from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';

@Injectable()
export class GRMDRangeSelectionStrategy implements MatDateRangeSelectionStrategy<Date> {
  constructor(private dateAdapter: DateAdapter<Date>) { }

  selectionFinished(date: Date | null): DateRange<Date> {
    if (!date) { return new DateRange<Date>(null, null); }

    const selectedThursday = this.startThursdayOfWeek(date);
    const start = new Date(selectedThursday);
    const end = new Date(selectedThursday);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (date >= today) {
      start.setDate(start.getDate() - 7); // Mover a la semana anterior
      end.setDate(start.getDate() + 6);
    } else {
      end.setDate(start.getDate() + 6); // Mantener la semana actual
    }

    return new DateRange<Date>(start, end);
  }

  createPreview(activeDate: Date | null): DateRange<Date> {
    return this.selectionFinished(activeDate);
  }

  private startThursdayOfWeek(date: Date): Date {
    const day = date.getDay();
    const diff = (day < 4) ? day + 3 : day - 4;
    const start = new Date(date);
    start.setDate(date.getDate() - diff);
    start.setHours(0, 0, 0, 0);
    return start;
  }
}

@Component({
  selector: 'app-grmd-date-pickers',
  standalone: true,
  imports: [
    MatFormFieldModule,
    MatDatepickerModule,
    ReactiveFormsModule,
    JsonPipe,
  ],
  templateUrl: './grmd-date-pickers.component.html',
  styleUrls: ['./grmd-date-pickers.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    { provide: MAT_DATE_LOCALE, useValue: 'es-ES' },
    {
      provide: MAT_DATE_RANGE_SELECTION_STRATEGY,
      useClass: GRMDRangeSelectionStrategy,
      deps: [DateAdapter],
    }
  ],
})
export class GRMDDatePickersComponent implements OnInit {
  @Output() dateRange = new EventEmitter<string[]>();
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
    this.subscribeToRangeChanges();
    this.setInitialThursdayRange();
  }

  private subscribeToRangeChanges(): void {
    this.range.valueChanges.subscribe((value) => {
      if (value.start && value.end) {
        this.emitDateRange(value.start, value.end);
      }
    });
  }

  private setInitialThursdayRange(): void {
    const today = new Date();
    const strategy = new GRMDRangeSelectionStrategy(this.dateAdapter);
    const range = strategy.selectionFinished(today);

    this.range.setValue({ start: range.start, end: range.end });
    this.emitDateRange(range.start, range.end);
  }

  private emitDateRange(start: Date, end: Date): void {
    this.dateRange.emit([this.formatDate(start), this.formatDate(end)]);
  }

  private formatDate(date: Date): string {
    return date.toISOString().split('T')[0];
  }

  private configureDateAdapter(): void {
    this.dateAdapter.getFirstDayOfWeek = () => 1; // Iniciar la semana el lunes
    this.dateAdapter.getDayOfWeekNames = () => ['D', 'L', 'M', 'M', 'J', 'V', 'S'];
    this.dateAdapter.getMonthNames = () => ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'];
  }
}
