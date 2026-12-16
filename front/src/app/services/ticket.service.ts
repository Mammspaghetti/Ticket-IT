import { moveItemInArray } from '@angular/cdk/drag-drop';
import { Injectable, signal } from '@angular/core';
import { NewTicket, Ticket, TicketPriority, TicketStatus } from '../models/ticket.model';

type Row = [string, string, TicketStatus, string, TicketPriority, string];

const ROWS: Row[] = [
  ['Critical Authentication Vulnerability', 'Faille détectée sur le endpoint de login.', 'RESOLVED', 'Security', 'CRITICAL', 'Olivia Rhye'],
  ['Search Functionality Broken', 'La recherche ne renvoie aucun résultat.', 'IN_PROGRESS', 'Frontend', 'CRITICAL', 'Olivia Rhye'],
  ['Dashboard Loading Performance', 'Le dashboard met plus de 10 s à charger.', 'OPEN', 'Frontend', 'HIGH', 'Lana Steiner'],
  ['API Rate Limiting Issues', 'Trop de 429 en heures de pointe.', 'IN_PROGRESS', 'Backend', 'MEDIUM', 'Olivia Rhye'],
  ['Mobile Responsive Layout Bug', 'Le menu déborde sur petit écran.', 'OPEN', 'Database', 'LOW', 'Demi Wilkinson'],
  ['Database Connection Pool Exhaustion', 'Le pool de connexions est saturé.', 'RESOLVED', 'DevOps', 'CRITICAL', 'Olivia Rhye'],
  ['Email Notification Delays', 'Les mails partent avec 30 min de retard.', 'IN_PROGRESS', 'Security', 'LOW', 'Lana Steiner'],
  ['SSL Certificate Expiry Alert', 'Le certificat expire dans 7 jours.', 'RESOLVED', 'Frontend', 'MEDIUM', 'Olivia Rhye'],
  ['Form Validation Error Messages', 'Messages d\'erreur incohérents.', 'CLOSED', 'Database', 'CRITICAL', 'Demi Wilkinson'],
  ['Memory Leak in Background Jobs', 'La mémoire augmente à chaque exécution.', 'IN_PROGRESS', 'Security', 'MEDIUM', 'Olivia Rhye'],
  ['Critical Authentication Vulnerability', 'Token non invalidé à la déconnexion.', 'RESOLVED', 'Security', 'HIGH', 'Lana Steiner'],
  ['Dashboard Loading Performance', 'Requêtes N+1 sur la liste des tickets.', 'OPEN', 'Security', 'HIGH', 'Olivia Rhye'],
  ['API Rate Limiting Issues', 'Limites non appliquées par utilisateur.', 'RESOLVED', 'Backend', 'LOW', 'Demi Wilkinson'],
  ['Mobile Responsive Layout Bug', 'Le tableau n\'est pas scrollable.', 'IN_PROGRESS', 'Database', 'MEDIUM', 'Olivia Rhye'],
  ['Critical Authentication Vulnerability', 'Mots de passe loggés en clair.', 'OPEN', 'Security', 'CRITICAL', 'Lana Steiner'],
  ['Database Connection Pool Exhaustion', 'Timeouts après 1 h d\'uptime.', 'CLOSED', 'DevOps', 'HIGH', 'Olivia Rhye'],
  ['Export CSV Encoding Problem', 'Les accents sont mal encodés.', 'OPEN', 'Backend', 'LOW', 'Demi Wilkinson'],
  ['Dark Mode Contrast Issues', 'Texte illisible sur fond sombre.', 'OPEN', 'Frontend', 'LOW', 'Olivia Rhye'],
  ['Slow Ticket Search Query', 'Requête SQL sans index.', 'IN_PROGRESS', 'Database', 'HIGH', 'Lana Steiner'],
  ['Password Reset Link Expired', 'Le lien expire immédiatement.', 'RESOLVED', 'Security', 'MEDIUM', 'Olivia Rhye'],
  ['Pagination Off By One', 'La dernière page est vide.', 'CLOSED', 'Frontend', 'LOW', 'Demi Wilkinson'],
  ['Docker Image Too Large', 'L\'image dépasse 1 Go.', 'OPEN', 'DevOps', 'MEDIUM', 'Lana Steiner'],
  ['Missing Audit Logs', 'Aucune trace des changements de statut.', 'IN_PROGRESS', 'Backend', 'HIGH', 'Olivia Rhye'],
];

// Tickets mockés. Plus tard : remplacer par des appels HTTP vers l'API du back (GET /tickets).
@Injectable({ providedIn: 'root' })
export class TicketService {
  readonly tickets = signal<Ticket[]>(
    ROWS.map(([title, description, status, category, priority, assignee], i) => ({
      id: i + 1,
      title,
      description,
      status,
      category,
      priority,
      assignee,
    })),
  );

  /** Ajoute un ticket en tête de liste. Plus tard : POST /tickets. */
  create(data: NewTicket): Ticket {
    const id = Math.max(0, ...this.tickets().map((t) => t.id)) + 1;
    const ticket: Ticket = { ...data, id, status: 'OPEN' };
    this.tickets.update((list) => [ticket, ...list]);
    return ticket;
  }

  /** Déplace le ticket `ticketId` à la position actuellement occupée par `targetId`. */
  move(ticketId: number, targetId: number): void {
    this.tickets.update((list) => {
      const from = list.findIndex((t) => t.id === ticketId);
      const to = list.findIndex((t) => t.id === targetId);
      if (from < 0 || to < 0 || from === to) return list;
      const next = [...list];
      moveItemInArray(next, from, to);
      return next;
    });
  }
}
