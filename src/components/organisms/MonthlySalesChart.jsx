import ReactApexChart from "react-apexcharts";

import { DropdownMenu } from "../atoms/DropdownMenu";

export function MonthlySalesChart({
  activeDropdownId,
  handleToggleDropDown,
  closeDropDown,
  salesOptions,
  salesSeries,
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-5 pt-5 dark:border-gray-800 dark:bg-white/[3%] sm:px-6 sm:pt-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white/[90%]">
          Monthly Sales
        </h3>
        <DropdownMenu
          variant="card"
          activeDropdownId={activeDropdownId}
          id="monthly-sales"
          onToggleDropDown={handleToggleDropDown}
          onCloseDropDown={closeDropDown}
        />
      </div>

      <div className="custom-scrollbar max-w-full overflow-y-hidden md:overflow-visible">
        <div className="min-w-172.5 -ml-5 h-full min-h-[195px] pl-2 xl:min-w-full rtl:-mr-5 rtl:ml-0 rtl:pl-0 rtl:pr-2">
          <div className="apexcharts-canvas apexchartsclm3g27d apexcharts-light h-[180px] w-[682px] md:w-[874px] lg:w-[946px] xl:w-[502px] 2xl:w-[642px]">
            <ReactApexChart
              options={salesOptions}
              series={salesSeries}
              type="bar"
              height={180}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
