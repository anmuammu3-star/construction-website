import { useCallback, useEffect, useState, type ReactNode } from 'react';
import {
  getAdminSessionStatus,
  signOutAdmin,
  type AdminSessionResult,
} from './authService';
import { AuthContext } from './authContextDef';

const INITIAL_SESSION: AdminSessionResult = {
  configured: true,
  authenticated: false,
  isAdmin: false,
  hasAdminAccount: true,
  profile: null,
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState<boolean>(true);
  const [session, setSession] = useState<AdminSessionResult>(INITIAL_SESSION);

  const refreshSession = useCallback(async () => {
    setLoading(true);
    const status = await getAdminSessionStatus();
    setSession(status);
    setLoading(false);
  }, []);

  useEffect(() => {
    void refreshSession();
  }, [refreshSession]);

  const signOut = useCallback(async () => {
    await signOutAdmin();
    await refreshSession();
  }, [refreshSession]);

  return (
    <AuthContext.Provider value={{ loading, session, refreshSession, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}
