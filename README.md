# TailAdmin UI — React Analytics & E-commerce Dashboard

An administrative dashboard web application built with **React (JSX)**, utilizing an **Atomic Design**-based architecture. It features support for **dark mode**, **dynamic routing via React Router**, **interactive data visualizations using ApexCharts**, **vector maps via jsVectorMap**, and a **date picker using Flatpickr**.

---

## Table of Contents

- [Overview](#overview)
- [Tech Stack and Libraries](#tech-stack-and-libraries)
- [Project Architecture (Atomic Design)](#project-architecture-atomic-design)
- [Implemented Features](#implemented-features)
- [Routes and Navigation](#routes-and-navigation)
- [State Management and Configuration](#state-management-and-configuration)
- [Styling (Tailwind CSS and CSS)](#styling-tailwind-css-and-css)
- [Technical Notes and Areas for Improvement](#technical-notes-and-areas-for-improvement)
- [Installation and Execution](#installation-and-execution)

---

## Overview

This project implements a multi-purpose dashboard inspired by analytics and e-commerce platforms. The interface is structured into reusable layers, separating visual presentation, card/widget composition, state logic, and chart configuration.

Includes:
- A **persistent layout (`DashboardLayout`)** featuring a collapsible/expandable sidebar (with hover functionality on desktop), a fixed header (`Header`), a search bar with a `⌘K` / `Ctrl+K` shortcut, a language selector, notifications, and a light/dark theme toggle. - **E-commerce View (`/ecommerce`)** featuring KPIs, monthly sales, a radial monthly target gauge, a statistical chart with a date range selector, demographics via a world map, and a table of recent orders.
- **Analytics View (`/analytics`)** featuring a KPI grid, a visitor chart by time period (`12 months`, `30 days`, `7 days`, `24 hours`), simulated real-time active users, stacked acquisition channels, sessions by device (interactive donut chart), demographics by country, and recent orders.
- **Fallback for pending sections (`NotAvailablePage`)** that automatically generates routes based on the main menu.

---

## Tech Stack and Libraries

| Category | Tool / Library | Usage in the Project |
| :--- | :--- | :--- |
| **Core UI** | **React** (`react`, `react-dom`, `StrictMode`) | Functional components in `.jsx`, hooks (`useState`, `useEffect`, `useRef`, `useCallback`), and `Outlet` context. |
| **Routing** | **React Router DOM** (`BrowserRouter`, `Routes`, `Route`, `NavLink`, `Outlet`, `useLocation`, `useNavigate`, `useOutletContext`) | Nested routes under `DashboardLayout`, initial redirection to `/ecommerce`, and dynamic generation of routes for unimplemented sections. |
| **Utility-first CSS** | **Tailwind CSS** | Responsive design, `dark:` variants, RTL (`rtl:`) support, spacing, borders, and interactive states. |
| **Traditional CSS** | **CSS (`index.css`, `flatpickr.min.css`, `jsvectormap.css`)** | Global base styles, external library stylesheets, and custom helper classes (e.g., `custom-scrollbar`, `analytics-tooltip-card`, `chartDarkStyle`). |
| **Charts** | **ApexCharts / React-ApexCharts** (`react-apexcharts`) | Bar, area, sparkline, radial bar, and donut charts with custom tooltips and dark mode support. |
| **Maps** | **jsVectorMap** (`jsvectormap/dist/maps/world.js`) | Interactive world map with geographic markers (`markers`) and container cleanup within `useEffect`. |
| **Dates** | **Flatpickr / React-Flatpickr** (`react-flatpickr`) | Date range picker (`mode: "range"`, `dateFormat: "M j"`), automatically initialized to the last 7 days. |

---

## Project Architecture (Atomic Design)

The code follows a structure based on levels of abstraction and responsibilities:

```text
src/
├── main.jsx                        # Entry point with StrictMode and index.css import
├── App.jsx                         # Wrapper with BrowserRouter and AppRoutes
├── routes/
│   ├── AppRoutes.jsx               # Definition of nested routes and fallback
│   └── dashboardRoutes.js          # Route generation based on menuGroups and a map of available routes
├── layouts/
│   └── DashboardLayout.jsx         # Main shell: mobile backdrop, Sidebar, Header, and Outlet
├── hooks/
│   └── useDashboardState.js        # Central hook: sidebar, theme, language, dropdowns, metrics, and shortcuts
├── config/
│   └── dashboardCharts.js          # ApexCharts configurations with dark mode support
├── data/
│   └── menuData.js                 # Navigation groups, languages ​​(incl. RTL), and notifications
├── pages/
│   ├── EcommercePage.jsx           # Loads assets and passes context to EcommerceDashboardTemplate
│   ├── AnalyticsPage.jsx           # Loads assets/flags and passes context to AnalyticsDashboardTemplate
│   └── NotAvailablePage.jsx        # "Coming soon" view with back navigation
└── components/
├── atoms/ # Icons SVG, Chevron, DropdownMenu, Badges, PeriodSelector, ThemeToggle 
├── molecules/                      # Cards/composite rows, SearchBar, Notifications, DateRangePicker, SidebarItem 
├── organisms/                      # Sidebar, Header, WorldMap, SessionsChart, AnalyticsChart, Tables and Cards 
└── templates/                      # EcommerceDashboardTemplate, AnalyticsDashboardTemplate