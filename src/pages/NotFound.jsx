import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] w-full flex flex-col items-center justify-center px-4 mt-20">
      <h1 className="text-[100px] md:text-[150px] font-extrabold text-[#FF5C35] leading-none select-none">
        404
      </h1>
      
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mt-4 mb-2">
        Page Not Found
      </h2>
      
      <p className="text-gray-500 text-center max-w-md mb-8">
        Oops! The page you are looking for doesn't exist or has been moved. 
        Let's get you back on track.
      </p>

      <Link 
        to="/" 
        className="bg-[#FF5C35] hover:bg-[#E04A26] text-white font-semibold py-3 px-8 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl flex items-center gap-2"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
        </svg>
        Back to Home
      </Link>
    </div>
  );
}