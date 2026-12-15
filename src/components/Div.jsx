export default function Div({ title, para, Icon, onClick }) {
  return (
    <div
      onClick={onClick}
      className="rounded-xl p-4 my-4 bg-card border border-border-main hover:bg-subtle/60
        flex items-center justify-between cursor-pointer shadow-sm transition-all"
    >
      <div className="flex gap-3 items-center">
        <div className="w-fit text-brand shrink-0">{Icon}</div>

        <div>
          <h2 className="font-medium text-text-main">{title}</h2>
          <p className="text-sm text-text-muted">{para}</p>
        </div>
      </div>

      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 rotate-90 rtl:-rotate-90 text-text-muted shrink-0 transition-transform"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M5 15l7-7 7 7"
        />
      </svg>
    </div>
  );
}