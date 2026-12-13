import { createContext, useContext, useEffect, useState } from "react";
import { authService, shouldDropSession } from "../services/authService";
import { supabase } from "../services/supabaseClient";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(async ({ data }) => {
      if (data.session && shouldDropSession()) {
        await supabase.auth.signOut({ scope: "local" });
        setUser(null);
      } else {
        setUser(data.session?.user ?? null);
      }
      setIsLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  const value = {
    user,
    isLoading,
    login: authService.login,
    signUp: authService.signUp,
    logout: authService.logout,
    changePassword: authService.changePassword,
    deleteAccount: authService.deleteAccount,
    requestPasswordReset: authService.requestPasswordReset,
    resetPassword: authService.resetPassword,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);