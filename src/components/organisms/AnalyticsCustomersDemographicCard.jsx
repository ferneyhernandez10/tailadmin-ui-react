import { DropdownMenu } from "../atoms/DropdownMenu";
import { DemographicCountryRow } from "../molecules/DemographicCountryRow";
import WorldMap from "../organisms/WorldMap";

const ANALYTICS_MARKERS = [
  { name: "United States", coords: [37.0902, -95.7129] },
  { name: "France", coords: [46.2276, 2.2137] },
  { name: "Yemen", coords: [15.5527, 48.5164] },
];

export function AnalyticsCustomersDemographicCard({
  activeDropdownId,
  handleToggleDropDown,
  closeDropDown,
  usa,
  france,
  yemen,
}) {
  return (
    <div className="col-span-12 xl:col-span-5">
      <div>
        <div className="h-full rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[3%] sm:p-6">
          <div className="flex justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white/[90%]">
                Customers Demographic
              </h3>
              <p className="mt-1 text-sm font-normal text-gray-500 dark:text-gray-400">
                Number of customer based on country
              </p>
            </div>

            <DropdownMenu
              variant="dots"
              size="sm"
              id="analytics-customers-demographic"
              activeDropdownId={activeDropdownId}
              onToggleDropDown={handleToggleDropDown}
              onCloseDropDown={closeDropDown}
              menuClassName="absolute top-full right-0 z-40 rtl:right-auto rtl:left-0"
            />
          </div>
          <div className="my-6 overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 px-4 py-6 dark:border-gray-800 dark:bg-gray-900 sm:px-6">
            <WorldMap markers={ANALYTICS_MARKERS} />
          </div>

          <div className="flex flex-col gap-5">
            <DemographicCountryRow
              flagSrc={usa}
              countryName="USA"
              customersText="2,379 Customers"
              percentage="40.99%"
            />

            <DemographicCountryRow
              flagSrc={france}
              countryName="France"
              customersText="589 Customers"
              percentage="59.01%"
            />

            <DemographicCountryRow
              flagSrc={yemen}
              countryName="Yemen"
              customersText="412 Customers"
              percentage="32.40%"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
