import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/authContext";
import LoadingButton from "../components/LoadingButton";
const UserIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const MailIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 6-10 7L2 6" />
  </svg>
);

const LockIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect x="3" y="11" width="18" height="11" rx="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);

const surface = "bg-white";
const raised = "sm:shadow-[9px_9px_16px_#cbced1,-9px_-9px_16px_#ffffff]";
const pressed =
  "sm:shadow-[inset_5px_5px_10px_#cbced1,inset_-5px_-5px_10px_#ffffff]";
const neuButton =
  "bg-red-500 text-white hover:bg-red-600 sm:bg-white sm:text-red-500 sm:hover:bg-white sm:hover:text-red-600 " +
  "sm:shadow-[9px_9px_16px_#cbced1,-9px_-9px_16px_#ffffff] " +
  "sm:active:shadow-[inset_5px_5px_10px_#cbced1,inset_-5px_-5px_10px_#ffffff]";

const InputField = ({ icon: Icon, ...props }) => (
  <div
    className={`w-full h-12 flex items-center gap-3 rounded-xl px-4 mb-4 bg-white border border-gray-200 sm:bg-transparent sm:border-0 sm:rounded-full sm:px-5 ${pressed}`}
  >
    <Icon className="text-gray-500 shrink-0 w-5 h-5" />
    <input
      {...props}
      className="w-full h-full bg-transparent outline-none text-sm text-gray-700 placeholder-gray-500"
    />
  </div>
);

export default function NeumorphicAuthCard() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const [remember, setRemember] = useState(false);
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [info, setInfo] = useState("");
  const { login, signUp, requestPasswordReset } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname || "/account";
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setInfo("");
    setIsSubmitting(true);
    try {
      await login(email, password, remember);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleForgot = async () => {
    setError("");
    setInfo("");
    if (!email.trim()) return setError("Enter your email above first.");
    try {
      await requestPasswordReset(email.trim());
      setInfo("If this email has an account, a reset link is on its way.");
    } catch (err) {
      setError(err.message);
    }
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError("");
    setInfo("");
    setIsSubmitting(true);
    try {
      const data = await signUp(signupEmail, signupPassword, signupName);
      if (data.session) navigate(redirectTo, { replace: true });
      else setInfo("Please check your email to confirm your account.");
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className={`h-dvh w-full flex items-center justify-center p-4 ${surface}`}
    >
      <div
        style={{ perspective: "1000px" }}
        className="w-full max-w-md flex justify-center"
      >
        <div
          className="relative w-90 sm:min-w-125 sm:w-105 md:w-120 min-h-125 sm:h-120 transition-transform duration-700 ease-in-out"
          style={{
            transformStyle: "preserve-3d",
            transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
          }}
        >
          {/* ---------- Front: Login ---------- */}
          <div
            className={`absolute inset-0 rounded-3xl sm:rounded-full ${surface} ${raised} flex flex-col items-center justify-center p-6 sm:px-12 md:px-20 overflow-hidden sm:overflow-visible`}
            style={{ backfaceVisibility: "hidden" }}
          >
            <form
              onSubmit={handleSubmit}
              className="w-full flex flex-col items-center"
            >
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-700">
                Login
              </h2>
              <p className="text-xs text-gray-500 mb-6">
                Sign in to your account
              </p>

              <InputField
                icon={MailIcon}
                type="email"
                placeholder="Email"
                value={email}
                required
                autoComplete="email"
                onChange={(e) => setEmail(e.target.value)}
              />
              <InputField
                icon={LockIcon}
                type="password"
                placeholder="Password"
                value={password}
                required
                autoComplete="current-password"
                onChange={(e) => setPassword(e.target.value)}
              />

              <div className="w-full flex items-center justify-between mb-6 text-[11px]">
                <button
                  type="button"
                  onClick={() => setRemember((r) => !r)}
                  className="flex items-center gap-2 text-gray-600"
                >
                  <span
                    className={`relative w-8 h-4 rounded-full transition-colors duration-200 ${remember ? "bg-red-500" : "bg-gray-300"} ${pressed}`}
                  >
                    <span
                      className={`absolute top-0.5 left-0.5 w-3 h-3 rounded-full bg-white shadow transition-transform duration-200 ${remember ? "translate-x-4" : ""}`}
                    />
                  </span>
                  Remember me
                </button>
                <button
                  type="button"
                  onClick={handleForgot}
                  className="text-gray-500 hover:text-red-500 transition-colors"
                >
                  Forgot password?
                </button>
              </div>
              <LoadingButton
                type="submit"
                isLoading={isSubmitting}
                loadingText="Logging in..."
                className={`w-fit px-20 py-3 rounded-xl sm:rounded-full font-bold text-sm tracking-wider transition-all mb-4 mt-2 ${neuButton}`}
              >
                Login
              </LoadingButton>

              {error && <p className="text-red-500 text-xs mb-2">{error}</p>}
              {info && (
                <p className="text-green-600 text-xs mb-2 text-center">
                  {info}
                </p>
              )}
            </form>

            <p className="text-[12px] text-gray-600 mt-2">
              Don&apos;t have an account?{" "}
              <button
                type="button"
                onClick={() => (setError(""), setInfo(""), setIsFlipped(true))}
                className="text-red-500 font-semibold hover:underline"
              >
                Sign up
              </button>
            </p>
          </div>

          {/* ---------- Back: Sign Up ---------- */}
          <div
            className={`absolute inset-0 rounded-3xl sm:rounded-full ${surface} ${raised} flex flex-col items-center justify-center p-6 sm:px-10 md:px-11 overflow-hidden sm:overflow-visible`}
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
              pointerEvents: isFlipped ? "auto" : "none",
            }}
          >
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-700">
              Sign Up
            </h2>
            <p className="text-xs text-gray-500 mb-6">Create your account</p>

            <form
              onSubmit={handleSignUp}
              className="w-full flex flex-col items-center"
            >
              <InputField
                icon={UserIcon}
                type="text"
                placeholder="Full name"
                autoComplete="name"
                value={signupName}
                onChange={(e) => setSignupName(e.target.value)}
              />
              <InputField
                icon={MailIcon}
                type="email"
                placeholder="Email"
                autoComplete="email"
                required
                value={signupEmail}
                onChange={(e) => setSignupEmail(e.target.value)}
              />
              <InputField
                icon={LockIcon}
                type="password"
                placeholder="Password (min 6)"
                autoComplete="new-password"
                required
                minLength={6}
                value={signupPassword}
                onChange={(e) => setSignupPassword(e.target.value)}
              />

              <LoadingButton
                type="submit"
                isLoading={isSubmitting}
                loadingText="Creating..."
                className={`w-fit px-20 py-3 rounded-xl sm:rounded-full font-bold text-sm tracking-wider transition-all mb-4 mt-2 ${neuButton}`}
              >
                CREATE ACCOUNT
              </LoadingButton>

              {error && (
                <p className="text-red-500 text-xs mb-2 text-center">{error}</p>
              )}
              {info && (
                <p className="text-green-600 text-xs mb-2 text-center">
                  {info}
                </p>
              )}
            </form>

            <p className="text-[12px] text-gray-600">
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => {
                  setIsFlipped(false);
                  setError("");
                  setInfo("");
                }}
                className="text-red-500 font-semibold hover:underline"
              >
                Login
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
