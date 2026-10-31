import { useState } from "react";

export default function Section({ title, children, defaultOpen = true }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="shadow-2xl m-10 p-14 rounded-2xl w-full max-w-5xl">
      
      
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-700">{title}</h2>
        
        
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-gray-400 hover:text-gray-600 cursor-pointer transition-transform duration-500 ease-in-out"
          style={{ transform: isOpen ? "rotate(0deg)" : "rotate(180deg)" }}
          aria-label={`Toggle ${title}`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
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
        </button>
      </div>

      
      <div
        className={`
          overflow-hidden transition-all duration-500 ease-in-out
          ${isOpen ? "max-h-[2000px] opacity-100 mt-10" : "max-h-0 opacity-0 mt-0"}
        `}
      >
        {children}
      </div>
    </div>
  );
}