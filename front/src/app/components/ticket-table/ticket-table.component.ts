import { CdkDrag, CdkDragDrop, CdkDragHandle, CdkDropList } from '@angular/cdk/drag-drop';
import { Component, computed, input, output } from '@angular/core';
import { PRIORITY_LABELS, STATUS_LABELS, Ticket } from '../../models/ticket.model';

export interface TicketMove {
  /** Ticket déplacé */
  ticket: Ticket;
  /** Ticket dont il prend la place */
  target: Ticket;
}

@Component({
  imports: [CdkDropList, CdkDrag, CdkDragHandle],
  selector: 'app-ticket-table',
  styleUrl: './ticket-table.component.css',
  templateUrl: './ticket-table.component.html',
})
export class TicketTableComponent {
  readonly tickets = input.required<Ticket[]>();
  readonly selectedIds = input<ReadonlySet<number>>(new Set());

  readonly toggle = output<Ticket>();
  readonly toggleAll = output<void>();
  readonly moved = output<TicketMove>();

  readonly statusLabels = STATUS_LABELS;
  readonly priorityLabels = PRIORITY_LABELS;

  readonly allSelected = computed(
    () => this.tickets().length > 0 && this.tickets().every((t) => this.selectedIds().has(t.id)),
  );

  drop(event: CdkDragDrop<Ticket[]>): void {
    if (event.previousIndex === event.currentIndex) return;
    const list = this.tickets();
    this.moved.emit({ ticket: list[event.previousIndex], target: list[event.currentIndex] });
  }

  ticketCode(t: Ticket): string {
    return `TRG-${String(t.id).padStart(3, '0')}`;
  }
}
