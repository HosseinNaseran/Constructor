import { useState } from "react";
import { MdMail } from "react-icons/md";
import LoadingButton from "./LoadingButton";
import { shopService } from "../services/shopService";
import { useToast } from "../context/ToastContext";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { notify } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await shopService.subscribe(email);
      notify("Thanks for subscribing!");
      setEmail("");
    } catch (err) {
      notify(err.message, "error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 max-w-xs">
      <p className="text-sm font-semibold text-gray-600">Get news about deals and new arrivals</p>
      <div className="rounded-3xl border border-gray-200 px-4 py-2.5 flex items-center gap-2">
        <MdMail className="text-gray-400 shrink-0" />
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email"
          className="outline-0 text-sm w-full min-w-0"
        />
      </div>
      <LoadingButton
        type="submit"
        isLoading={isLoading}
        loadingText="Subscribing..."
        className="py-2.5 px-4 text-sm font-bold text-white bg-orange-500 hover:bg-orange-600 rounded-3xl transition-colors cursor-pointer"
      >
        Subscribe
      </LoadingButton>
    </form>
  );
}