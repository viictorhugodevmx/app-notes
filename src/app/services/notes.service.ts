import { Injectable, signal, computed } from '@angular/core';
import { Note, NOTES } from '../data/notes.data';

@Injectable({
  providedIn: 'root'
})
export class NotesService {
  private notes = signal<Note[]>(NOTES);

  // selectors
  notes$ = computed(() => this.notes());

  // actions (luego agregamos CRUD)
  getById(id: number) {
    return this.notes().find(note => note.id === id);
  }

  addNote(title: string, content: string) {
    const newNote = {
      id: Date.now(),
      title,
      content,
      createdAt: new Date()
    };

    this.notes.update(notes => [newNote, ...notes]);
  }

  updateNote(id: number, title: string, content: string) {
    this.notes.update(notes =>
      notes.map(note =>
        note.id === id
          ? { ...note, title, content }
          : note
      )
    );
  }

  deleteNote(id: number) {
    this.notes.update(notes =>
      notes.filter(note => note.id !== id)
    );
  }
}
