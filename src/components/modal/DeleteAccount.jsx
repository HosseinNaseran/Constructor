import { useState } from "react";
import ConfirmActions from "../ConfirmActions";

export default function DeleteAccount({ onCancel, onConfirm, isLoading, error }) {
  const [text, setText] = useState("");

  return (
    <div className="flex flex-col gap-5">
      <p className="text-sm text-gray-600 leading-6">
        This action is permanent. Your account and profile data will be deleted and cannot be
        recovered. Type <b>DELETE</b> to confirm.
      </p>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        disabled={isLoading}
        placeholder="DELETE"
        className="border border-gray-300 rounded-2xl px-4 py-2 outline-0 focus:border-red-400 disabled:opacity-60"
      />

      {error && <p className="text-xs text-red-500">{error}</p>}

      <ConfirmActions
        onCancel={onCancel}
        onConfirm={onConfirm}
        isLoading={isLoading}
        confirmLabel="Delete"
        loadingLabel="Deleting..."
        confirmDisabled={text !== "DELETE"}
      />
    </div>
  );
}