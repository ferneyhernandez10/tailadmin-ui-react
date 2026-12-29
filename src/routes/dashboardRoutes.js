import { menuGroups } from "../data/menuData.js";

// Sections that have a page implemented (Secciones que tienen una página implementada)
export const availableRoutes = {
  ecommerce: "/ecommerce",
  analytics: "/analytics",
};

// Retrieve all routes from menuGroups (Obtener todas las rutas a partir de menuGroups)
export const dashboardRoutes = menuGroups.flatMap((group) =>
  group.items.flatMap((item) => {
    const routes = [];

    // Main elements with page (Elementos principales con page)
    if (item.page) {
      routes.push({
        id: item.page,
        label: item.label,
        path: `/${item.page}`,
      });
    }

    // Secondary elements of submenus (Elementos secundarios de los submenús)
    if (item.children) {
      item.children.forEach(([id, label]) => {
        routes.push({
          id,
          label,
          path: `/${id}`,
        });
      });
    }

    return routes;
  }),
);
