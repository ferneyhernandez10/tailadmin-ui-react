import ReactApexChart from "react-apexcharts";
import { DropdownMenu } from "../atoms/DropdownMenu";

export function AnalyticsAcquisitionChannelsCard({
  activeDropdownId,
  handleToggleDropDown,
  closeDropDown,
  options,
  series,
}) {
  return (
    <div className="col-span-12 xl:col-span-7">
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[3%] sm:p-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white/[90%]">
            Acquisition Channels
          </h3>
          <DropdownMenu
            variant="dots"
            size="sm"
            id="acquisition-channels"
            activeDropdownId={activeDropdownId}
            onToggleDropDown={handleToggleDropDown}
            onCloseDropDown={closeDropDown}
            menuStyle={{
              transformOrigin: "right top",
              left: "811.963px",
              top: "173.375px",
            }}
            menuClassName="fixed z-[999]"
          />
        </div>
        <div className="mt-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              <div className="flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-[#7592FF]"></span>
                <span className="text-sm font-normal text-gray-700 dark:text-gray-400">
                  Direct
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-[#BDB4FE]"></span>
                <span className="text-sm font-normal text-gray-700 dark:text-gray-400">
                  Organic
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-[#7CD4FD]"></span>
                <span className="text-sm font-normal text-gray-700 dark:text-gray-400">
                  Referral
                </span>
              </div>
            </div>
            <div className="text-base font-medium text-gray-800 dark:text-white/[90%]">
              Total: 120k
            </div>
          </div>
        </div>
        <div className="custom-scrollbar mt-6 max-w-full overflow-x-auto">
          <div className="min-w-130 -ms-4 xl:min-w-full">
            <ReactApexChart
              options={options}
              series={series}
              type="bar"
              height={240}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
