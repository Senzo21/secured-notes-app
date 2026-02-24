export type NoteCategory = 'Work' | 'Study' | 'Personal';

export interface User {
  email: string;
  username: string;
  password: string;
}

export interface Note {
  id: string;
  title: string;
  text: string;
  category: NoteCategory;
  userEmail: string;
  createdAt: string;
  updatedAt?: string;
}

export interface AuthResult {
  ok: boolean;
  error?: string;
}

export interface AuthContextType {
  user: User | null;
  register: (payload: User) => Promise<AuthResult>;
  login: (payload: Pick<User, 'email' | 'password'>) => Promise<AuthResult>;
  logout: () => Promise<void>;
  updateProfile: (payload: User) => Promise<AuthResult>;
}

export interface NotesContextType {
  notes: Note[];
  addNote: (payload: Pick<Note, 'title' | 'text' | 'category'>) => Promise<void>;
  updateNote: (updated: Note) => Promise<void>;
  deleteNote: (id: string) => Promise<void>;
  searchNotes: (query: string) => Note[];
  sortNotes: (order?: 'asc' | 'desc') => void;
  loadNotes: () => Promise<void>;
}

export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  Home: undefined;
  AddEditNote: { note?: Note } | undefined;
  NoteDetail: { note?: Note };
  Profile: undefined;
};
