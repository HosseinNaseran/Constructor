import { useEffect, useRef, useState } from "react";
import { MdDarkMode, MdLightMode } from "react-icons/md";

export function ThemeToggle() {
  const [dark, setDark] = useState(() => localStorage.getItem("theme") === "dark");
  const btnRef = useRef(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  const handleToggle = () => {
    const nextDark = !dark;

    if (!document.startViewTransition || !btnRef.current) {
      setDark(nextDark);
      return;
    }

    const rect = btnRef.current.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = document.startViewTransition(() => {
      document.documentElement.classList.toggle("dark", nextDark);
      localStorage.setItem("theme", nextDark ? "dark" : "light");
      setDark(nextDark);
    });

    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 500,
          easing: "ease-in-out",
          pseudoElement: "::view-transition-new(root)",
        }
      );
    });
  };

  return (
    <button
      ref={btnRef}
      type="button"
      onClick={handleToggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      title={dark ? "Light Mode" : "Dark Mode"}
      className="relative w-10 sm:w-12 h-5.5 sm:h-6 rounded-full bg-subtle border border-border-main p-0.5 flex items-center cursor-pointer transition-colors duration-300 hover:border-brand/60 shrink-0"
    >
      <span
        className={`w-4.5 sm:w-5 h-4.5 sm:h-5 rounded-full bg-brand text-white flex items-center justify-center shadow-sm transform transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
          dark
            ? "ltr:translate-x-[17px] sm:ltr:translate-x-[22px] rtl:-translate-x-[17px] sm:rtl:-translate-x-[22px] rotate-360"
            : "translate-x-0 rotate-0"
        }`}
      >
        {dark ? (
          <MdDarkMode className="text-[11px] sm:text-xs" />
        ) : (
          <MdLightMode className="text-[11px] sm:text-xs" />
        )}
      </span>
    </button>
  );
}