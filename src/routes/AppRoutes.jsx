import { Navigate, Route, Routes } from "react-router-dom";

import { DashboardLayout } from "../layouts/DashboardLayout.jsx";
import { EcommercePage } from "../pages/EcommercePage.jsx";
import { AnalyticsPage } from "../pages/AnalyticsPage.jsx";
import { NotAvailablePage } from "../pages/NotAvailablePage.jsx";

import { dashboardRoutes, availableRoutes } from "./dashboardRoutes.js";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<DashboardLayout />}>
        {/* Home page (Página inicial) */}
        <Route index element={<Navigate to="/ecommerce" replace />} />

        {/* Available pages (Páginas disponibles) */}
        <Route path="ecommerce" element={<EcommercePage />} />

        <Route path="analytics" element={<AnalyticsPage />} />

        {/* All other sections of the menu (Todas las demás secciones del menú) */}
        {dashboardRoutes
          .filter((route) => !availableRoutes[route.id])
          .map((route) => (
            <Route
              key={route.id}
              path={route.id}
              element={<NotAvailablePage />}
            />
          ))}

        {/* Routes that do not exist (Rutas que no existen) */}
        <Route path="*" element={<NotAvailablePage />} />
      </Route>
    </Routes>
  );
}
