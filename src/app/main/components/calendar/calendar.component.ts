import { Component, OnInit, Output, EventEmitter,Input,ViewChild, Provider } from '@angular/core';
import { CalendarDayComponent } from './calendar-day/calendar-day.component';
import { CalendarMonthComponent } from './calendar-month/calendar-month.component';
import { CalendarYearComponent } from './calendar-year/calendar-year.component';

@Component({
    selector: 'app-calendar',
    templateUrl: './calendar.component.html',
    styleUrls: ['./calendar.component.css'],
    standalone: true,
    imports: [
        CalendarYearComponent,
        CalendarMonthComponent,
        CalendarDayComponent,
    ],
})
export class CalendarComponent implements OnInit {

  @Output() onChangeCalendar = new EventEmitter();

  @Input() type: string;

  constructor() { }

  ngOnInit() {

  }
  onChangeDate(date){
    this.onChangeCalendar.emit(date);
  }
}