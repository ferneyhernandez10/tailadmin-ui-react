export const SidebarBadge = ({ label, sidebarExpanded }) => (
  <span
    className={`rtl:lef-10 absolute right-10 flex items-center gap-1 rtl:right-auto ${
      !sidebarExpanded ? "xl:hidden" : ""
    }`}
  >
    <span className="block rounded-full bg-success-50 px-2.5 py-0.5 text-xs font-medium uppercase text-success-600 transition-colors group-hover:bg-success-100 dark:bg-success-500/[15%] dark:text-success-500 dark:group-hover:bg-success-500/[20%]">
      {label}
    </span>
  </span>
);
