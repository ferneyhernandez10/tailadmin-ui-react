import { HeaderLogo } from "../atoms/HeaderLogo";
import { ThemeToggleButton } from "../atoms/ThemeToggleButton";

import { HeaderSearchBar } from "../molecules/HeaderSearchBar";
import { MobileMenuToggleButton } from "../molecules/MobileMenuToggleButton";
import { NotificationDropdown } from "../molecules/NotificationDropdown";
import { SidebarToggleButton } from "../molecules/SidebarToggleButton";
import { UserProfileDropdown } from "../molecules/UserProfileDropdown";

export function Header({
  mobileOpen,
  setMobileOpen,
  setCollapsed,
  setHasCollapsed,
  setIsSidebarHovered,
  logoDark,
  logo,
  menuToggle,
  setMenuToggle,
  search,
  setSearch,
  handleSearchSubmit,
  darkMode,
  setDarkMode,
  notifying,
  setNotifying,
  notificationOpen,
  setNotificationOpen,
  dropdownOpen,
  setDropdownOpen,
  notifications,
  owner,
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
  return (
    <header className="sticky top-0 z-[99999] flex w-full border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 xl:border-b">
      <div className="flex grow flex-col items-center justify-between xl:flex-row xl:px-6">
        <div className="flex w-full items-center justify-between gap-2 border-b border-gray-200 px-3 py-3 dark:border-gray-800 sm:gap-4 lg:py-4 xl:justify-normal xl:border-b-0 xl:px-0">
          <SidebarToggleButton
            mobileOpen={mobileOpen}
            setMobileOpen={setMobileOpen}
            setCollapsed={setCollapsed}
            setHasCollapsed={setHasCollapsed}
            setIsSidebarHovered={setIsSidebarHovered}
          />
          <HeaderLogo logoDark={logoDark} logo={logo} />
          <MobileMenuToggleButton
            menuToggle={menuToggle}
            setMenuToggle={setMenuToggle}
          />
          <HeaderSearchBar
            search={search}
            setSearch={setSearch}
            handleSearchSubmit={handleSearchSubmit}
          />
        </div>
        <div
          className={`w-full items-center justify-between gap-4 px-5 py-4 shadow-md xl:flex xl:justify-end xl:px-0 xl:shadow-none ${menuToggle ? "flex" : "hidden"}`}
        >
          <div className="flex items-center gap-2 2xsm:gap-3">
            <ThemeToggleButton darkMode={darkMode} setDarkMode={setDarkMode} />

            <NotificationDropdown
              notifying={notifying}
              setNotifying={setNotifying}
              notificationOpen={notificationOpen}
              setNotificationOpen={setNotificationOpen}
              setDropdownOpen={setDropdownOpen}
              notifications={notifications}
            />
          </div>

          <UserProfileDropdown
            owner={owner}
            dropdownOpen={dropdownOpen}
            setDropdownOpen={setDropdownOpen}
            setNotificationOpen={setNotificationOpen}
            isSubDropdownOpen={isSubDropdownOpen}
            setIsSubDropdownOpen={setIsSubDropdownOpen}
            currentLanguage={currentLanguage}
            languages={languages}
            selectedLanguage={selectedLanguage}
            handleLanguageChange={handleLanguageChange}
            ProfileIcon={ProfileIcon}
            SettingsIcon={SettingsIcon}
            InfoIcon={InfoIcon}
            LanguageIcon={LanguageIcon}
            LogoutIcon={LogoutIcon}
          />
        </div>
      </div>
    </header>
  );
}
