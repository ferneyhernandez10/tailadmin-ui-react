export function LanguageSubDropdown({
  isSubDropdownOpen,
  setIsSubDropdownOpen,
  currentLanguage,
  languages,
  selectedLanguage,
  handleLanguageChange,
  LanguageIcon,
}) {
  return (
    <li className="relative">
      <button
        type="button"
        onClick={() => setIsSubDropdownOpen((previous) => !previous)}
        className={`group flex max-h-10 w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/[5%] dark:hover:text-gray-300 ${
          isSubDropdownOpen
            ? "bg-gray-100 text-gray-900 dark:bg-white/[5%] dark:text-white"
            : "text-gray-700 hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/[5%] dark:hover:text-gray-300"
        }`}
      >
        <span className="flex items-center gap-3 text-sm">
          <LanguageIcon />
          <span>Language</span>
        </span>
        <span className="flex items-center gap-1.5 rounded-lg border border-gray-200 bg-gray-50 px-2 py-1 text-xs font-medium text-gray-700 dark:border-gray-800 dark:bg-white/[3%] dark:text-gray-300">
          <span>{currentLanguage.name}</span>
          <img
            src={currentLanguage.flag}
            alt={currentLanguage.name}
            className="size-3.5 shrink-0 overflow-hidden rounded-full"
          />
        </span>
      </button>

      {isSubDropdownOpen && (
        <div className="z-99 absolute bottom-[-179.600px] left-[-8px] right-[-7.600px] top-[44px] w-[250px] rounded-2xl border border-gray-200 bg-white p-2 shadow-lg dark:border-gray-800 dark:bg-gray-dark md:bottom-[-135.6px] md:left-[-264px] md:right-[248.4px] md:top-0">
          <ul className="flex flex-col gap-1">
            {languages.map((language) => {
              const isSelected = selectedLanguage === language.code;

              return (
                <li key={language.code}>
                  <button
                    type="button"
                    onClick={() => handleLanguageChange(language.code)}
                    className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-start text-sm font-medium transition-colors hover:text-gray-900 dark:text-gray-300 dark:hover:text-white ${
                      isSelected
                        ? "bg-brand-50 dark:bg-brand-500/15"
                        : "hover:bg-gray-100 dark:hover:bg-white/[5%]"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span
                        className={`size-1.5 shrink-0 rounded-full transition-opacity ${isSelected ? "bg-brand-500 opacity-100 dark:bg-brand-400" : "opacity-0"}`}
                      ></span>
                      <img
                        src={language.flag}
                        alt={language.name}
                        className="size-5 shrink-0 overflow-hidden rounded-full"
                      />
                      <span className="truncate">{language.name}</span>
                    </span>
                    {language.badge && (
                      <span className="rounded bg-warning-50 px-1.5 py-0.5 text-xs font-semibold text-warning-600 dark:bg-warning-500/15 dark:text-warning-400">
                        {language.badge}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </li>
  );
}
