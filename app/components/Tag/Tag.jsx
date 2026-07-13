export default function Tag({ children, className = "" }) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full border-amber-100 border-2
         bg-gradient-to-r from-blue-400 to-white dark:from-black dark:to-[#c0b7cf] px-4 py-2 text-xs font-medium
          text-black dark:text-white leading-none ${className}`}
    >
      {children}
    </span>
  );
}
