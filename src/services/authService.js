import { FunctionsHttpError } from "@supabase/supabase-js";
import { supabase } from "./supabaseClient";
const REMEMBER_KEY = "remember_me";

const setRemember = (remember) => {
  localStorage.setItem(REMEMBER_KEY, String(remember));
  document.cookie = "session_alive=1; path=/; SameSite=Lax"; // کوکی نشست؛ با بستن مرورگر پاک می‌شود
};

// اگر کاربر «Remember me» را نزده و مرورگر بسته و باز شده، نشست باید حذف شود
export const shouldDropSession = () =>
  localStorage.getItem(REMEMBER_KEY) === "false" && !document.cookie.includes("session_alive=1");
export const authService = {


  signUp: async (email, password, fullName) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName } },
    });
    if (error) throw error;
    return data;
  },
login: async (email, password, remember = true) => {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  setRemember(remember);
  return data;
},

requestPasswordReset: async (email) => {
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/reset-password`,
  });
  if (error) throw error;
},

resetPassword: async (newPassword) => {
  const { error } = await supabase.auth.updateUser({ password: newPassword });
  if (error) throw error;
},
  logout: async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  },

  changePassword: async (email, currentPassword, newPassword) => {
    // اول رمز فعلی را تأیید می‌کنیم
    const { error: verifyError } = await supabase.auth.signInWithPassword({
      email,
      password: currentPassword,
    });
    if (verifyError) throw new Error("Current password is incorrect.");

    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) throw error;
  },

  deleteAccount: async () => {
    const { error } = await supabase.functions.invoke("delete-account");
    if (error) {
      let message = error.message;
      if (error instanceof FunctionsHttpError) {
        try {
          message = (await error.context.json()).error ?? message;
        } catch {
          /* ignore */
        }
      }
      throw new Error(message);
    }
    await supabase.auth.signOut({ scope: "local" }); 
  },
};