export function MetricTrendBadge({ value, label, variant = "success" }) {
  const badgeClasses =
    variant === "error"
      ? "bg-error-50 text-xs text-error-600 dark:bg-error-500/15 dark:text-error-500 flex items-center gap-1 rounded-full px-2 py-0.5 font-medium"
      : "bg-success-50 text-xs text-success-600 dark:bg-success-500/15 dark:text-success-500 flex items-center gap-1 rounded-full px-2 py-0.5 font-medium";

  return (
    <div className="flex items-center gap-1">
      <span className={badgeClasses}>{value}</span>
      <span className="text-xs text-gray-500 dark:text-gray-400">{label}</span>
    </div>
  );
}
