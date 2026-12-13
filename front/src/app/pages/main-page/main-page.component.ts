import { Component, computed, inject, signal } from '@angular/core';
import { PRIORITY_LABELS, STATUS_LABELS, Ticket, TicketStatus } from '../../models/ticket.model';
import { TicketService } from '../../services/ticket.service';

type Tab = 'ALL' | TicketStatus;

const PAGE_SIZE = 10;

@Component({
  imports: [],
  selector: 'app-main-page',
  styleUrl: './main-page.component.css',
  templateUrl: './main-page.component.html',
})
export class MainPageComponent {
  private readonly ticketService = inject(TicketService);

  readonly statusLabels = STATUS_LABELS;
  readonly priorityLabels = PRIORITY_LABELS;
  readonly tabs: { key: Tab; label: string }[] = [
    { key: 'ALL', label: 'All' },
    { key: 'OPEN', label: STATUS_LABELS.OPEN },
    { key: 'IN_PROGRESS', label: STATUS_LABELS.IN_PROGRESS },
    { key: 'RESOLVED', label: STATUS_LABELS.RESOLVED },
    { key: 'CLOSED', label: STATUS_LABELS.CLOSED },
  ];

  readonly activeTab = signal<Tab>('ALL');
  readonly page = signal(1);
  readonly selectedIds = signal<ReadonlySet<number>>(new Set());

  readonly filtered = computed(() => {
    const tab = this.activeTab();
    const all = this.ticketService.tickets();
    return tab === 'ALL' ? all : all.filter((t) => t.status === tab);
  });
  readonly pageCount = computed(() => Math.max(1, Math.ceil(this.filtered().length / PAGE_SIZE)));
  readonly pageTickets = computed(() => {
    const start = (this.page() - 1) * PAGE_SIZE;
    return this.filtered().slice(start, start + PAGE_SIZE);
  });
  readonly allPageSelected = computed(
    () => this.pageTickets().length > 0 && this.pageTickets().every((t) => this.selectedIds().has(t.id)),
  );

  selectTab(tab: Tab): void {
    this.activeTab.set(tab);
    this.page.set(1);
  }

  changePage(delta: number): void {
    this.page.update((p) => Math.min(this.pageCount(), Math.max(1, p + delta)));
  }

  toggle(ticket: Ticket): void {
    this.selectedIds.update((ids) => {
      const next = new Set(ids);
      if (!next.delete(ticket.id)) next.add(ticket.id);
      return next;
    });
  }

  toggleAllOnPage(): void {
    const select = !this.allPageSelected();
    this.selectedIds.update((ids) => {
      const next = new Set(ids);
      for (const t of this.pageTickets()) {
        if (select) next.add(t.id);
        else next.delete(t.id);
      }
      return next;
    });
  }

  clearSelection(): void {
    this.selectedIds.set(new Set());
  }

  ticketCode(t: Ticket): string {
    return `TRG-${String(t.id).padStart(3, '0')}`;
  }
}
