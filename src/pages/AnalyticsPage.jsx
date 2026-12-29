import { useOutletContext } from "react-router-dom";

import { AnalyticsDashboardTemplate } from "../components/templates/AnalyticsDashboardTemplate.jsx";

import { getDashboardChartConfig } from "../config/dashboardCharts.js";

import usa from "../image/usa.png";
import france from "../image/france.png";
import yemen from "../image/yemen.png";

import usaSquare from "../image/usa-square.png";
import ukSquare from "../image/uk-square.png";
import sudanSquare from "../image/sudan-square.png";
import bangladeshSquare from "../image/bangladesh-square.png";
import icelandSquare from "../image/iceland-square.png";
import norwaySquare from "../image/norway-square.png";
import franceSquare from "../image/france-square.png";

export function AnalyticsPage() {
  const {
    activeDropdownId,
    handleToggleDropDown,
    closeDropDown,
    openDropDown,
    selectedPeriod,
    handlePeriodChange,
    darkMode,
    open,
    setOpen,
    activeUsersCount,
    handlePulse,
    handleDataUpdate,
  } = useOutletContext();

  const chartConfig = getDashboardChartConfig(darkMode);

  return (
    <AnalyticsDashboardTemplate
      activeDropdownId={activeDropdownId}
      handleToggleDropDown={handleToggleDropDown}
      closeDropDown={closeDropDown}
      openDropDown={openDropDown}
      selectedPeriod={selectedPeriod}
      onPeriodChange={handlePeriodChange}
      darkMode={darkMode}
      activeUsersCount={activeUsersCount}
      onPulse={handlePulse}
      onDataUpdate={handleDataUpdate}
      open={open}
      setOpen={setOpen}
      options={chartConfig.options}
      series={chartConfig.series}
      usa={usa}
      france={france}
      yemen={yemen}
      flags={{
        usaSquare,
        ukSquare,
        sudanSquare,
        bangladeshSquare,
        icelandSquare,
        norwaySquare,
        franceSquare,
      }}
    />
  );
}
