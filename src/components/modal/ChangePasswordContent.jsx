import { useState } from "react";
import { FiCheck, FiX } from "react-icons/fi";
import Input from "../Input";

export default function ChangePassword({ onClose }) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const hasMinLength = newPassword.length >= 8;
  const hasMaxLength = newPassword.length <= 32;
  const hasUpperLower = /[a-z]/.test(newPassword) && /[A-Z]/.test(newPassword);
  const hasSymbol = /[!@#$%^&*(),.?":{}|<>]/.test(newPassword);
  const hasNumber = /\d/.test(newPassword);

  const allValid =
    hasMinLength && hasMaxLength && hasUpperLower && hasSymbol && hasNumber;

  const canSubmit =
    allValid && newPassword === confirmPassword && currentPassword.length > 0;

  const handleSubmit = () => {
    if (!canSubmit) return;
    console.log("Password changed:", { currentPassword, newPassword });
    onClose();
  };

  const rules = [
    { label: "At least 8 characters", valid: hasMinLength },
    { label: "At most 32 characters", valid: hasMaxLength },
    { label: "Contains upper & lowercase", valid: hasUpperLower },
    { label: "Contains a symbol (!@#$%^&*)", valid: hasSymbol },
    { label: "Contains a number", valid: hasNumber },
  ];

  return (
    <div>
      <p className="text-sm text-gray-500 text-center mb-6 leading-6">
        Your password must be 8 to 32 characters and include uppercase,
        lowercase, numbers, and symbols.
      </p>

      <Input
        id="currentPassword"
        type="password"
        label="Current Password *"
        placeholder="Enter current password"
        value={currentPassword}
        onChange={(e) => setCurrentPassword(e.target.value)}
        className="mb-4"
      />

      <Input
        id="newPassword"
        type="password"
        label="New Password *"
        placeholder="Enter new password"
        value={newPassword}
        onChange={(e) => setNewPassword(e.target.value)}
      />

      <div className="mt-3 mb-5 space-y-1.5">
        {rules.map((rule, index) => (
          <div
            key={index}
            className={`flex items-center gap-2 text-xs ${
              rule.valid ? "text-green-600" : "text-gray-400"
            }`}
          >
            {rule.valid ? <FiCheck size={14} /> : <FiX size={14} />}
            <span>{rule.label}</span>
          </div>
        ))}
      </div>

      <Input
        id="confirmPassword"
        type="password"
        label="Confirm Password *"
        placeholder="Confirm new password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        className="mb-6"
      />

      {confirmPassword && newPassword !== confirmPassword && (
        <p className="text-xs text-red-500 mb-4 -mt-3">
          Passwords do not match.
        </p>
      )}

      <button
        onClick={handleSubmit}
        disabled={!canSubmit}
        className={`w-full py-3 rounded-xl font-semibold transition-colors ${
          canSubmit
            ? "bg-blue-600 text-white hover:bg-blue-700 cursor-pointer"
            : "bg-orange-200 text-white cursor-not-allowed"
        }`}
      >
        Change Password
      </button>
    </div>
  );
}