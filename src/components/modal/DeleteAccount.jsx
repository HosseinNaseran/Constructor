import { useState } from "react";
import ConfirmActions from "../ConfirmActions";
import { useLanguage } from "../../context/LanguageContext";

export default function DeleteAccount({ onCancel, onConfirm, isLoading, error }) {
  const { t } = useLanguage();
  const [text, setText] = useState("");
  const confirmWord = t("deleteConfirmWord");

  return (
    <div className="flex flex-col gap-5">
      <p className="text-sm text-gray-600 leading-6">
        {t("deleteAccountWarningPrefix")} <b>{confirmWord}</b> {t("deleteAccountWarningSuffix")}
      </p>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        disabled={isLoading}
        placeholder={t("deletePlaceholder")}
        className="border border-gray-300 rounded-2xl px-4 py-2 outline-0 focus:border-red-400 disabled:opacity-60"
      />

      {error && <p className="text-xs text-red-500">{error}</p>}

      <ConfirmActions
        onCancel={onCancel}
        onConfirm={onConfirm}
        isLoading={isLoading}
        confirmLabel={t("deleteAction")}
        loadingLabel={t("deletingAction")}
        confirmDisabled={text !== confirmWord}
      />
    </div>
  );
}