export default function PeriodSelector({ selectedPeriod, onPeriodChange }) {
  const periods = [
    { id: "12months", label: "12 months" },
    { id: "30days", label: "30 days" },
    { id: "7days", label: "7 days" },
    { id: "24hours", label: "24 hours" },
  ];

  return (
    <>
      {periods.map((period) => {
        const isSelected = selectedPeriod === period.id;

        return (
          <button
            key={period.id}
            type="button"
            onClick={() => onPeriodChange(period.id)}
            className={`h-8 rounded-md px-3 text-sm font-medium transition-colors ${
              isSelected
                ? "bg-white text-gray-900 shadow-sm dark:bg-gray-800 dark:text-white"
                : "text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
            }`}
          >
            {period.label}
          </button>
        );
      })}
    </>
  );
}
