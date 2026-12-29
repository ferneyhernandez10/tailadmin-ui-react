export function CountryDemographicRow({
  flagSrc,
  countryName,
  customersText,
  percentage,
  widthClass,
  wrapperClassName,
}) {
  return (
    <div className={`flex items-center justify-between ${wrapperClassName}`}>
      <div className="flex items-center gap-3">
        <div className="w-full max-w-8 items-center rounded-full">
          <img src={flagSrc} alt={countryName} />
        </div>
        <div>
          <p className="text-sm font-semibold text-gray-800 dark:text-white/[90%]">
            {countryName}
          </p>
          <span className="block text-xs text-gray-500 dark:text-gray-400">
            {customersText}
          </span>
        </div>
      </div>
      <div className="flex w-full max-w-[140px] items-center gap-3">
        <div className="relative block h-2 w-full max-w-[100px] rounded bg-gray-200 dark:bg-gray-800">
          <div
            className={`absolute left-0 top-0 flex h-full bg-brand-500 ${widthClass} items-center justify-center rounded text-xs font-medium text-white rtl:left-auto rtl:right-0`}
          ></div>
        </div>
        <p className="text-sm font-medium text-gray-800 dark:text-white/[90%]">
          {percentage}
        </p>
      </div>
    </div>
  );
}
