import { TrendBadge } from "../atoms/TrendBadge";

export function MetricCard({
  icon,
  label,
  value,
  valueClassName,
  trendValue,
  trendDirection,
}) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[3%] md:p-6">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 dark:bg-gray-800">
        {icon}
      </div>
      <div className="mt-5 flex items-end justify-between">
        <div>
          <span className="text-sm text-gray-500 dark:text-gray-400">
            {label}
          </span>
          <h4 className={valueClassName}>{value}</h4>
        </div>
        <TrendBadge value={trendValue} direction={trendDirection} />
      </div>
    </div>
  );
}
