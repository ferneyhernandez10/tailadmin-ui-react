export function Chevron({ open, active }) {
  return (
    <svg
      className={`absolute right-3 top-1/2 h-5 w-5 shrink-0 -translate-y-1/2 transition-transform duration-200 ${active ? "text-brand-500 dark:text-brand-400" : " text-gray-700 dark:text-gray-300"} ${open ? "rotate-180" : ""}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
