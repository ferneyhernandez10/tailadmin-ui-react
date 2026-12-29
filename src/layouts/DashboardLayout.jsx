import { Outlet, useLocation, useNavigate } from "react-router-dom";

import { Sidebar } from "../components/organisms/Sidebar.jsx";
import { Header } from "../components/organisms/Header.jsx";

import { Icon } from "../components/atoms/Icon.jsx";
import { Chevron } from "../components/atoms/Chevron";
import {
  ProfileIcon,
  SettingsIcon,
  InfoIcon,
  LanguageIcon,
  LogoutIcon,
} from "../components/atoms/HeaderIcons";

import { menuGroups, languages, notifications } from "../data/menuData.js";

import { useDashboardState } from "../hooks/useDashboardState.js";

import logoDark from "../image/logo-dark.svg";
import logo from "../image/logo.svg";
import logoIcon from "../image/logo-icon.svg";
import owner from "../image/owner.png";

export function DashboardLayout() {
  const dashboard = useDashboardState();

  const navigate = useNavigate();
  const location = useLocation();

  const {
    mobileOpen,
    setMobileOpen,
    collapsed,
    setCollapsed,
    hasCollapsed,
    setHasCollapsed,
    setIsSidebarHovered,
    selected,
    menuToggle,
    setMenuToggle,
    notifying,
    setNotifying,
    notificationOpen,
    setNotificationOpen,
    dropdownOpen,
    setDropdownOpen,
    isSubDropdownOpen,
    setIsSubDropdownOpen,
    search,
    setSearch,
    selectedLanguage,
    currentLanguage,
    handleLanguageChange,
    handleSearchSubmit,
    openItem,
    openChild,
    sidebarExpanded,
    sidebarClass,
    activeDropdownId,
    handleToggleDropDown,
    closeDropDown,
    openDropDown,
    open,
    setOpen,
    activeUsersCount,
    handleDataUpdate,
    handlePulse,
    selectedPeriod,
    handlePeriodChange,
    darkMode,
    setDarkMode,
  } = dashboard;

  // Identify the current section based on the URL (Identificar la sección actual según la URL)
  const currentSection = location.pathname.split("/")[1] || "ecommerce";

  // Navigation between sections (Navegación entre secciones)
  const handleNavigate = (path) => {
    navigate(path);

    setMobileOpen(false);
  };

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Background for closing the sidebar on mobile devices (Fondo para cerrar el Sidebar en dispositivos móviles) */}
      {mobileOpen && (
        <button
          type="button"
          aria-label="Cerrar menú"
          className="fixed inset-0 z-40 bg-black/40 xl:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <Sidebar
        hasCollapsed={hasCollapsed}
        collapsed={collapsed}
        setIsSidebarHovered={setIsSidebarHovered}
        sidebarClass={sidebarClass}
        sidebarExpanded={sidebarExpanded}
        logoDark={logoDark}
        logo={logo}
        logoIcon={logoIcon}
        menuGroups={menuGroups}
        selected={selected}
        openItem={openItem}
        openChild={openChild}
        Icon={Icon}
        Chevron={Chevron}
        currentSection={currentSection}
        onNavigate={handleNavigate}
      />

      {/* Main content (Contenido principal) */}
      <div className="relative flex flex-1 flex-col overflow-y-auto overflow-x-hidden">
        {/* Header */}
        <Header
          mobileOpen={mobileOpen}
          setMobileOpen={setMobileOpen}
          setCollapsed={setCollapsed}
          setHasCollapsed={setHasCollapsed}
          setIsSidebarHovered={setIsSidebarHovered}
          logoDark={logoDark}
          logo={logo}
          menuToggle={menuToggle}
          setMenuToggle={setMenuToggle}
          search={search}
          setSearch={setSearch}
          handleSearchSubmit={handleSearchSubmit}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          notifying={notifying}
          setNotifying={setNotifying}
          notificationOpen={notificationOpen}
          setNotificationOpen={setNotificationOpen}
          dropdownOpen={dropdownOpen}
          setDropdownOpen={setDropdownOpen}
          notifications={notifications}
          owner={owner}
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

        {/* Dynamic pages (Páginas dinámicas) */}
        <main className="flex-1">
          <Outlet
            context={{
              activeDropdownId,
              handleToggleDropDown,
              closeDropDown,
              openDropDown,
              open,
              setOpen,
              selected,
              darkMode,
              activeUsersCount,
              handleDataUpdate,
              handlePulse,
              selectedPeriod,
              handlePeriodChange,
            }}
          />
        </main>
      </div>
    </div>
  );
}
