import { DropdownMenu } from "../atoms/DropdownMenu";
import SessionsChart from "../organisms/SessionsChart";

export function AnalyticsSessionsByDeviceCard({
  activeDropdownId,
  handleToggleDropDown,
  closeDropDown,
}) {
  return (
    <div className="col-span-12 xl:col-span-5">
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[3%] sm:p-6">
        <div className="mb-9 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white/[90%]">
            Sessions By Device
          </h3>

          <DropdownMenu
            variant="dots"
            size="sm"
            id="sessions-by-device"
            activeDropdownId={activeDropdownId}
            onToggleDropDown={handleToggleDropDown}
            onCloseDropDown={closeDropDown}
            menuStyle={{
              transformOrigin: "right top",
              left: "1316.8px",
              top: "173.375px",
            }}
            menuClassName="fixed z-[999]"
          />
        </div>
        <div>
          <div className="mx-auto flex justify-center" id="chartDarkStyle">
            <SessionsChart />
          </div>
        </div>
      </div>
    </div>
  );
}
