import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatDialogRef } from '@angular/material/dialog';
import { TicketCreateDialogComponent } from './ticket-create-dialog.component';

describe('TicketCreateDialogComponent', () => {
  let fixture: ComponentFixture<TicketCreateDialogComponent>;
  const dialogRef = jasmine.createSpyObj('MatDialogRef', ['close']);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TicketCreateDialogComponent],
      providers: [{ provide: MatDialogRef, useValue: dialogRef }],
    }).compileComponents();
    fixture = TestBed.createComponent(TicketCreateDialogComponent);
    fixture.detectChanges();
  });

  it('should not close when the form is invalid', () => {
    fixture.componentInstance.submit();
    expect(dialogRef.close).not.toHaveBeenCalled();
  });
});
