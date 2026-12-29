export const SidebarLogo = ({ sidebarExpanded, logoDark, logo, logoIcon }) => (
  <div
    className={`flex items-center gap-2 pb-7 pt-8 ${sidebarExpanded ? "justify-between" : "justify-center"}`}
  >
    <a>
      <span className={!sidebarExpanded ? "hidden" : ""}>
        <img src={logoDark} alt="Logo" className="dark:hidden" />
        <img src={logo} alt="Logo" className="hidden dark:block" />
      </span>
      <img
        src={logoIcon}
        alt="Logo icon"
        className={`${!sidebarExpanded ? "xl:block" : "hidden"}`}
      />
    </a>
  </div>
);
