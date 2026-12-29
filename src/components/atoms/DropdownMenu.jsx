import { useEffect, useRef } from "react";

export function DropdownMenu({
  id,
  activeDropdownId,
  open,
  onToggleDropDown,
  onCloseDropDown,
  onClick,
  onClose,
  variant = "card", // "card" | "dots"
  size = "md", // "sm" | "md"
  menuClassName = "",
  menuStyle,
  onViewMore,
  onDelete,
}) {
  const isOpen =
    typeof open === "boolean"
      ? open
      : id !== undefined && activeDropdownId !== undefined
        ? activeDropdownId === id
        : false;

  const menuRef = useRef(null);

  const handleClose = () => {
    onCloseDropDown?.();
    onClose?.();
  };

  const handleToggle = (e) => {
    if (onToggleDropDown) {
      onToggleDropDown(id);
    }
    onClick?.(e);
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        handleClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onCloseDropDown, onClose]);

  const dotsButtonClasses =
    size === "sm"
      ? `inline-flex size-8 shrink-0 items-center justify-center rounded-[10px] border-none bg-transparent text-gray-700 transition-all outline-none select-none hover:bg-gray-50 hover:text-gray-800 focus-visible:ring-3 focus-visible:ring-gray-300/50 focus-visible:outline-hidden active:translate-y-px dark:text-gray-300 dark:hover:bg-gray-700/[50%] dark:hover:text-white ${
          isOpen
            ? "bg-gray-50 text-gray-800 dark:bg-gray-700/[50%] dark:text-white"
            : ""
        }`
      : `text-gray-400 hover:text-gray-700 dark:hover:text-white ${
          isOpen ? "text-gray-700 dark:text-white" : ""
        }`;

  const renderIcon = () => {
    if (variant === "dots" && size === "sm") {
      return (
        <svg
          className="size-5"
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="1"></circle>
          <circle cx="19" cy="12" r="1"></circle>
          <circle cx="5" cy="12" r="1"></circle>
        </svg>
      );
    }

    return (
      <svg
        className="fill-current"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M10.2441 6C10.2441 5.0335 11.0276 4.25 11.9941 4.25H12.0041C12.9706 4.25 13.7541 5.0335 13.7541 6C13.7541 6.9665 12.9706 7.75 12.0041 7.75H11.9941C11.0276 7.75 10.2441 6.9665 10.2441 6ZM10.2441 18C10.2441 17.0335 11.0276 16.25 11.9941 16.25H12.0041C12.9706 16.25 13.7541 17.0335 13.7541 18C13.7541 18.9665 12.9706 19.75 12.0041 19.75H11.9941C11.0276 19.75 10.2441 18.9665 10.2441 18ZM11.9941 10.25C11.0276 10.25 10.2441 11.0335 10.2441 12C10.2441 12.9665 11.0276 13.75 11.9941 13.75H12.0041C12.9706 13.75 13.7541 12.9665 13.7541 12C13.7541 11.0335 12.9706 10.25 12.0041 10.25H11.9941Z"
        ></path>
      </svg>
    );
  };

  const renderMenuCard = () => {
    if (variant === "dots") {
      return (
        <div
          style={menuStyle}
          className={`shadow-theme-lg w-40 space-y-1 rounded-2xl border border-gray-200 bg-white p-2 outline-none dark:border-gray-800 dark:bg-[#1E2635] ${menuClassName}`}
        >
          <button
            type="button"
            onClick={() => {
              onViewMore?.();
              handleClose();
            }}
            className="flex w-full rounded-lg px-3 py-2 text-left font-normal text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/[5%] dark:hover:text-gray-300 rtl:text-right"
          >
            View More
          </button>
          <button
            type="button"
            onClick={() => {
              onDelete?.();
              handleClose();
            }}
            className="flex w-full rounded-lg px-3 py-2 text-left font-normal text-red-500 hover:bg-red-50 hover:text-red-600 dark:text-red-400 dark:hover:bg-red-500/[10%] dark:hover:text-red-300 rtl:text-right"
          >
            Delete
          </button>
        </div>
      );
    }

    return (
      <div className="absolute right-0 top-full z-40 w-40 space-y-1 rounded-2xl border border-gray-200 bg-white p-2 shadow-lg dark:border-gray-800 dark:bg-gray-dark rtl:left-0 rtl:right-auto">
        <button
          type="button"
          onClick={() => {
            onViewMore?.();
            handleClose();
          }}
          className="flex w-full rounded-lg px-3 py-2 text-left text-xs font-medium text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-300 rtl:text-right"
        >
          View More
        </button>
        <button
          type="button"
          onClick={() => {
            onDelete?.();
            handleClose();
          }}
          className="flex w-full rounded-lg px-3 py-2 text-left text-xs font-medium text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-300 rtl:text-right"
        >
          Delete
        </button>
      </div>
    );
  };

  return (
    <div ref={menuRef} className="relative h-fit">
      <button
        type="button"
        onClick={handleToggle}
        className={
          variant === "dots"
            ? dotsButtonClasses
            : isOpen
              ? "text-gray-700 dark:text-white"
              : "text-gray-400 hover:text-gray-700 dark:hover:text-white"
        }
        {...(variant === "dots"
          ? { "aria-haspopup": "true", "aria-expanded": isOpen }
          : {})}
      >
        {renderIcon()}
      </button>

      {isOpen && renderMenuCard()}
    </div>
  );
}
