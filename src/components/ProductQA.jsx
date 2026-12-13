import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import LoadingButton from "./LoadingButton";
import { useAuth } from "../context/authContext";
import { useToast } from "../context/ToastContext";
import { questionService } from "../services/accountService";

export default function ProductQA({ productId }) {
  const { user } = useAuth();
  const { notify } = useToast();
  const [questions, setQuestions] = useState([]);
  const [text, setText] = useState("");
  const [isSending, setIsSending] = useState(false);

  const load = () => questionService.list(productId).then(setQuestions).catch(() => {});

  useEffect(() => {
    let ignore = false;
    questionService
      .list(productId)
      .then((d) => !ignore && setQuestions(d))
      .catch(() => {});
    return () => {
      ignore = true;
    };
  }, [productId]);

  const submit = async (e) => {
    e.preventDefault();
    if (text.trim().length < 5) return notify("Please write a longer question.", "error");
    setIsSending(true);
    try {
      await questionService.ask({
        productId,
        authorName: user.user_metadata?.full_name || user.email.split("@")[0],
        question: text,
      });
      setText("");
      notify("Question sent. We’ll answer it soon.");
      await load();
    } catch (err) {
      notify(err.message, "error");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="space-y-6">
      {user ? (
        <form onSubmit={submit} className="flex flex-col sm:flex-row gap-3">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={500}
            placeholder="Ask a question about this product..."
            className="flex-1 border border-gray-300 rounded-full px-5 py-2.5 text-sm outline-0 focus:border-blue-400"
          />
          <LoadingButton
            type="submit"
            isLoading={isSending}
            loadingText="Sending..."
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm px-6 py-2.5 rounded-full cursor-pointer"
          >
            Ask
          </LoadingButton>
        </form>
      ) : (
        <p className="text-sm text-gray-500">
          <Link
            to="/login"
            state={{ from: { pathname: `/product/${productId}` } }}
            className="text-blue-600 hover:underline"
          >
            Log in
          </Link>{" "}
          to ask a question.
        </p>
      )}

      {questions.length === 0 ? (
        <p className="text-sm text-gray-500">No questions yet. Be the first to ask!</p>
      ) : (
        <ul className="space-y-5">
          {questions.map((q) => (
            <li key={q.id} className="text-sm">
              <p className="text-gray-800">
                <span className="font-semibold">{q.author_name}:</span> {q.question}
              </p>
              {q.answer ? (
                <p className="text-gray-500 mt-1 pl-4 border-l-2 border-orange-300">{q.answer}</p>
              ) : (
                <p className="text-gray-400 mt-1 pl-4 text-xs">Waiting for an answer</p>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}