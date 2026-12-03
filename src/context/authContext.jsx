import { createContext, useContext, useEffect, useState } from "react";
import { authService } from "../services/authService";
import { supabase } from "../services/supabaseClient";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
      setIsLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const login = (email, password) => authService.login(email, password);
  const signUp = (email, password, fullName) => authService.signUp(email, password, fullName);
  const logout = () => authService.logout();
  const changePassword = (email, current, next) => authService.changePassword(email, current, next);
  const deleteAccount = () => authService.deleteAccount();

  return (
    <AuthContext.Provider  value={{ user, isLoading, login, signUp, logout, changePassword, deleteAccount }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);