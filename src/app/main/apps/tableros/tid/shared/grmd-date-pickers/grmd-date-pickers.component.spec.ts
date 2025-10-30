import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GRMDDatePickersComponent } from './grmd-date-pickers.component';

describe('NewDatePickersComponent', () => {
  let component: GRMDDatePickersComponent;
  let fixture: ComponentFixture<GRMDDatePickersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GRMDDatePickersComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(GRMDDatePickersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
