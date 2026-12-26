import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FiKey, FiLock, FiMail, FiUser } from "react-icons/fi";
import { useAuth } from "../context/authContext";
import { useLanguage } from "../context/LanguageContext";
import LoadingButton from "../components/LoadingButton";
import useCountdown from "../hooks/useCountdown";
import { isStrongPassword } from "../utils/password";

const RESEND_SECONDS = 60;

const AUTH_ERRORS = {
  rate_limited: "errRateLimited",
  otp_send_failed: "errOtpSend",
  otp_invalid: "errOtpInvalid",
  password_set_failed: "errPasswordSet",
  invalid_credentials: "errInvalidCredentials",
};

const surface = "bg-surface text-text-main";
const cardSurface = "bg-card dark:bg-white/[0.04] text-text-main";
const raised =
  "sm:shadow-[9px_9px_16px_#cbced1,-9px_-9px_16px_#ffffff] " +
  "dark:sm:shadow-[9px_9px_18px_rgba(0,0,0,0.62),-9px_-9px_18px_rgba(255,255,255,0.06)]";
const pressed =
  "sm:shadow-[inset_5px_5px_10px_#cbced1,inset_-5px_-5px_10px_#ffffff] " +
  "dark:sm:shadow-[inset_5px_5px_10px_rgba(0,0,0,0.62),inset_-5px_-5px_10px_rgba(255,255,255,0.06)]";
const neuButton =
  "bg-red-500 text-white hover:bg-red-600 sm:bg-card dark:sm:bg-white/[0.05] sm:text-red-500 sm:hover:bg-card dark:sm:hover:bg-white/[0.07] sm:hover:text-red-400 " +
  "sm:shadow-[9px_9px_16px_#cbced1,-9px_-9px_16px_#ffffff] " +
  "dark:sm:shadow-[9px_9px_18px_rgba(0,0,0,0.62),-9px_-9px_18px_rgba(255,255,255,0.06)] " +
  "sm:active:shadow-[inset_5px_5px_10px_#cbced1,inset_-5px_-5px_10px_#ffffff] " +
  "dark:sm:active:shadow-[inset_5px_5px_10px_rgba(0,0,0,0.62),inset_-5px_-5px_10px_rgba(255,255,255,0.06)]";

const field = (state, setState, key, transform = (v) => v) => ({
  value: state[key],
  onChange: (e) =>
    setState((s) => ({ ...s, [key]: transform(e.target.value) })),
});

function InputField({ icon: Icon, ...props }) {
  return (
    <div
      className={`w-full h-12 flex items-center gap-3 rounded-xl px-4 mb-4 bg-card border border-border-main sm:bg-transparent sm:border-0 sm:rounded-full sm:px-5 ${pressed}`}
    >
      <Icon className="text-text-muted shrink-0 w-5 h-5" />
      <input
        {...props}
        className="w-full h-full bg-transparent outline-none text-sm text-text-main placeholder:text-text-muted"
      />
    </div>
  );
}

function SubmitButton({ isLoading, loadingText, ...props }) {
  return (
    <LoadingButton
      type="submit"
      isLoading={isLoading}
      loadingText={loadingText}
      className={`w-fit px-14 py-3 rounded-xl sm:rounded-full font-bold text-sm tracking-wider transition-all mb-4 mt-2 ${neuButton}`}
      {...props}
    />
  );
}

function LinkButton({ className = "", ...props }) {
  return (
    <button
      type="button"
      {...props}
      className={`text-red-500 font-semibold hover:underline cursor-pointer disabled:opacity-50 disabled:no-underline disabled:cursor-not-allowed ${className}`}
    />
  );
}

function Messages({ error, info }) {
  return (
    <>
      {error && (
        <p className="text-red-500 text-xs mb-2 text-center">{error}</p>
      )}
      {info && (
        <p className="text-green-600 dark:text-green-400 text-xs mb-2 text-center">
          {info}
        </p>
      )}
    </>
  );
}

function AuthFace({ title, subtitle, back = false, active, footer, children }) {
  return (
    <div
      className={`absolute inset-0 rounded-3xl sm:rounded-full ${cardSurface} ${raised} flex flex-col items-center justify-center p-6 overflow-hidden sm:overflow-visible ${
        back ? "sm:px-10 md:px-11" : "sm:px-12 md:px-20"
      }`}
      style={{
        backfaceVisibility: "hidden",
        WebkitBackfaceVisibility: "hidden",
        transform: `rotateY(${back ? 180 : 0}deg) translateZ(1px)`,
        pointerEvents: active ? "auto" : "none",
      }}
    >
      <h2 className="text-2xl sm:text-3xl font-extrabold text-text-main">
        {title}
      </h2>
      <p className="text-xs text-text-muted mb-6">{subtitle}</p>
      {children}
      <p className="text-[12px] text-text-muted mt-2">{footer}</p>
    </div>
  );
}

export default function NeumorphicAuthCard() {
  const { login, startSignUp, verifySignUp, requestPasswordReset } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname || "/account";
  const resend = useCountdown();

  const [isFlipped, setIsFlipped] = useState(false);
  const [step, setStep] = useState("details"); // "details" | "verify"
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [remember, setRemember] = useState(false);
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [signup, setSignup] = useState({
    name: "",
    email: "",
    password: "",
    code: "",
  });

  const errorText = (err) =>
    AUTH_ERRORS[err.code] ? t(AUTH_ERRORS[err.code]) : err.message;

  const flip = (toSignup) => {
    setError("");
    setInfo("");
    setStep("details");
    setIsFlipped(toSignup);
  };

  const submit = (action) => async (e) => {
    e.preventDefault();
    setError("");
    setInfo("");
    setIsSubmitting(true);
    try {
      await action();
    } catch (err) {
      setError(errorText(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLogin = submit(async () => {
    await login(loginForm.email, loginForm.password, remember);
    navigate(redirectTo, { replace: true });
  });

  const handleForgot = submit(async () => {
    if (!loginForm.email.trim()) throw new Error(t("enterEmailFirst"));
    await requestPasswordReset(loginForm.email);
    setInfo(t("resetLinkSent"));
  });

  const sendCode = async () => {
    await startSignUp(signup.email, signup.name);
    resend.start(RESEND_SECONDS);
  };

  const handleSendCode = submit(async () => {
    if (!isStrongPassword(signup.password))
      throw new Error(t("passwordTooWeak"));
    await sendCode();
    setSignup((s) => ({ ...s, code: "" }));
    setInfo(t("codeSentInfo"));
    setStep("verify");
  });

  const handleResend = submit(async () => {
    await sendCode();
    setInfo(t("codeResent"));
  });

  const handleVerify = submit(async () => {
    await verifySignUp({
      email: signup.email,
      code: signup.code,
      password: signup.password,
      fullName: signup.name,
    });
    navigate(redirectTo, { replace: true });
  });

  const isVerifyStep = step === "verify";

  return (
    <div
      className={`min-h-dvh w-full flex items-center justify-center p-4 pt-24 ${surface}`}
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
          <AuthFace
            title={t("login")}
            subtitle={t("signInToAccount")}
            active={!isFlipped}
            footer={
              <>
                {t("dontHaveAccount")}{" "}
                <LinkButton onClick={() => flip(true)}>
                  {t("signUp")}
                </LinkButton>
              </>
            }
          >
            <form
              onSubmit={handleLogin}
              className="w-full flex flex-col items-center"
            >
              <InputField
                icon={FiMail}
                type="email"
                placeholder={t("email")}
                required
                autoComplete="email"
                {...field(loginForm, setLoginForm, "email")}
              />
              <InputField
                icon={FiLock}
                type="password"
                placeholder={t("password")}
                required
                autoComplete="current-password"
                {...field(loginForm, setLoginForm, "password")}
              />

              <div className="w-full flex items-center justify-between mb-6 text-[11px]">
                <button
                  type="button"
                  onClick={() => setRemember((r) => !r)}
                  className="flex items-center gap-2 text-text-muted cursor-pointer"
                >
                  <span
                    className={`relative w-8 h-4 rounded-full transition-colors duration-200 ${
                      remember ? "bg-red-500" : "bg-subtle"
                    } ${pressed}`}
                  >
                    <span
                      className={`absolute top-0.5 start-0.5 w-3 h-3 rounded-full bg-white shadow transition-transform duration-200 ${
                        remember ? "ltr:translate-x-4 rtl:-translate-x-4" : ""
                      }`}
                    />
                  </span>
                  {t("rememberMe")}
                </button>
                <button
                  type="button"
                  onClick={handleForgot}
                  className="text-text-muted hover:text-red-500 transition-colors cursor-pointer"
                >
                  {t("forgotPassword")}
                </button>
              </div>

              <SubmitButton
                isLoading={isSubmitting}
                loadingText={t("loggingIn")}
              >
                {t("login")}
              </SubmitButton>
              <Messages error={error} info={info} />
            </form>
          </AuthFace>

          {/* ---------- Back: Sign Up ---------- */}
          <AuthFace
            back
            title={
              isVerifyStep ? t("verifyEmailTitle") : t("createAccountTitle")
            }
            subtitle={
              isVerifyStep ? t("checkYourInbox") : t("createYourAccount")
            }
            active={isFlipped}
            footer={
              <>
                {t("alreadyHaveAccount")}{" "}
                <LinkButton onClick={() => flip(false)}>
                  {t("login")}
                </LinkButton>
              </>
            }
          >
            {!isVerifyStep ? (
              <form
                onSubmit={handleSendCode}
                className="w-full flex flex-col items-center"
              >
                <InputField
                  icon={FiUser}
                  type="text"
                  placeholder={t("fullName")}
                  autoComplete="name"
                  required
                  {...field(signup, setSignup, "name")}
                />
                <InputField
                  icon={FiMail}
                  type="email"
                  placeholder={t("email")}
                  autoComplete="email"
                  required
                  {...field(signup, setSignup, "email")}
                />
                <InputField
                  icon={FiLock}
                  type="password"
                  placeholder={t("password")}
                  autoComplete="new-password"
                  required
                  {...field(signup, setSignup, "password")}
                />
                <p className="text-[10px] text-text-muted mb-2 text-center">
                  {t("passwordRulesHint")}
                </p>

                <SubmitButton
                  isLoading={isSubmitting}
                  loadingText={t("sendingCode")}
                >
                  {t("sendCodeBtn")}
                </SubmitButton>
                <Messages error={error} info={info} />
              </form>
            ) : (
              <form
                onSubmit={handleVerify}
                className="w-full flex flex-col items-center"
              >
                <p className="text-xs text-text-muted text-center mb-1">
                  {t("enterCodeSentTo")}
                </p>
                <p
                  dir="ltr"
                  className="text-xs font-bold text-text-main text-center mb-4 break-all"
                >
                  {signup.email.trim()}
                </p>
                <InputField
                  icon={FiKey}
                  type="text"
                  dir="ltr"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={6}
                  placeholder="000000"
                  required
                  {...field(signup, setSignup, "code", (v) =>
                    v.replace(/\D/g, ""),
                  )}
                />

                <SubmitButton
                  isLoading={isSubmitting}
                  loadingText={t("verifying")}
                  disabled={signup.code.length !== 6}
                >
                  {t("verifyAndCreateBtn")}
                </SubmitButton>
                <Messages error={error} info={info} />

                <div className="flex gap-4 text-[12px] text-text-muted">
                  <LinkButton
                    onClick={handleResend}
                    disabled={resend.seconds > 0 || isSubmitting}
                  >
                    {resend.seconds > 0
                      ? `${t("resendIn")} ${resend.seconds} ${t("secondsShort")}`
                      : t("resendCode")}
                  </LinkButton>
                  <LinkButton
                    onClick={() => setStep("details")}
                    disabled={isSubmitting}
                  >
                    {t("changeEmail")}
                  </LinkButton>
                </div>
              </form>
            )}
          </AuthFace>
        </div>
      </div>
    </div>
  );
}
