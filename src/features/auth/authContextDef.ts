import { createContext } from 'react';
import type { AdminSessionResult } from './authService';

export interface AuthContextValue {
  loading: boolean;
  session: AdminSessionResult;
  refreshSession: () => Promise<void>;
  signOut: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | null>(null);
