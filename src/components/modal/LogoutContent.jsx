import ConfirmActions from "../ConfirmActions";

export default function LogoutContent({ onCancel, onConfirm, isLoading }) {
  return (
    <div className="flex flex-col gap-5">
      <p>Are you sure?</p>
      <ConfirmActions
        onCancel={onCancel}
        onConfirm={onConfirm}
        isLoading={isLoading}
        loadingLabel="Logging out..."
      />
    </div>
  );
}