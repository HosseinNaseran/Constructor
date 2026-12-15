import LoadingButton from "./LoadingButton";

export default function ConfirmActions({
  onCancel,
  onConfirm,
  isLoading,
  confirmLabel = "Confirm",
  loadingLabel,
  confirmDisabled = false,
}) {
  return (
    <div className="flex gap-10">
      <button
        onClick={onCancel}
        disabled={isLoading}
        className="flex-1 bg-white hover:bg-gray-50 rounded-2xl shadow py-2 px-4 cursor-pointer disabled:opacity-60"
      >
        Cancel
      </button>
      <LoadingButton
        variant="danger"
        onClick={onConfirm}
        isLoading={isLoading}
        loadingText={loadingLabel}
        disabled={confirmDisabled}
        className="flex-1 rounded-2xl shadow py-2 px-4"
      >
        {confirmLabel}
      </LoadingButton>
    </div>
  );
}