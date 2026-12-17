import { Component } from "react";
import { useLocation } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

function Fallback({ onRetry }) {
  const { t } = useLanguage();
  return (
    <div role="alert" className="w-full text-center py-32 mt-20 text-text-main">
      <h2 className="text-xl font-bold mb-3">{t("somethingWentWrong")}</h2>
      <button onClick={onRetry} className="text-brand font-semibold hover:underline cursor-pointer">
        {t("retry")}
      </button>
    </div>
  );
}

export default class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("Uncaught render error:", error, info.componentStack);
  }

  componentDidUpdate(prevProps) {
    // navigating to another page clears the error
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false });
    }
  }

  render() {
    if (this.state.hasError) return <Fallback onRetry={() => this.setState({ hasError: false })} />;
    return this.props.children;
  }
}

export function RouteErrorBoundary({ children }) {
  const { pathname } = useLocation();
  return <ErrorBoundary resetKey={pathname}>{children}</ErrorBoundary>;
}
