export default function Div({ title, para, Icon, onClick }) {
  return (
    <div
      onClick={onClick}
      className="rounded-xl p-4 my-4 
        flex items-center justify-between cursor-pointer shadow-sm transition-all"
    >
      <div className="flex gap-3 items-center">
        <div className="w-fit text-orange-600">{Icon}</div>

        <div>
          <h2 className="font-medium text-gray-800">{title}</h2>
          <p className="text-sm text-gray-500">{para}</p>
        </div>
      </div>

      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 rotate-90 text-gray-400"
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
