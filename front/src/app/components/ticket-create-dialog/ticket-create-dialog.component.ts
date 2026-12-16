import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { Observable } from 'rxjs';
import { NewTicket, PRIORITY_LABELS, TicketPriority } from '../../models/ticket.model';
import { DialogShellComponent } from '../dialog-shell/dialog-shell.component';

/** Dialog de création d'un ticket. Se ferme avec le NewTicket saisi, ou undefined si annulé. */
@Component({
  imports: [ReactiveFormsModule, DialogShellComponent],
  selector: 'app-ticket-create-dialog',
  styleUrl: './ticket-create-dialog.component.css',
  templateUrl: './ticket-create-dialog.component.html',
})
export class TicketCreateDialogComponent {
  private readonly dialogRef = inject<MatDialogRef<TicketCreateDialogComponent, NewTicket>>(MatDialogRef);
  private readonly fb = inject(NonNullableFormBuilder);

  readonly priorities = Object.entries(PRIORITY_LABELS) as [TicketPriority, string][];
  readonly categories = ['Frontend', 'Backend', 'Database', 'DevOps', 'Security'];

  readonly form = this.fb.group({
    title: ['', [Validators.required, Validators.maxLength(120)]],
    description: [''],
    category: [this.categories[0], Validators.required],
    priority: ['MEDIUM' as TicketPriority, Validators.required],
    assignee: [''],
  });

  /** Raccourci pour ouvrir ce dialog depuis n'importe quel composant. */
  static open(dialog: MatDialog): Observable<NewTicket | undefined> {
    return dialog
      .open<TicketCreateDialogComponent, void, NewTicket>(TicketCreateDialogComponent, {
        width: '480px',
        autoFocus: 'first-tabbable',
      })
      .afterClosed();
  }

  cancel(): void {
    this.dialogRef.close();
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.dialogRef.close(this.form.getRawValue());
  }
}
