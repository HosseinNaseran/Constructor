import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/authContext";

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

/*
  Neumorphism needs a surface that is NOT pure white, so the light shadow
  (#ffffff) can actually show up. Surface: #ecf0f3
  Dark shadow: #cbced1   Light shadow: #ffffff

  NOTE: Tailwind only detects full, static class strings, so every class
  below is written out in full (no string interpolation inside variants).
*/
const surface = "bg-[#ecf0f3]";

const raised = "shadow-[9px_9px_16px_#cbced1,-9px_-9px_16px_#ffffff]";
const pressed =
  "shadow-[inset_5px_5px_10px_#cbced1,inset_-5px_-5px_10px_#ffffff]";
const activePressed =
  "active:shadow-[inset_5px_5px_10px_#cbced1,inset_-5px_-5px_10px_#ffffff]";

const InputField = ({ icon: Icon, ...props }) => (
  <div
    className={`w-full h-10 flex items-center gap-3 rounded-full px-5 py-3 mb-4 ${surface} ${pressed}`}
  >
    <Icon className="text-gray-500 shrink-0 w-5 h-5" />
    <input
      {...props}
      className="w-full h-10 bg-transparent outline-none text-sm text-gray-700 placeholder-gray-500"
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

  const { login } = useAuth();
  const location = useLocation()
  const navigate = useNavigate();

  const from = location.state?.from?.pathname || "/account"

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      await login(email, password);
      navigate(from , {replace: true});
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={`w-full flex items-center justify-center ${surface}`}>
      <div style={{ perspective: "500px" }}>
        <div
          className="relative w-120 h-120 transition-transform duration-700 ease-in-out"
          style={{
            transformStyle: "preserve-3d",
            transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
          }}
        >
          {/* ---------- Front: Login ---------- */}
          <div
            className={`absolute inset-0 rounded-full ${surface} ${raised} flex flex-col items-center justify-center px-20`}
            style={{ backfaceVisibility: "hidden" }}
          >
            <form
              onSubmit={handleSubmit}
              className="w-full flex flex-col items-center"
            >
              <h2 className="text-3xl font-extrabold text-gray-700">Login</h2>
              <p className="text-xs text-gray-500 mb-6">
                Sign in to your account
              </p>

              <InputField
                icon={MailIcon}
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <InputField
                icon={LockIcon}
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <div className="w-full flex items-center justify-between mb-6 text-[11px]">
                <button
                  type="button"
                  onClick={() => setRemember((r) => !r)}
                  className="flex items-center gap-2 text-gray-600"
                >
                  <span
                    className={`relative w-8 h-4 rounded-full transition-colors duration-200 ${
                      remember ? "bg-red-500" : surface
                    } ${pressed}`}
                  >
                    <span
                      className={`absolute top-0.5 left-0.5 w-3 h-3 rounded-full bg-white shadow transition-transform duration-200 ${
                        remember ? "translate-x-4" : ""
                      }`}
                    />
                  </span>
                  Remember me
                </button>
                <a
                  href="#"
                  className="text-gray-500 hover:text-red-500 transition-colors"
                >
                  Forgot password?
                </a>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-3 rounded-full ${surface} text-red-500 text-xs font-bold tracking-wider ${raised} ${activePressed} disabled:opacity-60 mb-4 transition-shadow`}
              >
                {isSubmitting ? "Logging in..." : "Login"}
              </button>

              {error && <p className="text-red-500 text-xs mb-3">{error}</p>}
            </form>

            <p className="text-[12px] text-gray-600 mt-2">
              Don&apos;t have an account?{" "}
              <button
                type="button"
                onClick={() => setIsFlipped(true)}
                className="text-red-500 font-semibold hover:underline"
              >
                Sign up
              </button>
            </p>
          </div>

          {/* ---------- Back: Sign Up ---------- */}
          <div
            className={`absolute inset-0 rounded-full ${surface} ${raised} flex flex-col items-center justify-center px-11`}
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
          >
            <h2 className="text-3xl font-extrabold text-gray-700">Sign Up</h2>
            <p className="text-xs text-gray-500 mb-6">Create your account</p>

            <InputField icon={UserIcon} type="text" placeholder="Full name" />
            <InputField icon={MailIcon} type="email" placeholder="Email" />
            <InputField
              icon={LockIcon}
              type="password"
              placeholder="Password"
            />

            <button
              type="button"
              className={`w-full py-3 rounded-full ${surface} text-red-500 text-xs font-bold tracking-wider ${raised} ${activePressed} mb-4 mt-2 transition-shadow`}
            >
              CREATE ACCOUNT
            </button>

            <p className="text-[12px] text-gray-600">
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => setIsFlipped(false)}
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