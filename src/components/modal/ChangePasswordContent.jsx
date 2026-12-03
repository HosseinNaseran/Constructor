import { useState } from "react";
import { FiCheck, FiX } from "react-icons/fi";
import Input from "../Input";
import LoadingButton from "../LoadingButton";
import { useAuth } from "../../context/authContext";

export default function ChangePassword({ onClose }) {
  const { user, changePassword } = useAuth();

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const hasMinLength = newPassword.length >= 8;
  const hasMaxLength = newPassword.length <= 32;
  const hasUpperLower = /[a-z]/.test(newPassword) && /[A-Z]/.test(newPassword);
  const hasSymbol = /[!@#$%^&*(),.?":{}|<>]/.test(newPassword);
  const hasNumber = /\d/.test(newPassword);

  const allValid = hasMinLength && hasMaxLength && hasUpperLower && hasSymbol && hasNumber;
  const canSubmit = allValid && newPassword === confirmPassword && currentPassword.length > 0;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!canSubmit || isLoading) return;

    setError("");
    setIsLoading(true);
    try {
      await changePassword(user.email, currentPassword, newPassword);
      setSuccess(true);
      setTimeout(onClose, 1200);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const rules = [
    { label: "At least 8 characters", valid: hasMinLength },
    { label: "At most 32 characters", valid: hasMaxLength },
    { label: "Contains upper & lowercase", valid: hasUpperLower },
    { label: "Contains a symbol (!@#$%^&*)", valid: hasSymbol },
    { label: "Contains a number", valid: hasNumber },
  ];

  return (
    <form onSubmit={handleSubmit}>
      <p className="text-sm text-gray-500 text-center mb-6 leading-6">
        Your password must be 8 to 32 characters and include uppercase,
        lowercase, numbers, and symbols.
      </p>

      <Input
        id="currentPassword"
        type="password"
        autoComplete="current-password"
        label="Current Password *"
        placeholder="Enter current password"
        value={currentPassword}
        onChange={(e) => setCurrentPassword(e.target.value)}
        disabled={isLoading}
        className="mb-4"
      />

      <Input
        id="newPassword"
        type="password"
        autoComplete="new-password"
        label="New Password *"
        placeholder="Enter new password"
        value={newPassword}
        onChange={(e) => setNewPassword(e.target.value)}
        disabled={isLoading}
      />

      <div className="mt-3 mb-5 space-y-1.5">
        {rules.map((rule) => (
          <div
            key={rule.label}
            className={`flex items-center gap-2 text-xs ${rule.valid ? "text-green-600" : "text-gray-400"}`}
          >
            {rule.valid ? <FiCheck size={14} /> : <FiX size={14} />}
            <span>{rule.label}</span>
          </div>
        ))}
      </div>

      <Input
        id="confirmPassword"
        type="password"
        autoComplete="new-password"
        label="Confirm Password *"
        placeholder="Confirm new password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        disabled={isLoading}
        className="mb-4"
      />

      {confirmPassword && newPassword !== confirmPassword && (
        <p className="text-xs text-red-500 mb-4">Passwords do not match.</p>
      )}
      {error && <p className="text-xs text-red-500 mb-4">{error}</p>}
      {success && <p className="text-xs text-green-600 mb-4">Password changed successfully.</p>}

      <LoadingButton
        type="submit"
        isLoading={isLoading}
        loadingText="Changing..."
        disabled={!canSubmit || success}
        className={`w-full py-3 rounded-xl font-semibold transition-colors ${
          canSubmit ? "bg-blue-600 text-white hover:bg-blue-700 cursor-pointer" : "bg-orange-200 text-white"
        }`}
      >
        Change Password
      </LoadingButton>
    </form>
  );
}