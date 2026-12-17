import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { getSupabaseClient } from '@/lib/supabase/client';
import {
  getAdminSessionStatus,
  signOutAdmin,
  type AdminSessionResult,
} from './authService';
import { AuthContext } from './authContextDef';

const INITIAL_SESSION: AdminSessionResult = {
  configured: false,
  authenticated: false,
  isAdmin: false,
  userId: null,
  email: null,
  profile: null,
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState<boolean>(true);
  const [session, setSession] = useState<AdminSessionResult>(INITIAL_SESSION);

  const refreshSession = useCallback(async () => {
    setLoading(true);
    try {
      const status = await getAdminSessionStatus();
      setSession(status);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshSession();

    const client = getSupabaseClient();
    if (!client) return;

    const { data } = client.auth.onAuthStateChange(() => {
      void refreshSession();
    });

    return () => {
      data.subscription.unsubscribe();
    };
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
