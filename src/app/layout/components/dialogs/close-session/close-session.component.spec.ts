import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { CloseSessionComponent } from './close-session.component';

describe('CloseSessionComponent', () => {
  let component: CloseSessionComponent;
  let fixture: ComponentFixture<CloseSessionComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
    imports: [CloseSessionComponent]
})
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CloseSessionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
