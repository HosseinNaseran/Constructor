import { FunctionsHttpError } from "@supabase/supabase-js";
import { supabase } from "./supabaseClient";

const REMEMBER_KEY = "remember_me";

const setRemember = (remember) => {
  localStorage.setItem(REMEMBER_KEY, String(remember));
  document.cookie = "session_alive=1; path=/; SameSite=Lax";
};


export const shouldDropSession = () =>
  localStorage.getItem(REMEMBER_KEY) === "false" && !document.cookie.includes("session_alive=1");

const normalize = (email) => email.trim().toLowerCase();
const authError = (code, message) => Object.assign(new Error(message), { code });

export const authService = {
 startSignUp: async (email, fullName) => {
  const { error } = await supabase.auth.signInWithOtp({
    email: normalize(email),
    options: { shouldCreateUser: true, data: { full_name: fullName.trim() } },
  });
  if (error) {
    throw error.status === 429
      ? authError("rate_limited", "Please wait a minute before requesting another code.")
      : authError("otp_send_failed", "Could not send the verification code. Please try again.");
  }
},

verifySignUp: async ({ email, code, password, fullName }) => {
  const { error } = await supabase.auth.verifyOtp({
    email: normalize(email),
    token: code,
    type: "email",
  });
  if (error) throw authError("otp_invalid", "The code is invalid or has expired.");

  const { error: updateError } = await supabase.auth.updateUser({
    password,
    data: { full_name: fullName.trim() },
  });
  if (updateError) {
    await supabase.auth.signOut({ scope: "local" });
    throw authError("password_set_failed", "Could not set your password. Please start again.");
  }
  setRemember(true);
},

login: async (email, password, remember = true) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: normalize(email),
    password,
  });
  if (error) {
    throw error.message?.includes("Invalid login credentials")
      ? authError("invalid_credentials", "Incorrect email or password.")
      : error;
  }
  setRemember(remember);
  return data;
},
  logout: async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  },

  requestPasswordReset: async (email) => {
    const { error } = await supabase.auth.resetPasswordForEmail(normalize(email), {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    if (error) throw error;
  },

  resetPassword: async (newPassword) => {
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) throw error;
  },

  changePassword: async (email, currentPassword, newPassword) => {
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