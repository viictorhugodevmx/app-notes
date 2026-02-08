export interface Note {
  id: number;
  title: string;
  content: string;
  createdAt: Date;
}

export const NOTES: Note[] = [
  {
    id: 1,
    title: 'Primera nota',
    content: 'Esta es mi primera nota',
    createdAt: new Date()
  },
  {
    id: 2,
    title: 'Aprender Angular',
    content: 'Signals, standalone y router',
    createdAt: new Date()
  }
];
