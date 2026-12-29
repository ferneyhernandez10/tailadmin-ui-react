import { useLocation, useNavigate } from "react-router-dom";

export function NotAvailablePage() {
  const location = useLocation();
  const navigate = useNavigate();

  const section = location.pathname.split("/").filter(Boolean).pop();

  const sectionName = section
    ? section.charAt(0).toUpperCase() + section.slice(1)
    : "Esta sección";

  const handleGoBack = () => {
    navigate(-1);
  };

  return (
    <div className="flex min-h-[calc(100vh-80px)] items-center justify-center px-4 py-10 dark:bg-gray-900">
      <div className="w-full max-w-md text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-brand-50 dark:bg-brand-500/10">
          <svg
            className="h-10 w-10 text-brand-500"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="4" width="18" height="16" rx="2" />
            <path d="M8 2v4" />
            <path d="M16 2v4" />
            <path d="M3 10h18" />
            <path d="M12 14v3" />
            <path d="M12 14h.01" />
          </svg>
        </div>

        <h1 className="mb-3 text-2xl font-semibold text-gray-800 dark:text-white/90">
          {sectionName}
        </h1>

        <p className="mb-6 text-sm leading-6 text-gray-500 dark:text-gray-400">
          This section is not yet available. We are working on bringing you new
          features soon.
        </p>

        <div className="mb-7 inline-flex items-center gap-2 rounded-full bg-warning-50 px-4 py-2 dark:bg-warning-500/10">
          <span className="h-2 w-2 rounded-full bg-warning-500" />

          <span className="text-xs font-medium text-warning-700 dark:text-warning-400">
            Coming soon
          </span>
        </div>

        <div>
          <button
            type="button"
            onClick={handleGoBack}
            className="rounded-lg bg-brand-500 px-5 py-3 text-sm font-medium text-white transition hover:bg-brand-600"
          >
            go back
          </button>
        </div>
      </div>
    </div>
  );
}
