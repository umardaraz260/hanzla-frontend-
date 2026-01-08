import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MainPageComponent } from './chat-bot.component.ts';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';

describe('MainPageComponent', () => {
  let component: MainPageComponent;
  let fixture: ComponentFixture<MainPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MainPageComponent, HttpClientTestingModule, RouterTestingModule]
    }).compileComponents();

    fixture = TestBed.createComponent(MainPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should toggle chat', () => {
    expect(component.showChat).toBe(false);
    component.toggleChat();
    expect(component.showChat).toBe(true);
  });

  it('should add user message', () => {
    component.userInput = 'Hello';
    component.sendMessage();
    expect(component.messages.length).toBe(1);
    expect(component.messages[0].role).toBe('user');
  });
});
