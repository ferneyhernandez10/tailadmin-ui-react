import { DropdownMenu } from "../atoms/DropdownMenu";
import { CountryDemographicRow } from "../molecules/CountryDemographicRow";
import WorldMap from "../organisms/WorldMap";

const ECOMMERCE_MARKERS = [
  { name: "United States", coords: [37.0902, -95.7129] },
  { name: "France", coords: [46.2276, 2.2137] },
];

export function CustomersDemographicCard({
  activeDropdownId,
  handleToggleDropDown,
  closeDropDown,
  openDropDown,
  country01,
  country02,
}) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[3%] sm:p-6">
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
          variant="card"
          activeDropdownId={activeDropdownId}
          id="customers-demographic"
          onToggleDropDown={handleToggleDropDown}
          onCloseDropDown={closeDropDown}
          openDropDown={openDropDown}
        />
      </div>

      <div className="my-6 overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 px-4 py-6 dark:border-gray-800 dark:bg-gray-900 sm:px-6">
        <WorldMap markers={ECOMMERCE_MARKERS} />
      </div>

      <div>
        <CountryDemographicRow
          wrapperClassName="mb-5"
          flagSrc={country01}
          countryName="USA"
          customersText="2,379 Customers"
          percentage="79%"
          widthClass="w-[79%]"
        />

        <CountryDemographicRow
          wrapperClassName="mb-0"
          flagSrc={country02}
          countryName="France"
          customersText="589 Customers"
          percentage="23%"
          widthClass="w-[23%]"
        />
      </div>
    </div>
  );
}
