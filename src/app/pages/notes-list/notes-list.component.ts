import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NotesService } from '../../services/notes.service';

@Component({
  selector: 'app-notes-list',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './notes-list.component.html',
  styleUrl: './notes-list.component.scss'
})
export class NotesListComponent {
  private notesService = inject(NotesService);

  notes = this.notesService.notes$;

  delete(id: number) {
    const ok = confirm('¿Eliminar esta nota?');
    if (ok) {
      this.notesService.deleteNote(id);
    }
  }
}
