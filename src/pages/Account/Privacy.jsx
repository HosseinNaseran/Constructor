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

export default function Privacy() {
  const { logout, deleteAccount } = useAuth();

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
      setDeleteError(err.message || "Something went wrong.");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="w-full flex flex-col items-center">
      <h1 className="text-2xl text-gray-600 font-bold mt-7">Privacy</h1>

      <Section title="Password Management">
        <Div
          title="Password"
          para="******"
          Icon={<BsKey className="w-5 h-5" />}
          onClick={() => setActiveModal("password")}
        />
      </Section>

      <Section title="Privacy">
        <Div
          title="Connected Services"
          para="Services connected to your account"
          Icon={<Link2Icon className="w-5 h-5" />}
          onClick={() => setActiveModal("services")}
        />
        <Div
          title="Logout"
          Icon={<RxExit className="w-5 h-5" />}
          onClick={() => setActiveModal("logout")}
        />
        <Div
          title="Delete Account"
          Icon={<Trash2 className="w-5 h-5" />}
          onClick={() => setActiveModal("delete")}
        />
      </Section>

      <Modal isOpen={activeModal === "password"} onClose={closeModal} title="Change Password">
        <ChangePasswordContent onClose={closeModal} />
      </Modal>

      <Modal isOpen={activeModal === "services"} onClose={closeModal} title="Connected Services">
        <ConnectedServicesContent />
      </Modal>

      <Modal isOpen={activeModal === "logout"} onClose={guardedClose} title="Logout">
        <LogoutContent onCancel={closeModal} onConfirm={handleLogout} isLoading={isLoggingOut} />
      </Modal>

      <Modal isOpen={activeModal === "delete"} onClose={guardedClose} title="Delete Account">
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