import { useContext } from 'react';
import { AuthContext, type AuthContextValue } from './authContextDef';

export function useAdminAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAdminAuth must be used inside AuthProvider.');
  }
  return ctx;
}
