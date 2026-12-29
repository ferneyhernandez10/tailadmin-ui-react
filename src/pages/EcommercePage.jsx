import { useOutletContext } from "react-router-dom";

import { EcommerceDashboardTemplate } from "../components/templates/EcommerceDashboardTemplate.jsx";

import { getDashboardChartConfig } from "../config/dashboardCharts.js";

import country01 from "../image/country-01.svg";
import country02 from "../image/country-02.svg";

import product01 from "../image/product-01.jpg";
import product02 from "../image/product-02.jpg";
import product03 from "../image/product-03.jpg";
import product04 from "../image/product-04.jpg";
import product05 from "../image/product-05.jpg";

export function EcommercePage() {
  const {
    activeDropdownId,
    handleToggleDropDown,
    closeDropDown,
    openDropDown,
    open,
    setOpen,
    selected,
    darkMode,
  } = useOutletContext();

  const chartConfig = getDashboardChartConfig(darkMode);

  return (
    <EcommerceDashboardTemplate
      activeDropdownId={activeDropdownId}
      handleToggleDropDown={handleToggleDropDown}
      closeDropDown={closeDropDown}
      openDropDown={openDropDown}
      open={open}
      setOpen={setOpen}
      salesOptions={chartConfig.salesOptions}
      salesSeries={chartConfig.salesSeries}
      radialOptions={chartConfig.radialOptions}
      radialSeries={chartConfig.radialSeries}
      areaOptions={chartConfig.areaOptions}
      areaSeries={chartConfig.areaSeries}
      selected={selected}
      country01={country01}
      country02={country02}
      product01={product01}
      product02={product02}
      product03={product03}
      product04={product04}
      product05={product05}
    />
  );
}
