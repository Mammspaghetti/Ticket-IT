import { Injectable, signal } from '@angular/core';
import { User } from '../models/user.model';

// Utilisateur connecté mocké. Plus tard : à remplacer par l'authentification du back.
@Injectable({ providedIn: 'root' })
export class UserService {
  readonly currentUser = signal<User>({
    name: 'Guillaume Pitis',
    email: 'guillaume@ticket-it.dev',
  });
}
