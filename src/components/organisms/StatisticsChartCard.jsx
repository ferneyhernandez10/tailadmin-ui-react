import Chart from "react-apexcharts";

import DateRangePicker from "../molecules/DateRangePicker";

export function StatisticsChartCard({ areaOptions, areaSeries, selected }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white px-5 pb-5 pt-5 dark:border-gray-800 dark:bg-white/[3%] sm:px-6 sm:pt-6">
      <div className="mb-6 flex flex-col gap-5 sm:flex-row sm:justify-between">
        <div className="w-full">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white/[90%]">
            Statistics
          </h3>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Target you've set for each month
          </p>
        </div>
        <div className="flex w-full items-start gap-3 sm:justify-end">
          <div className="inline-flex w-fit items-center gap-0.5 rounded-lg bg-gray-100 p-0.5 dark:bg-gray-900">
            <button
              type="button"
              className={`shadow-xs rounded-md bg-white px-3 py-2 text-sm font-medium text-gray-900 hover:text-gray-900 dark:bg-gray-800 dark:text-white dark:hover:text-white ${selected === "overview" ? "shadow-xs bg-white text-gray-900 dark:bg-gray-800 dark:text-white" : "text-gray-500 dark:text-gray-400"}`}
            >
              Overview
            </button>
            <button
              type="button"
              className={`dark:text-gray-400" rounded-md px-3 py-2 text-sm font-medium text-gray-500 hover:text-gray-900 dark:hover:text-white ${selected === "sales" ? "shadow-xs bg-white text-gray-900 dark:bg-gray-800 dark:text-white" : "text-gray-500 dark:text-gray-400"}`}
            >
              Sales
            </button>
            <button
              type="button"
              className={`dark:text-gray-400" rounded-md px-3 py-2 text-sm font-medium text-gray-500 hover:text-gray-900 dark:hover:text-white ${selected === "revenue" ? "shadow-xs bg-white text-gray-900 dark:bg-gray-800 dark:text-white" : "text-gray-500 dark:text-gray-400"}`}
            >
              Revenue
            </button>
          </div>
          <div className="relative w-10 xl:w-40">
            <DateRangePicker />

            {/* Decorative left-hand icon (Icono izquierdo decorativo) */}
            <div className="pointer-events-none absolute inset-0 left-4 right-auto flex items-center rtl:left-auto rtl:right-4">
              <svg
                className="fill-gray-700 dark:fill-gray-400"
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M6.66683 1.54199C7.08104 1.54199 7.41683 1.87778 7.41683 2.29199V3.00033H12.5835V2.29199C12.5835 1.87778 12.9193 1.54199 13.3335 1.54199C13.7477 1.54199 14.0835 1.87778 14.0835 2.29199V3.00033L15.4168 3.00033C16.5214 3.00033 17.4168 3.89576 17.4168 5.00033V7.50033V15.8337C17.4168 16.9382 16.5214 17.8337 15.4168 17.8337H4.5835C3.47893 17.8337 2.5835 16.9382 2.5835 15.8337V7.50033V5.00033C2.5835 3.89576 3.47893 3.00033 4.5835 3.00033L5.91683 3.00033V2.29199C5.91683 1.87778 6.25262 1.54199 6.66683 1.54199ZM6.66683 4.50033H4.5835C4.30735 4.50033 4.0835 4.72418 4.0835 5.00033V6.75033H15.9168V5.00033C15.9168 4.72418 15.693 4.50033 15.4168 4.50033H13.3335H6.66683ZM15.9168 8.25033H4.0835V15.8337C4.0835 16.1098 4.30735 16.3337 4.5835 16.3337H15.4168C15.693 16.3337 15.9168 16.1098 15.9168 15.8337V8.25033Z"
                ></path>
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="custom-scrollbar max-w-full overflow-x-auto overflow-y-hidden md:overflow-visible">
        <div className="min-w-175 -ml-4 min-h-[325px] pl-2 xl:min-w-full rtl:-mr-4 rtl:ml-0 rtl:pl-0 rtl:pr-2">
          <div className="apexcharts-canvas apexcharts2ax57bsl apexcharts-light h-[310px] w-[692px] md:w-[870px] lg:w-[942px] xl:w-[900px] 2xl:w-[1141px]">
            <Chart
              options={areaOptions}
              series={areaSeries}
              type="area"
              height={310}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
