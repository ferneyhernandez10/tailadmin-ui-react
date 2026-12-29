import { MetricTrendBadge } from "../atoms/MetricTrendBadge.jsx";

export function AnalyticsKpiCard({
  title,
  value,
  trendValue,
  trendLabel,
  trendVariant = "success",
}) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[3%]">
      <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>
      <div className="mt-3 flex items-end justify-between">
        <div>
          <h4 className="text-2xl font-bold text-gray-800 dark:text-white/90">
            {value}
          </h4>
        </div>
        <MetricTrendBadge
          value={trendValue}
          label={trendLabel}
          variant={trendVariant}
        />
      </div>
    </div>
  );
}
