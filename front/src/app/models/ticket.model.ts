// Statuts identiques à l'enum TicketStatus du back
export type TicketStatus = 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED';

// Ces 3 champs n'existent pas encore côté back : ils servent juste à l'affichage mock
export type TicketPriority = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';

export interface Ticket {
  id: number;
  title: string;
  description: string;
  status: TicketStatus;
  category: string;
  priority: TicketPriority;
  assignee: string;
}

/** Données saisies à la création (id et statut sont attribués automatiquement). */
export type NewTicket = Omit<Ticket, 'id' | 'status'>;

export type ExportFormat = 'csv' | 'json';

/** Identifiant affiché d'un ticket, ex : TRG-007. */
export function ticketCode(t: Pick<Ticket, 'id'>): string {
  return `TRG-${String(t.id).padStart(3, '0')}`;
}

export const STATUS_LABELS: Record<TicketStatus, string> = {
  OPEN: 'Open',
  IN_PROGRESS: 'In Progress',
  RESOLVED: 'Resolved',
  CLOSED: 'Closed',
};

export const PRIORITY_LABELS: Record<TicketPriority, string> = {
  CRITICAL: 'Critical',
  HIGH: 'High',
  MEDIUM: 'Medium',
  LOW: 'Low',
};
