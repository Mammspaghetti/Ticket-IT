import { Component, computed, inject, signal } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { Observable } from 'rxjs';
import { ExportFormat, STATUS_LABELS, ticketCode } from '../../models/ticket.model';
import { TicketService } from '../../services/ticket.service';
import { DialogShellComponent } from '../dialog-shell/dialog-shell.component';

export interface TicketExportData {
  /** Tickets cochés à l'ouverture (ex : la sélection du tableau). */
  selectedIds?: ReadonlySet<number>;
}

export interface TicketExportResult {
  ids: number[];
  format: ExportFormat;
}

/** Dialog d'export : choix des tickets et du format. Se ferme avec un TicketExportResult, ou undefined si annulé. */
@Component({
  imports: [DialogShellComponent],
  selector: 'app-ticket-export-dialog',
  styleUrl: './ticket-export-dialog.component.css',
  templateUrl: './ticket-export-dialog.component.html',
})
export class TicketExportDialogComponent {
  private readonly dialogRef = inject<MatDialogRef<TicketExportDialogComponent, TicketExportResult>>(MatDialogRef);
  private readonly data = inject<TicketExportData | null>(MAT_DIALOG_DATA, { optional: true });
  private readonly tickets = inject(TicketService).tickets;

  readonly statusLabels = STATUS_LABELS;
  readonly ticketCode = ticketCode;
  readonly formats: { key: ExportFormat; label: string }[] = [
    { key: 'csv', label: 'CSV (Excel)' },
    { key: 'json', label: 'JSON' },
  ];

  readonly search = signal('');
  readonly format = signal<ExportFormat>('csv');
  readonly selectedIds = signal<ReadonlySet<number>>(new Set(this.data?.selectedIds ?? []));

  readonly visible = computed(() => {
    const q = this.search().trim().toLowerCase();
    const all = this.tickets();
    if (!q) return all;
    return all.filter((t) => t.title.toLowerCase().includes(q) || ticketCode(t).toLowerCase().includes(q));
  });
  readonly allVisibleSelected = computed(
    () => this.visible().length > 0 && this.visible().every((t) => this.selectedIds().has(t.id)),
  );

  /** Raccourci pour ouvrir ce dialog depuis n'importe quel composant. */
  static open(dialog: MatDialog, data: TicketExportData = {}): Observable<TicketExportResult | undefined> {
    return dialog
      .open<TicketExportDialogComponent, TicketExportData, TicketExportResult>(TicketExportDialogComponent, {
        width: '560px',
        autoFocus: 'first-tabbable',
        data,
      })
      .afterClosed();
  }

  toggle(id: number): void {
    this.selectedIds.update((ids) => {
      const next = new Set(ids);
      if (!next.delete(id)) next.add(id);
      return next;
    });
  }

  toggleAllVisible(): void {
    const select = !this.allVisibleSelected();
    this.selectedIds.update((ids) => {
      const next = new Set(ids);
      for (const t of this.visible()) {
        if (select) next.add(t.id);
        else next.delete(t.id);
      }
      return next;
    });
  }

  cancel(): void {
    this.dialogRef.close();
  }

  submit(): void {
    if (this.selectedIds().size === 0) return;
    // Conserve l'ordre du tableau
    const ids = this.tickets().filter((t) => this.selectedIds().has(t.id)).map((t) => t.id);
    this.dialogRef.close({ ids, format: this.format() });
  }
}
