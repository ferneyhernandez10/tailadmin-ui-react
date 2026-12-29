import { SidebarLogo } from "../atoms/SidebarLogo";
import { SidebarCardPromo } from "../molecules/SidebarCardPromo";
import { SidebarGroup } from "../molecules/SidebarGroup";

export const Sidebar = ({
  hasCollapsed,
  collapsed,
  setIsSidebarHovered,
  sidebarClass,
  sidebarExpanded,
  logoDark,
  logo,
  logoIcon,
  menuGroups,
  selected,
  openItem,
  openChild,
  Icon,
  Chevron,
}) => {
  const handleMouseEnter = () => {
    if (hasCollapsed && collapsed && window.innerWidth >= 1280) {
      setIsSidebarHovered(true);
    }
  };

  const handleMouseLeave = () => {
    if (hasCollapsed && collapsed && window.innerWidth >= 1280) {
      setIsSidebarHovered(false);
    }
  };

  return (
    <aside
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={sidebarClass}
    >
      <SidebarLogo
        sidebarExpanded={sidebarExpanded}
        logoDark={logoDark}
        logo={logo}
        logoIcon={logoIcon}
      />

      <div className="flex flex-col overflow-y-auto duration-300 ease-linear [scrollbarWidth:none] [&::-webkit-scrollbar]:hidden">
        <nav>
          {menuGroups.map((group, index) => (
            <SidebarGroup
              key={group.title || index}
              group={group}
              sidebarExpanded={sidebarExpanded}
              selected={selected}
              openItem={openItem}
              openChild={openChild}
              Icon={Icon}
              Chevron={Chevron}
            />
          ))}
        </nav>

        {sidebarExpanded && <SidebarCardPromo />}
      </div>
    </aside>
  );
};
