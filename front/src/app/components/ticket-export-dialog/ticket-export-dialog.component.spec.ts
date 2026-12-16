import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { TicketExportDialogComponent } from './ticket-export-dialog.component';

describe('TicketExportDialogComponent', () => {
  let fixture: ComponentFixture<TicketExportDialogComponent>;
  let dialogRef: jasmine.SpyObj<MatDialogRef<TicketExportDialogComponent>>;

  beforeEach(async () => {
    dialogRef = jasmine.createSpyObj('MatDialogRef', ['close']);
    await TestBed.configureTestingModule({
      imports: [TicketExportDialogComponent],
      providers: [
        { provide: MatDialogRef, useValue: dialogRef },
        { provide: MAT_DIALOG_DATA, useValue: { selectedIds: new Set([2, 1]) } },
      ],
    }).compileComponents();
    fixture = TestBed.createComponent(TicketExportDialogComponent);
    fixture.detectChanges();
  });

  it('pre-selects the given tickets and returns them in table order', () => {
    fixture.componentInstance.submit();
    expect(dialogRef.close).toHaveBeenCalledWith({ ids: [1, 2], format: 'csv' });
  });
});
