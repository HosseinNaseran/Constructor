import { useState } from "react";
import Section from "../../components/Section";
import Div from "../../components/Div";
import Modal from "../../components/Modal";
import { BsKey } from "react-icons/bs";
import { Link2Icon, Trash2 } from "lucide-react";
import { RxExit } from "react-icons/rx";
import LogoutContent from "../../components/modal/LogoutContent";
import ConnectedServicesContent from "../../components/modal/ConnectedServicesContent";
import ChangePasswordContent from "../../components/modal/ChangePasswordContent";
import DeleteAccount from "../../components/modal/DeleteAccount";
import { useAuth } from "../../context/authContext";
import { useLanguage } from "../../context/LanguageContext";

export default function Privacy() {
  const { logout, deleteAccount } = useAuth();
  const { t } = useLanguage();

  const [activeModal, setActiveModal] = useState(null);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  const isBusy = isLoggingOut || isDeleting;

  const closeModal = () => {
    setActiveModal(null);
    setDeleteError("");
  };

  const guardedClose = () => {
    if (!isBusy) closeModal();
  };

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await logout();
      closeModal();
    } catch (err) {
      alert(err.message);
    } finally {
      setIsLoggingOut(false);
    }
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    setDeleteError("");
    try {
      await deleteAccount();
      closeModal();
    } catch (err) {
      setDeleteError(err.message || t("somethingWentWrong"));
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="w-full flex flex-col items-center bg-surface text-text-main">
      <h1 className="text-2xl text-text-main font-bold mt-7">{t("privacyTitle")}</h1>

      <Section title={t("passwordManagement")}>
        <Div
          title={t("password")}
          para="******"
          Icon={<BsKey className="w-5 h-5" />}
          onClick={() => setActiveModal("password")}
        />
      </Section>

      <Section title={t("privacyTitle")}>
        <Div
          title={t("connectedServices")}
          para={t("connectedServicesDesc")}
          Icon={<Link2Icon className="w-5 h-5" />}
          onClick={() => setActiveModal("services")}
        />
        <Div
          title={t("logout")}
          Icon={<RxExit className="w-5 h-5" />}
          onClick={() => setActiveModal("logout")}
        />
        <Div
          title={t("deleteAccount")}
          Icon={<Trash2 className="w-5 h-5" />}
          onClick={() => setActiveModal("delete")}
        />
      </Section>

      <Modal
        isOpen={activeModal === "password"}
        onClose={closeModal}
        title={t("changePassword")}
      >
        <ChangePasswordContent onClose={closeModal} />
      </Modal>

      <Modal
        isOpen={activeModal === "services"}
        onClose={closeModal}
        title={t("connectedServices")}
      >
        <ConnectedServicesContent />
      </Modal>

      <Modal
        isOpen={activeModal === "logout"}
        onClose={guardedClose}
        title={t("logout")}
      >
        <LogoutContent
          onCancel={closeModal}
          onConfirm={handleLogout}
          isLoading={isLoggingOut}
        />
      </Modal>

      <Modal
        isOpen={activeModal === "delete"}
        onClose={guardedClose}
        title={t("deleteAccount")}
      >
        <DeleteAccount
          onCancel={closeModal}
          onConfirm={handleDelete}
          isLoading={isDeleting}
          error={deleteError}
        />
      </Modal>
    </div>
  );
}