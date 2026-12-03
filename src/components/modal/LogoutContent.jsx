import LoadingButton from "../LoadingButton";

export default function LogoutContent({ onCancel, onConfirm, isLoading }) {
  return (
    <div className="flex flex-col gap-5">
      <p>Are you sure?</p>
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
          isLoading={isLoading}
          loadingText="Logging out..."
          className="flex-1 bg-red-500 hover:bg-red-600 text-white rounded-2xl shadow py-2 px-4 cursor-pointer"
        >
          Confirm
        </LoadingButton>
      </div>
    </div>
  );
}