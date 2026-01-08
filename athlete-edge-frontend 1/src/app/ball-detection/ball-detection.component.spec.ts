import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BallDetectionComponent } from './ball-detection.component';

describe('BallDetectionComponent', () => {
  let component: BallDetectionComponent;
  let fixture: ComponentFixture<BallDetectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BallDetectionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BallDetectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});