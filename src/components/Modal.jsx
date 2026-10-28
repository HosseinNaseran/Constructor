import { useEffect } from "react";
import { FiX } from "react-icons/fi";

export default function Modal({ isOpen, onClose, title, children }) {

  useEffect(() => {
    if (!isOpen) return;

    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleEsc);

    return () => {
      window.removeEventListener("keydown", handleEsc);
    };
  }, [isOpen, onClose]);

 useEffect(() => {
  if (!isOpen) return;

  document.body.style.overflow = "hidden";

  return () => {
    document.body.style.overflow = "auto";
  };
}, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative bg-white rounded-2xl shadow-2xl p-6 w-full max-w-lg">
        <div className="flex justify-between mb-4 items-center">
          <h2>{title}</h2>
          <button onClick={onClose}>
            <FiX />
          </button>
        </div>
        <div>{children}</div>
      </div>
    </div>
  );
}