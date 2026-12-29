import { RankedMetricTableCard } from "../molecules/RankedMetricTableCard";

const TOP_CHANNELS_ROWS = [
  { label: "Google", value: "4.7K" },
  { label: "Facebook", value: "3.4K" },
  { label: "Threads", value: "2.9K" },
  { label: "Google", value: "1.5K" },
];

const TOP_PAGES_ROWS = [
  { label: "tailadmin.com", value: "4.7K" },
  { label: "preview.tailadmin.com", value: "3.4K" },
  { label: "docs.tailadmin.com", value: "2.9K" },
  { label: "tailadmin.com/componetns", value: "1.5K" },
];

export function AnalyticsChannelAndPageTables({
  activeDropdownId,
  handleToggleDropDown,
  closeDropDown,
}) {
  return (
    <div className="col-span-12 xl:col-span-7">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <RankedMetricTableCard
          id="top-channels"
          activeDropdownId={activeDropdownId}
          onToggleDropDown={handleToggleDropDown}
          onCloseDropDown={closeDropDown}
          title="Top Channels"
          sourceHeader="Source"
          metricHeader="Visitors"
          reportLabel="Channels Report"
          rows={TOP_CHANNELS_ROWS}
          cardPaddingClass="p-4 md:p-6"
          titleClassName="text-lg font-semibold text-gray-800 dark:text-white/90"
        />

        <RankedMetricTableCard
          id="top-pages"
          activeDropdownId={activeDropdownId}
          onToggleDropDown={handleToggleDropDown}
          onCloseDropDown={closeDropDown}
          title="Top Pages"
          sourceHeader="Source"
          metricHeader="Pageview"
          reportLabel="Channels Report"
          rows={TOP_PAGES_ROWS}
          cardPaddingClass="p-5 md:p-6"
          titleClassName="text-lg font-semibold text-gray-800 dark:text-white/[90%]"
        />
      </div>
    </div>
  );
}
