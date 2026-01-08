import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RealTimeFeedbackDashboardComponent } from './real-time-feedback-dashboard.component';

describe('RealTimeFeedbackDashboardComponent', () => {
  let component: RealTimeFeedbackDashboardComponent;
  let fixture: ComponentFixture<RealTimeFeedbackDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RealTimeFeedbackDashboardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RealTimeFeedbackDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
