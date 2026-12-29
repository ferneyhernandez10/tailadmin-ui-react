import { AnalyticsAcquisitionChannelsCard } from "../organisms/AnalyticsAcquisitionChannelsCard";
import { AnalyticsActiveUsersCard } from "../organisms/AnalyticsActiveUsersCard";
import { AnalyticsChannelAndPageTables } from "../organisms/AnalyticsChannelAndPageTables";
import { AnalyticsCustomersDemographicCard } from "../organisms/AnalyticsCustomersDemographicCard";
import { AnalyticsKpiGrid } from "../organisms/AnalyticsKpiGrid";
import { AnalyticsRecentOrdersCard } from "../organisms/AnalyticsRecentOrdersCard";
import { AnalyticsSessionsByDeviceCard } from "../organisms/AnalyticsSessionsByDeviceCard";
import { AnalyticsVisitorChartCard } from "../organisms/AnalyticsVisitorChartCard";

export function AnalyticsDashboardTemplate({
  activeDropdownId,
  handleToggleDropDown,
  closeDropDown,
  openDropDown,
  selectedPeriod,
  onPeriodChange,
  darkMode,
  onToggleDropDown,
  activeUsersCount,
  onPulse,
  onDataUpdate,
  open,
  setOpen,
  options,
  series,
  usa,
  france,
  yemen,
  flags,
}) {
  return (
    <div className="max-w-(--breakpoint-2xl) mx-auto bg-gray-50 p-4 pb-20 dark:bg-gray-900 md:p-6 md:pb-6">
      <div className="grid grid-cols-12 gap-4 md:gap-6">
        <AnalyticsKpiGrid />

        <AnalyticsVisitorChartCard
          selectedPeriod={selectedPeriod}
          onPeriodChange={onPeriodChange}
          darkMode={darkMode}
        />

        <AnalyticsChannelAndPageTables
          activeDropdownId={activeDropdownId}
          handleToggleDropDown={handleToggleDropDown}
          closeDropDown={closeDropDown}
        />

        <AnalyticsActiveUsersCard
          activeDropdownId={activeDropdownId}
          handleToggleDropDown={handleToggleDropDown}
          closeDropDown={closeDropDown}
          openDropDown={openDropDown}
          onToggleDropDown={onToggleDropDown}
          activeUsersCount={activeUsersCount}
          onPulse={onPulse}
          onDataUpdate={onDataUpdate}
        />

        <AnalyticsAcquisitionChannelsCard
          activeDropdownId={activeDropdownId}
          handleToggleDropDown={handleToggleDropDown}
          closeDropDown={closeDropDown}
          open={open}
          setOpen={setOpen}
          options={options}
          series={series}
        />

        <AnalyticsSessionsByDeviceCard
          activeDropdownId={activeDropdownId}
          handleToggleDropDown={handleToggleDropDown}
          closeDropDown={closeDropDown}
          open={open}
          setOpen={setOpen}
        />

        <AnalyticsCustomersDemographicCard
          activeDropdownId={activeDropdownId}
          handleToggleDropDown={handleToggleDropDown}
          closeDropDown={closeDropDown}
          usa={usa}
          france={france}
          yemen={yemen}
        />

        <AnalyticsRecentOrdersCard flags={flags} />
      </div>
    </div>
  );
}
