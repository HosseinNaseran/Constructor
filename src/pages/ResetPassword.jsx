import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Input from "../components/Input";
import LoadingButton from "../components/LoadingButton";
import Spinner from "../components/Spinner";
import { useAuth } from "../context/authContext";
import { useToast } from "../context/ToastContext";

export default function ResetPassword() {
  const { user, resetPassword } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [waited, setWaited] = useState(false);

  // به Supabase چند لحظه فرصت می‌دهیم توکن داخل لینک را به نشست تبدیل کند
  useEffect(() => {
    const t = setTimeout(() => setWaited(true), 2000);
    return () => clearTimeout(t);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password.length < 8) return notify("Password must be at least 8 characters.", "error");
    if (password !== confirm) return notify("Passwords do not match.", "error");

    setIsLoading(true);
    try {
      await resetPassword(password);
      notify("Password updated.");
      navigate("/account", { replace: true });
    } catch (err) {
      notify(err.message, "error");
    } finally {
      setIsLoading(false);
    }
  };

  if (!user && !waited) {
    return (
      <div className="w-full flex justify-center py-32 text-blue-600">
        <Spinner size={32} />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="w-full text-center py-32 mt-20 text-gray-500">
        <p className="mb-4">This reset link is invalid or has expired.</p>
        <Link to="/login" className="text-[#FF5C35] font-semibold hover:underline">
          Back to login
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto mt-32 p-8 bg-white rounded-2xl shadow-lg space-y-5">
      <h1 className="text-2xl font-bold text-gray-700">Set a new password</h1>
      <Input id="new_password" type="password" label="New password" autoComplete="new-password"
        value={password} onChange={(e) => setPassword(e.target.value)} required />
      <Input id="confirm_password" type="password" label="Confirm password" autoComplete="new-password"
        value={confirm} onChange={(e) => setConfirm(e.target.value)} required />
      <LoadingButton type="submit" isLoading={isLoading} loadingText="Saving..."
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl cursor-pointer">
        Update password
      </LoadingButton>
    </form>
  );
}