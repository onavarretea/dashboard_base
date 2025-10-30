import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewDatePickersComponent } from './new-date-pickers.component';

describe('NewDatePickersComponent', () => {
  let component: NewDatePickersComponent;
  let fixture: ComponentFixture<NewDatePickersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewDatePickersComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(NewDatePickersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
