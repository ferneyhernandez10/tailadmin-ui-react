import { DropdownMenu } from "../atoms/DropdownMenu";
import { ReportArrowIcon } from "../atoms/ReportArrowIcon";

export function RankedMetricTableCard({
  id,
  activeDropdownId,
  onToggleDropDown,
  onCloseDropDown,
  title,
  sourceHeader,
  metricHeader,
  reportLabel,
  rows,
  cardPaddingClass = "p-5 md:p-6",
  titleClassName = "text-lg font-semibold text-gray-800 dark:text-white/[90%]",
}) {
  return (
    <div
      className={`rounded-2xl border border-gray-200 bg-white ${cardPaddingClass} dark:border-gray-800 dark:bg-white/[3%]`}
    >
      <div className="flex items-start justify-between">
        <h3 className={titleClassName}>{title}</h3>

        <DropdownMenu
          variant="card"
          id={id}
          activeDropdownId={activeDropdownId}
          onToggleDropDown={onToggleDropDown}
          onCloseDropDown={onCloseDropDown}
          menuClassName="absolute top-full right-0 z-40 rtl:right-auto rtl:left-0"
        />
      </div>
      <div className="my-6">
        <div className="flex items-center justify-between border-b border-gray-100 pb-4 dark:border-gray-800">
          <span className="text-xs text-gray-400">{sourceHeader}</span>
          <span className="text-right text-xs text-gray-400 rtl:text-left">
            {metricHeader}
          </span>
        </div>

        {rows.map((row, index) => (
          <div
            key={`${row.label}-${index}`}
            className="flex items-center justify-between border-b border-gray-100 py-3 dark:border-gray-800"
          >
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {row.label}
            </span>
            <span className="text-right text-sm text-gray-500 dark:text-gray-400 rtl:text-left">
              {row.value}
            </span>
          </div>
        ))}
      </div>
      <a
        href="#"
        className="flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white p-2.5 text-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[3%]"
      >
        <span>{reportLabel}</span>
        <ReportArrowIcon />
      </a>
    </div>
  );
}
