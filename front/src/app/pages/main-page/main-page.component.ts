import { Component, computed, inject, signal } from '@angular/core';
import { Ticket } from '../../models/ticket.model';
import { MatDialog } from '@angular/material/dialog';
import { TicketService } from '../../services/ticket.service';
import { TicketExportService } from '../../services/ticket-export.service';
import { TicketMove, TicketTableComponent } from '../../components/ticket-table/ticket-table.component';
import { TicketCreateDialogComponent } from '../../components/ticket-create-dialog/ticket-create-dialog.component';

import { TicketTab, TicketToolbarComponent } from '../../components/ticket-toolbar/ticket-toolbar.component';
import { TicketExportDialogComponent } from '../../components/ticket-export-dialog/ticket-export-dialog.component';

const PAGE_SIZE = 10;

@Component({
  imports: [TicketTableComponent, TicketToolbarComponent],
  selector: 'app-main-page',
  styleUrl: './main-page.component.css',
  templateUrl: './main-page.component.html',
})
export class MainPageComponent {
  private readonly ticketService = inject(TicketService);
  private readonly dialog = inject(MatDialog);
  private readonly exportService = inject(TicketExportService);

  readonly activeTab = signal<TicketTab>('ALL');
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

  selectTab(tab: TicketTab): void {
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

  openExport(): void {
    TicketExportDialogComponent.open(this.dialog, { selectedIds: this.selectedIds() }).subscribe((result) => {
      if (!result) return;
      const ids = new Set(result.ids);
      this.exportService.export(this.ticketService.tickets().filter((t) => ids.has(t.id)), result.format);
    });
  }

  openCreate(): void {
    TicketCreateDialogComponent.open(this.dialog).subscribe((data) => {
      if (!data) return;
      this.ticketService.create(data);
      this.activeTab.set('ALL');
      this.page.set(1);
    });
  }

  onMoved({ ticket, target }: TicketMove): void {
    this.ticketService.move(ticket.id, target.id);
  }

  clearSelection(): void {
    this.selectedIds.set(new Set());
  }
}
