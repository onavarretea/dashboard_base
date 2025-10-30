import { Component, OnInit, Output, EventEmitter,Input,ViewChild, Provider } from '@angular/core';
import { MatOption } from '@angular/material/core';
import { MatSelect } from '@angular/material/select';
import { MatFormField, MatLabel } from '@angular/material/form-field';

@Component({
    selector: 'app-calendar-year',
    templateUrl: './calendar-year.component.html',
    styleUrls: ['./calendar-year.component.css'],
    standalone: true,
    imports: [
        MatFormField,
        MatLabel,
        MatSelect,
        MatOption,
    ],
})
export class CalendarYearComponent implements OnInit {

  years: number[] = [2015,2016,2017,2018,2019,2020];

  @Output() calendarChanged = new EventEmitter();

  constructor() { }

  ngOnInit() {

  }

  onChangeYear(event) {
    this.calendarChanged.emit("01-01-" + event.value);
  }

  getDefaultYear()
  {
    return (new Date()).getFullYear();
  }
}