import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TicketTableComponent } from './ticket-table.component';

describe('TicketTableComponent', () => {
  let fixture: ComponentFixture<TicketTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [TicketTableComponent] }).compileComponents();
    fixture = TestBed.createComponent(TicketTableComponent);
    fixture.componentRef.setInput('tickets', []);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });
});
