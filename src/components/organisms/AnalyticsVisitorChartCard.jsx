import AnalyticsChart from "../organisms/AnalyticsChart";
import PeriodSelector from "../atoms/PeriodSelector";

export function AnalyticsVisitorChartCard({
  selectedPeriod,
  onPeriodChange,
  darkMode,
}) {
  return (
    <div className="col-span-12">
      <div className="rounded-2xl border border-gray-200 bg-white px-5 pt-5 dark:border-gray-800 dark:bg-white/[3%] sm:px-6 sm:pt-6">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white/[90%]">
              Analytics
            </h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Visitor analytics of last 30 days
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 sm:justify-end">
            <div className="flex items-center gap-0.5 rounded-lg bg-gray-100 p-0.5 dark:bg-gray-900">
              <PeriodSelector
                selectedPeriod={selectedPeriod}
                onPeriodChange={onPeriodChange}
              />
            </div>
          </div>
        </div>
        <div className="custom-scrollbar max-w-full overflow-x-auto">
          <AnalyticsChart selectedPeriod={selectedPeriod} darkMode={darkMode} />
        </div>
      </div>
    </div>
  );
}
