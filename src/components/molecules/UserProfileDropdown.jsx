import { LanguageSubDropdown } from "./LanguageSubDropdown";

export function UserProfileDropdown({
  owner,
  dropdownOpen,
  setDropdownOpen,
  setNotificationOpen,
  isSubDropdownOpen,
  setIsSubDropdownOpen,
  currentLanguage,
  languages,
  selectedLanguage,
  handleLanguageChange,
  ProfileIcon,
  SettingsIcon,
  InfoIcon,
  LanguageIcon,
  LogoutIcon,
}) {
  const handleToggle = () => {
    setDropdownOpen((previous) => !previous);
    setNotificationOpen(false);
  };
  return (
    <div className="relative">
      <a
        onClick={handleToggle}
        className="flex items-center text-gray-700 dark:text-gray-400"
      >
        <span className="mr-3 h-11 w-11 overflow-hidden rounded-full rtl:ml-3 rtl:mr-0">
          <img src={owner} alt="owner" />
        </span>
        <span className="mr-1 block text-sm font-medium rtl:ml-1 rtl:mr-0">
          Musharof
        </span>
        <svg
          className={`stroke-gray-500 dark:stroke-gray-400 ${
            dropdownOpen ? "rotate-180" : ""
          }`}
          width="18"
          height="20"
          viewBox="0 0 18 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M4.3125 8.65625L9 13.3437L13.6875 8.65625"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </a>

      {dropdownOpen && (
        <div className="absolute right-0 mt-[17px] flex h-[318.4px] w-[260px] flex-col rounded-2xl border border-gray-200 bg-white p-3 shadow-lg dark:border-gray-800 dark:bg-gray-dark rtl:left-0 rtl:right-auto">
          <div>
            <span className="block text-sm font-medium text-gray-700 dark:text-gray-400">
              Musharof Chowdhury
            </span>
            <span className="mt-0.5 block text-xs text-gray-500 dark:text-gray-400">
              randomuser@pimjo.com
            </span>
          </div>
          <ul className="flex flex-col gap-1 border-b border-gray-200 pb-3 pt-4 dark:border-gray-800">
            <li>
              <a className="group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/[5%] dark:hover:text-gray-300">
                <ProfileIcon />
                <span>Edit profile</span>
              </a>
            </li>
            <li>
              <a
                href="chat.html"
                className="group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/[5%] dark:hover:text-gray-300"
              >
                <SettingsIcon />
                <span className="text-sm">Account settings</span>
              </a>
            </li>
            <li>
              <a
                href="profile.html"
                className="group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/[5%] dark:hover:text-gray-300"
              >
                <InfoIcon />
                <span className="text-sm">Support</span>
              </a>
            </li>
            <LanguageSubDropdown
              isSubDropdownOpen={isSubDropdownOpen}
              setIsSubDropdownOpen={setIsSubDropdownOpen}
              currentLanguage={currentLanguage}
              languages={languages}
              selectedLanguage={selectedLanguage}
              handleLanguageChange={handleLanguageChange}
              LanguageIcon={LanguageIcon}
            />
          </ul>
          <button
            type="button"
            className="group mt-3 flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/[5%] dark:hover:text-gray-300"
          >
            <LogoutIcon />
            <span>Sign out</span>
          </button>
        </div>
      )}
    </div>
  );
}
