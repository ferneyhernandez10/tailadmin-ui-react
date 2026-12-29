import { DropdownMenu } from "../atoms/DropdownMenu";
import SalesAreaChart from "../molecules/SalesAreaChart";

export function AnalyticsActiveUsersCard({
  activeDropdownId,
  handleToggleDropDown,
  closeDropDown,
  openDropDown,
  activeUsersCount,
  onPulse,
  onDataUpdate,
}) {
  return (
    <div className="col-span-12 xl:col-span-5">
      <div className="h-full rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[3%] md:p-6">
        <div className="flex items-start justify-between">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white/[90%]">
            Active Users
          </h3>

          <DropdownMenu
            variant="card"
            activeDropdownId={activeDropdownId}
            id="active-users"
            onToggleDropDown={handleToggleDropDown}
            onCloseDropDown={closeDropDown}
            openDropDown={openDropDown}
          />
        </div>

        <div className="mt-6 flex items-end gap-1.5">
          <div className="flex items-center gap-2.5">
            <span className="relative inline-block h-5 w-5">
              <span className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 transform rounded-full bg-error-500">
                <span
                  onAnimationIteration={onPulse}
                  className="absolute -left-1 -top-1 inline-flex h-4 w-4 animate-ping rounded-full bg-error-400 opacity-75"
                ></span>{" "}
              </span>
            </span>
            <span className="activeUsers text-lg font-semibold text-gray-800 transition-all duration-500 ease-in-out dark:text-white/[90%]">
              {activeUsersCount}
            </span>
          </div>
          <span className="mb-1 block text-sm text-gray-500 dark:text-gray-400">
            Live visitors
          </span>
        </div>
        <div className="my-5 min-h-[155px] overflow-hidden rounded-xl bg-gray-50 dark:bg-gray-900">
          <div className="-me-2.5 -ms-[22px] h-full">
            <SalesAreaChart onDataUpdate={onDataUpdate} />
          </div>
        </div>
        <div className="flex items-center justify-center gap-6">
          <div>
            <p className="text-center text-lg font-semibold text-gray-800 dark:text-white/[90%]">
              224
            </p>
            <p className="mt-0.5 text-center text-xs text-gray-500 dark:text-gray-400">
              Avg, Daily
            </p>
          </div>

          <div className="h-11 w-px bg-gray-200 dark:bg-gray-800"></div>

          <div>
            <p className="text-center text-lg font-semibold text-gray-800 dark:text-white/[90%]">
              1.4K
            </p>
            <p className="mt-0.5 text-center text-xs text-gray-500 dark:text-gray-400">
              Avg, Weekly
            </p>
          </div>

          <div className="h-11 w-px bg-gray-200 dark:bg-gray-800"></div>

          <div>
            <p className="text-center text-lg font-semibold text-gray-800 dark:text-white/[90%]">
              22.1K
            </p>
            <p className="mt-0.5 text-center text-xs text-gray-500 dark:text-gray-400">
              Avg, Monthly
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
