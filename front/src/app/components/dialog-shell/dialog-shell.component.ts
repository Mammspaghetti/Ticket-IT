import { Component, inject, input } from '@angular/core';
import { MatDialogActions, MatDialogContent, MatDialogRef, MatDialogTitle } from '@angular/material/dialog';

/**
 * Coque générique d'un dialog : titre, bouton fermer, contenu et zone d'actions.
 * À utiliser dans le template d'un composant ouvert via MatDialog.open().
 *
 * <app-dialog-shell title="...">
 *   ...contenu...
 *   <ng-container dialogActions>...boutons...</ng-container>
 * </app-dialog-shell>
 */
@Component({
  imports: [MatDialogTitle, MatDialogContent, MatDialogActions],
  selector: 'app-dialog-shell',
  styleUrl: './dialog-shell.component.css',
  templateUrl: './dialog-shell.component.html',
})
export class DialogShellComponent {
  private readonly dialogRef = inject(MatDialogRef);

  readonly title = input.required<string>();
  readonly subtitle = input<string>();

  close(): void {
    this.dialogRef.close();
  }
}
