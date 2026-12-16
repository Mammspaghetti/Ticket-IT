import { Injectable } from '@angular/core';
import { ExportFormat, PRIORITY_LABELS, STATUS_LABELS, Ticket, ticketCode } from '../models/ticket.model';

/** Génère et télécharge un fichier d'export côté navigateur. Plus tard : possible endpoint GET /tickets/export. */
@Injectable({ providedIn: 'root' })
export class TicketExportService {
  export(tickets: Ticket[], format: ExportFormat): void {
    const date = new Date().toISOString().slice(0, 10);
    if (format === 'json') {
      this.download(JSON.stringify(tickets, null, 2), `tickets-${date}.json`, 'application/json');
    } else {
      // BOM + ';' pour qu'Excel (FR) ouvre correctement le fichier avec les accents
      this.download('\uFEFF' + this.toCsv(tickets), `tickets-${date}.csv`, 'text/csv;charset=utf-8');
    }
  }

  private toCsv(tickets: Ticket[]): string {
    const header = ['ID', 'Subject', 'Description', 'Status', 'Category', 'Priority', 'Assignee'];
    const rows = tickets.map((t) => [
      ticketCode(t),
      t.title,
      t.description,
      STATUS_LABELS[t.status],
      t.category,
      PRIORITY_LABELS[t.priority],
      t.assignee,
    ]);
    return [header, ...rows].map((r) => r.map(escapeCsv).join(';')).join('\r\n');
  }

  private download(content: string, filename: string, type: string): void {
    const url = URL.createObjectURL(new Blob([content], { type }));
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }
}

function escapeCsv(value: string): string {
  return /[";\r\n]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value;
}
