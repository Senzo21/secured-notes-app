import React, { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { AuthContextType, User } from '../types';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

const parseUsers = (raw: string | null): User[] => {
  if (!raw) {
    return [];
  }

  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as User[]) : [];
  } catch {
    return [];
  }
};

const parseUser = (raw: string | null): User | null => {
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as User;
  } catch {
    return null;
  }
};

export function AuthProvider({ children }: AuthProviderProps): JSX.Element {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    (async () => {
      const storedUser = parseUser(await AsyncStorage.getItem('user'));
      if (storedUser) {
        setUser(storedUser);
      }
    })();
  }, []);

  const register: AuthContextType['register'] = async ({ email, username, password }) => {
    const users = parseUsers(await AsyncStorage.getItem('users'));

    if (users.some((existing) => existing.email === email)) {
      return { ok: false, error: 'Email exists' };
    }

    const newUser: User = { email, username, password };
    users.push(newUser);
    await AsyncStorage.setItem('users', JSON.stringify(users));
    await AsyncStorage.setItem('user', JSON.stringify(newUser));
    setUser(newUser);

    return { ok: true };
  };

  const login: AuthContextType['login'] = async ({ email, password }) => {
    const users = parseUsers(await AsyncStorage.getItem('users'));
    const found = users.find((existing) => existing.email === email && existing.password === password);

    if (!found) {
      return { ok: false, error: 'Invalid credentials' };
    }

    await AsyncStorage.setItem('user', JSON.stringify(found));
    setUser(found);

    return { ok: true };
  };

  const logout: AuthContextType['logout'] = async () => {
    await AsyncStorage.removeItem('user');
    setUser(null);
  };

  const updateProfile: AuthContextType['updateProfile'] = async ({ email, username, password }) => {
    if (!user) {
      return { ok: false, error: 'No active user' };
    }

    const users = parseUsers(await AsyncStorage.getItem('users'));
    const idx = users.findIndex((existing) => existing.email === user.email);
    const updated: User = { email, username, password };

    if (idx > -1) {
      users[idx] = updated;
    }

    await AsyncStorage.setItem('users', JSON.stringify(users));
    await AsyncStorage.setItem('user', JSON.stringify(updated));
    setUser(updated);

    return { ok: true };
  };

  return (
    <AuthContext.Provider value={{ user, register, login, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }

  return context;
};
