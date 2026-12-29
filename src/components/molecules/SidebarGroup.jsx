import { useLocation } from "react-router-dom";

import { SidebarItem } from "./SidebarItem";

export const SidebarGroup = ({
  group,
  sidebarExpanded,
  selected,
  openItem,
  openChild,
  Icon,
  Chevron,
}) => {
  const location = useLocation();

  const currentPath = location.pathname.replace(/\/+$/, "") || "/";

  return (
    <section>
      <h3
        className={`mb-4 flex h-5 items-center text-xs uppercase leading-[5] text-gray-400 ${
          !sidebarExpanded ? "xl:text-center" : ""
        }`}
      >
        <span className={!sidebarExpanded ? "xl:hidden" : ""}>
          {group.title}
        </span>

        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
          className={`menu-group-icon mx-auto hidden h-6 w-6 fill-current ${
            !sidebarExpanded ? "hidden xl:block" : "hidden"
          }`}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M6.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM12.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM18.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1-1.5 0Z"
          />
        </svg>
      </h3>

      <ul className="mb-6 flex flex-col gap-1">
        {group.items.map((item, index) => {
          const hasActiveChild = item.children?.some(
            ([childId]) => currentPath === `/${childId}`,
          );

          const isCurrentPage = item.page && currentPath === `/${item.page}`;

          // Checks exclusively whether the submenu is expanded (Controla exclusivamente si el submenú está desplegado)
          const isOpen = selected === item.id;

          // Controls exclusively the style of the active element (Controla exclusivamente el estilo del elemento activo)
          const isActive = Boolean(hasActiveChild || isCurrentPage);

          return (
            <SidebarItem
              key={item.id || index}
              item={item}
              isOpen={isOpen}
              isActive={isActive}
              sidebarExpanded={sidebarExpanded}
              openItem={openItem}
              openChild={openChild}
              Icon={Icon}
              Chevron={Chevron}
            />
          );
        })}
      </ul>
    </section>
  );
};
