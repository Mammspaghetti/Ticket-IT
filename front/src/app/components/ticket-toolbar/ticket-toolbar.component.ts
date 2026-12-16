import { Component, input, output } from '@angular/core';
import { STATUS_LABELS, TicketStatus } from '../../models/ticket.model';

export type TicketTab = 'ALL' | TicketStatus;

@Component({
  selector: 'app-ticket-toolbar',
  styleUrl: './ticket-toolbar.component.css',
  templateUrl: './ticket-toolbar.component.html',
})
export class TicketToolbarComponent {
  readonly activeTab = input<TicketTab>('ALL');
  readonly tabChange = output<TicketTab>();

  readonly tabs: { key: TicketTab; label: string }[] = [
    { key: 'ALL', label: 'All' },
    { key: 'OPEN', label: STATUS_LABELS.OPEN },
    { key: 'IN_PROGRESS', label: STATUS_LABELS.IN_PROGRESS },
    { key: 'RESOLVED', label: STATUS_LABELS.RESOLVED },
    { key: 'CLOSED', label: STATUS_LABELS.CLOSED },
  ];
}
