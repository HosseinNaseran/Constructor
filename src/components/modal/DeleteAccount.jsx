import { useState } from "react";
import LoadingButton from "../LoadingButton";

export default function DeleteAccount({ onCancel, onConfirm, isLoading, error }) {
  const [text, setText] = useState("");
  const canDelete = text === "DELETE";

  return (
    <div className="flex flex-col gap-5">
      <p className="text-sm text-gray-600 leading-6">
        This action is permanent. Your account and profile data will be deleted
        and cannot be recovered. Type <b>DELETE</b> to confirm.
      </p>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        disabled={isLoading}
        placeholder="DELETE"
        className="border border-gray-300 rounded-2xl px-4 py-2 outline-0 focus:border-red-400 disabled:opacity-60"
      />

      {error && <p className="text-xs text-red-500">{error}</p>}

      <div className="flex gap-10">
        <button
          onClick={onCancel}
          disabled={isLoading}
          className="flex-1 bg-white hover:bg-gray-50 rounded-2xl shadow py-2 px-4 cursor-pointer disabled:opacity-60"
        >
          Cancel
        </button>
        <LoadingButton
          onClick={onConfirm}
          disabled={!canDelete}
          isLoading={isLoading}
          loadingText="Deleting..."
          className="flex-1 bg-red-500 hover:bg-red-600 text-white rounded-2xl shadow py-2 px-4 cursor-pointer"
        >
          Delete
        </LoadingButton>
      </div>
    </div>
  );
}