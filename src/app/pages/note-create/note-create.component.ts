import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NotesService } from '../../services/notes.service';

@Component({
  selector: 'app-note-create',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './note-create.component.html',
  styleUrl: './note-create.component.scss'
})
export class NoteCreateComponent {
  private notesService = inject(NotesService);
  private router = inject(Router);

  title = '';
  content = '';

  save() {
    if (!this.title.trim()) return;

    this.notesService.addNote(this.title, this.content);
    this.router.navigate(['/']);
  }
}
