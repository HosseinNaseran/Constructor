import { FiHome, FiBriefcase } from "react-icons/fi";
import { useLanguage } from "../context/LanguageContext";

export default function AddressCard({
  address,
  onEdit,
  onRemove,
  onSetDefault,
}) {
  const { t } = useLanguage();
  const Icon = address.type === "home" ? FiHome : FiBriefcase;

  return (
    <div
      className={`relative rounded-2xl p-5 bg-white transition-all
        ${
          address.isDefault
            ? "border-2 border-blue-500 shadow-sm"
            : "border border-gray-200 hover:shadow-md"
        }`}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <Icon className="text-blue-600" size={22} />
          <h3 className="text-gray-800 font-semibold text-base">
            {address.title}
          </h3>
        </div>

        {address.isDefault && (
          <span
            className="bg-green-100 text-green-700 text-[11px] 
            font-bold px-3 py-1 rounded-full tracking-wide"
          >
            {t("defaultBadge")}
          </span>
        )}
      </div>

      <div className="space-y-1 text-sm text-gray-500">
        <p className="text-gray-800 font-medium">{address.receiver}</p>
        <p className="whitespace-pre-line">{address.address}</p>
        <p>
          {[address.city, address.state, address.postalCode]
            .filter(Boolean)
            .join(", ")}
          {address.country ? ` · ${address.country}` : ""}
        </p>
      </div>

      <hr className="my-4 border-gray-100" />

      <div className="flex items-center gap-6">
        <button
          onClick={() => onEdit(address)}
          className="text-sm font-medium text-blue-600 
            hover:text-purple-800 transition-colors cursor-pointer"
        >
          {t("editAction")}
        </button>

        <button
          onClick={() => onRemove(address.id)}
          className="text-sm font-medium text-gray-500 
            hover:text-red-500 transition-colors cursor-pointer"
        >
          {t("remove")}
        </button>

        {!address.isDefault && (
          <button
            onClick={() => onSetDefault(address.id)}
            className="text-sm font-medium text-gray-500 
              hover:text-blue-600 transition-colors cursor-pointer 
              ms-auto"
          >
            {t("setAsDefault")}
          </button>
        )}
      </div>
    </div>
  );
}