import { NavLink, useLocation } from "react-router-dom";

import { SidebarBadge } from "../atoms/SidebarBadge";

export const SidebarItem = ({
  item,
  isOpen,
  isActive,
  sidebarExpanded,
  openItem,
  openChild,
  Icon,
  Chevron,
}) => {
  const location = useLocation();

  const currentPath = location.pathname.replace(/\/+$/, "") || "/";

  const parentClassName = `group relative flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm font-medium transition
    ${
      isActive
        ? "bg-brand-50 text-brand-500 dark:bg-brand-500/[12%] dark:text-brand-400"
        : "text-slate-700 hover:bg-slate-100 hover:text-gray-700 dark:text-brand-400 dark:hover:bg-slate-800 dark:hover:text-gray-300"
    }
    ${!sidebarExpanded ? "xl:justify-center" : ""}
  `;

  const iconClassName = `h-6 w-6 shrink-0 transition-colors ${
    isActive
      ? "text-brand-500 dark:text-brand-400"
      : "text-gray-500 dark:text-gray-400 group-hover:text-gray-700 dark:group-hover:text-gray-300"
  }`;

  const labelClassName = `menu-item-text text-sm font-medium ${
    !sidebarExpanded ? "xl:hidden" : ""
  } ${
    isActive
      ? "text-brand-500 dark:text-brand-400"
      : "text-gray-700 dark:text-gray-300 dark:group-hover:text-gray-300"
  }`;

  const itemContent = (
    <>
      <Icon name={item.icon} className={iconClassName} />

      <span className={labelClassName}>{item.label}</span>

      {item.badge === "New" && (
        <SidebarBadge label={item.badge} sidebarExpanded={sidebarExpanded} />
      )}

      {item.children && sidebarExpanded && (
        <Chevron open={isOpen} active={isActive} />
      )}
    </>
  );

  return (
    <li>
      {/* Main element (Elemento principal) */}
      {item.children ? (
        <button
          type="button"
          onClick={() => openItem(item)}
          title={!sidebarExpanded ? item.label : undefined}
          aria-expanded={isOpen}
          className={parentClassName}
        >
          {itemContent}
        </button>
      ) : item.page ? (
        <NavLink
          to={`/${item.page}`}
          onClick={() => openItem(item)}
          title={!sidebarExpanded ? item.label : undefined}
          className={parentClassName}
        >
          {itemContent}
        </NavLink>
      ) : (
        <button
          type="button"
          onClick={() => openItem(item)}
          title={!sidebarExpanded ? item.label : undefined}
          className={parentClassName}
        >
          {itemContent}
        </button>
      )}

      {/* Submenú */}
      {item.children && isOpen && sidebarExpanded && (
        <div className="translate block transform overflow-hidden">
          <ul className="mt-2 flex flex-col gap-1 pl-9">
            {item.children.map(([childId, childLabel, isNew], index) => {
              const isChildActive = currentPath === `/${childId}`;

              return (
                <li key={childId || index}>
                  <NavLink
                    to={`/${childId}`}
                    onClick={() => openChild(item.id, childId)}
                    className={`relative flex w-full items-center rounded-lg px-3 py-2.5 text-left text-sm font-medium transition ${
                      isChildActive
                        ? "bg-brand-50 text-brand-500 dark:bg-brand-500/[12%] dark:text-brand-400"
                        : "text-gray-700 hover:bg-gray-100 hover:text-slate-900 dark:text-gray-300 dark:hover:bg-white/[5%]"
                    } `}
                  >
                    {childLabel}

                    {isNew && (
                      <span className="absolute right-3 flex items-center gap-1">
                        <span className="rounded-full bg-success-50 px-2.5 py-0.5 text-xs font-medium uppercase text-success-600 dark:bg-success-500/15 dark:text-success-500">
                          New
                        </span>
                      </span>
                    )}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </li>
  );
};
