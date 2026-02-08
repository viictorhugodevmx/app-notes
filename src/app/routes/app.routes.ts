import { Routes } from '@angular/router';
import { NotesListComponent } from '../pages/notes-list/notes-list.component';
import { NoteCreateComponent } from '../pages/note-create/note-create.component';
import { NoteEditComponent } from '../pages/note-edit/note-edit.component';

export const routes: Routes = [
  { path: '', component: NotesListComponent },
  { path: 'new', component: NoteCreateComponent },
  { path: 'edit/:id', component: NoteEditComponent }
];
