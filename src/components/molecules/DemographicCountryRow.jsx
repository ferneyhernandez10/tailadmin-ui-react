export function DemographicCountryRow({
  flagSrc,
  countryName,
  customersText,
  percentage,
}) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="relative size-8 shrink-0 overflow-hidden rounded-lg">
          <img
            src={flagSrc}
            alt={countryName}
            className="h-8 w-8 object-cover"
          />
        </div>
        <div>
          <p className="text-sm font-semibold text-gray-800 dark:text-white/90">
            {countryName}
          </p>
          <span className="block text-xs font-normal text-gray-500 dark:text-gray-400">
            {customersText}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-center">
        <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
          {percentage}
        </p>
      </div>
    </div>
  );
}
