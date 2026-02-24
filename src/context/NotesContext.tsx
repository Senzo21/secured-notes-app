import React, { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuth } from './AuthContext';
import type { Note, NotesContextType } from '../types';

const NotesContext = createContext<NotesContextType | undefined>(undefined);

interface NotesProviderProps {
  children: ReactNode;
}

const parseNotes = (raw: string | null): Note[] => {
  if (!raw) {
    return [];
  }

  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Note[]) : [];
  } catch {
    return [];
  }
};

export function NotesProvider({ children }: NotesProviderProps): JSX.Element {
  const { user } = useAuth();
  const [notes, setNotes] = useState<Note[]>([]);

  useEffect(() => {
    if (user) {
      void loadNotes();
    } else {
      setNotes([]);
    }
  }, [user]);

  const loadNotes: NotesContextType['loadNotes'] = async () => {
    if (!user) {
      setNotes([]);
      return;
    }

    const all = parseNotes(await AsyncStorage.getItem('notes'));
    setNotes(all.filter((note) => note.userEmail === user.email));
  };

  const persistAll = async (all: Note[]): Promise<void> => {
    await AsyncStorage.setItem('notes', JSON.stringify(all));
  };

  const addNote: NotesContextType['addNote'] = async ({ title, text, category }) => {
    if (!user) {
      return;
    }

    const all = parseNotes(await AsyncStorage.getItem('notes'));
    const note: Note = {
      id: Date.now().toString(),
      title,
      text,
      category,
      userEmail: user.email,
      createdAt: new Date().toISOString(),
    };

    all.push(note);
    await persistAll(all);
    setNotes(all.filter((item) => item.userEmail === user.email));
  };

  const updateNote: NotesContextType['updateNote'] = async (updated) => {
    if (!user) {
      return;
    }

    const all = parseNotes(await AsyncStorage.getItem('notes'));
    const newAll = all.map((note) =>
      note.id === updated.id ? { ...updated, updatedAt: new Date().toISOString() } : note,
    );

    await persistAll(newAll);
    setNotes(newAll.filter((item) => item.userEmail === user.email));
  };

  const deleteNote: NotesContextType['deleteNote'] = async (id) => {
    if (!user) {
      return;
    }

    const all = parseNotes(await AsyncStorage.getItem('notes'));
    const newAll = all.filter((note) => note.id !== id);
    await persistAll(newAll);
    setNotes(newAll.filter((item) => item.userEmail === user.email));
  };

  const searchNotes: NotesContextType['searchNotes'] = (query) => {
    if (!query) {
      return notes;
    }

    const terms = query.toLowerCase().split(/\s+/);
    return notes.filter((note) => {
      const indexedText = `${note.title ?? ''} ${note.text ?? ''}`.toLowerCase();
      return terms.every((word) => indexedText.includes(word));
    });
  };

  const sortNotes: NotesContextType['sortNotes'] = (order = 'desc') => {
    const sorted = [...notes].sort((a, b) => {
      const aTime = new Date(a.createdAt).getTime();
      const bTime = new Date(b.createdAt).getTime();
      return order === 'asc' ? aTime - bTime : bTime - aTime;
    });

    setNotes(sorted);
  };

  return (
    <NotesContext.Provider
      value={{ notes, addNote, updateNote, deleteNote, searchNotes, sortNotes, loadNotes }}
    >
      {children}
    </NotesContext.Provider>
  );
}

export const useNotes = (): NotesContextType => {
  const context = useContext(NotesContext);
  if (!context) {
    throw new Error('useNotes must be used within NotesProvider');
  }

  return context;
};
