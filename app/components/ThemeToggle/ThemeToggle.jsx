// "use client";
// import { useTheme } from "@/app/context/ThemeContext";

// export default function ThemeToggle() {
//   const { theme, toggle } = useTheme();
//   const isDark = theme === "dark";

//   return (
//     <button
//       onClick={toggle}
//       aria-label="Toggle theme"
//       className="relative h-7 w-12 rounded-full bg-black transition-colors duration-300 dark:bg-white"
//     >
//       <span
//         className={`absolute top-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-md transition-transform duration-300 ${
//           isDark ? "left-0.5" : "right-0.5"
//         }`}
//       >
//         {isDark ? (
//           <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
//             <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
//           </svg>
//         ) : (
//           <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
//             <circle cx="12" cy="12" r="5" />
//             <line x1="12" y1="1" x2="12" y2="3" />
//             <line x1="12" y1="21" x2="12" y2="23" />
//             <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
//             <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
//             <line x1="1" y1="12" x2="3" y2="12" />
//             <line x1="21" y1="12" x2="23" y2="12" />
//             <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
//             <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
//           </svg>
//         )}
//       </span>
//     </button>
//   );
// }


// "use client";

// import { FaMoon, FaSun } from "react-icons/fa";
// import { useTheme } from "@/app/context/ThemeContext";

// export default function ThemeToggle() {
//   const { theme, toggle } = useTheme();
//   const isDark = theme === "dark";

//   return (
//     <button
//       onClick={toggle}
//       aria-label="Toggle theme"
//       className="relative h-7 w-15 rounded-full bg-blue-200 transition-colors duration-300 dark:bg-white"
//     >
//       <span
//         className={`absolute top-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-md transition-all duration-300 ${
//           isDark
//             ? "left-0.5 bg-zinc-900 text-white"
//             : "right-0.5 bg-white text-yellow-500"
//         }`}
//       >
//         {isDark ? (
//           <FaMoon size={12} />
//         ) : (
//           <FaSun size={12} />
//         )}
//       </span>
//     </button>
//   );
// }


"use client";

import { FaMoon, FaSun } from "react-icons/fa";
import { useTheme } from "@/app/context/ThemeContext";
import { FaCloud } from "react-icons/fa";

export default function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      onClick={toggle}
      className={`relative h-8 w-20 overflow-hidden rounded-full transition-all duration-500 border border-blue-300 dark:border-amber-50 ${
        isDark
          ? "bg-gradient-to-r from-slate-900 to-blue-950"
          : "bg-gradient-to-r from-sky-400 to-sky-300"
      }`}
    >
      {/* Background Decorations */}
      {isDark ? (
        <>
          {/* Stars */}
          <span className="absolute left-10 top-2 h-1 w-1 rounded-full bg-white" />
          <span className="absolute left-14 top-4 h-1.5 w-1.5 rounded-full bg-yellow-200" />
          <span className="absolute left-16 top-1 h-1 w-1 rounded-full bg-white" />
          <span className="absolute left-12 top-6 h-1 w-1 rounded-full bg-white" />
        </>
      ) : (
        <>
          {/* Clouds */}
          {/* <div className="absolute left-2 top-3 flex">
            <span className="h-3 w-3 rounded-full bg-white opacity-90" />
            <span className="-ml-1 h-4 w-4 rounded-full bg-white opacity-90" />
            <span className="-ml-1 h-3 w-3 rounded-full bg-white opacity-90" />
           
          
          </div> */}
           <FaCloud className="absolute left-1 top-4 text-white" size={30}/>
            <FaCloud className=" absolute right-9 top-3 text-white" size={13}/>
              <FaCloud className=" absolute left-2 top-1 text-white" size={13}/>
                <FaCloud className=" absolute right-8 top-0 text-white" size={13}/>
          
        
        

         
        </>
      )}

      {/* Toggle Circle */}
      <span
        className={`absolute top-1 flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-lg transition-all duration-500 ${
          isDark ? "left-1" : "left-[52px]"
        }`}
      >
        {isDark ? (
          <FaMoon className="text-yellow-400" size={12} />
        ) : (
          <FaSun className="text-yellow-500" size={12} />
        )}
      </span>
    </button>
  );
}