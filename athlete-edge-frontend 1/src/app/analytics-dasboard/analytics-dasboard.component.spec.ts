import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnalyticsDasboardComponent } from './analytics-dasboard.component';

describe('AnalyticsDasboardComponent', () => {
  let component: AnalyticsDasboardComponent;
  let fixture: ComponentFixture<AnalyticsDasboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnalyticsDasboardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AnalyticsDasboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
