import { AnalyticsKpiCard } from "../molecules/AnalyticsKpiCard";

const KPI_ITEMS = [
  {
    title: "Unique Visitors",
    value: "24.7K",
    trendValue: "+20%",
    trendLabel: "Vs last month",
    trendVariant: "success",
  },
  {
    title: "Total Pageviews",
    value: "55.9K",
    trendValue: "+4%",
    trendLabel: "Vs last month",
    trendVariant: "success",
  },
  {
    title: "Bounce Rate",
    value: "54%",
    trendValue: "-1.59%",
    trendLabel: "Vs last month",
    trendVariant: "error",
  },
  {
    title: "Visit Duration",
    value: "2m 56s",
    trendValue: "+7%",
    trendLabel: "Vs last month",
    trendVariant: "success",
  },
];

export function AnalyticsKpiGrid() {
  return (
    <div className="col-span-12">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 xl:grid-cols-4">
        {KPI_ITEMS.map((item) => (
          <AnalyticsKpiCard key={item.title} {...item} />
        ))}
      </div>
    </div>
  );
}
