import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NotesService } from '../../services/notes.service';

@Component({
  selector: 'app-note-edit',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './note-edit.component.html',
  styleUrl: './note-edit.component.scss'
})
export class NoteEditComponent {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private notesService = inject(NotesService);

  id = Number(this.route.snapshot.paramMap.get('id'));
  note = this.notesService.getById(this.id);

  title = this.note?.title ?? '';
  content = this.note?.content ?? '';

  save() {
    if (!this.title.trim()) return;

    this.notesService.updateNote(this.id, this.title, this.content);
    this.router.navigate(['/']);
  }
}
